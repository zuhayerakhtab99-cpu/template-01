import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BUSINESS } from '../data/siteData';
import { trackEvent } from '../lib/analytics';
import { useRouter } from '../lib/router';

type VoicePhase =
  | 'idle'
  | 'connecting'
  | 'listening'
  | 'processing'
  | 'speaking'
  | 'permission-denied'
  | 'error';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface VoiceAssistantWidgetProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onOpenCalculator: () => void;
}

const FLOATING_WAVE_HEIGHTS = [8, 14, 20, 12, 24, 16, 22, 11, 18, 13, 9];
// 21 bars (within 15-25 requirement)
const CARD_WAVE_HEIGHTS = [
  10, 18, 28, 16, 34, 22, 38, 26, 42, 30, 20, 36, 24, 32, 18, 28, 22, 34, 16, 20, 12,
];

const QUICK_PROMPTS = [
  'I need a quote.',
  'What services do you offer?',
  'Do you cover my area?',
];

export function VoiceAssistantWidget({
  isOpen: controlledOpen,
  onOpenChange,
  onOpenCalculator,
}: VoiceAssistantWidgetProps) {
  const { navigate } = useRouter();
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

  const setOpenState = (next: boolean) => {
    if (onOpenChange) onOpenChange(next);
    if (controlledOpen === undefined) setInternalOpen(next);
  };

  const [operational, setOperational] = useState<boolean | null>(null);
  const [phase, setPhase] = useState<VoicePhase>('idle');
  const [showTextChat, setShowTextChat] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [textLoading, setTextLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: `Hi! Thanks for visiting ${BUSINESS.name}. I'm the virtual assistant. What can I help you with today?`,
    },
  ]);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/assistant/status')
      .then((res) => res.json())
      .then((data) => {
        if (active) {
          setOperational(Boolean(data?.operational));
        }
      })
      .catch(() => {
        if (active) setOperational(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, showTextChat]);

  const cleanupMedia = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore cleanup stop errors
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
  };

  useEffect(() => {
    return () => cleanupMedia();
  }, []);

  const handleClose = () => {
    cleanupMedia();
    setPhase('idle');
    setOpenState(false);
  };

  const handleOpen = () => {
    setOpenState(true);
    trackEvent('voice_widget_open');
  };

  const getStatusText = () => {
    switch (phase) {
      case 'connecting':
        return 'Connecting...';
      case 'listening':
        return "I'm listening...";
      case 'processing':
        return 'Just a moment...';
      case 'speaking':
        return 'Speaking...';
      case 'permission-denied':
        return 'Microphone access is needed to talk.';
      case 'error':
        return 'Voice connection unavailable.';
      default:
        return operational === false
          ? 'Voice service offline — type below or use Quote Builder'
          : 'Ready when you are';
    }
  };

  const blobToBase64 = (blob: Blob): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = typeof reader.result === 'string' ? reader.result : '';
        const commaIdx = res.indexOf(',');
        resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

  const handleVoiceButtonClick = async () => {
    if (phase === 'listening') {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        setPhase('processing');
        mediaRecorderRef.current.stop();
      }
      return;
    }

    if (phase === 'speaking' && audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
      setPhase('idle');
      return;
    }

    if (!operational) {
      setShowTextChat(true);
      setPhase('error');
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setPhase('error');
      setShowTextChat(true);
      return;
    }

    try {
      setPhase('connecting');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const mimeType = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : 'audio/mp4';

      const recorder = new MediaRecorder(stream, { mimeType });
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((t) => t.stop());
          mediaStreamRef.current = null;
        }

        if (blob.size < 400) {
          setPhase('idle');
          return;
        }

        try {
          setPhase('processing');
          const audioBase64 = await blobToBase64(blob);
          const response = await fetch('/api/assistant/voice-turn', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64,
              mimeType,
              history: messages,
            }),
          });

          const data = await response.json();
          if (!response.ok) {
            setPhase('error');
            setShowTextChat(true);
            setMessages((prev) => [
              ...prev,
              {
                role: 'assistant',
                text:
                  data?.error ||
                  `Voice connection unavailable right now. You can use our quote form or email ${BUSINESS.email}.`,
              },
            ]);
            return;
          }

          const nextMsgs: ChatMessage[] = [
            ...messages,
            { role: 'user', text: data.transcript },
            { role: 'assistant', text: data.reply },
          ];
          setMessages(nextMsgs);
          setShowTextChat(true);
          trackEvent('voice_conversation_complete');

          if (data.audioBase64) {
            setPhase('speaking');
            const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
            audioRef.current = audio;
            audio.onended = () => {
              audioRef.current = null;
              setPhase('idle');
            };
            audio.onerror = () => {
              audioRef.current = null;
              setPhase('idle');
            };
            await audio.play().catch(() => setPhase('idle'));
          } else {
            setPhase('idle');
          }
        } catch {
          setPhase('error');
          setShowTextChat(true);
        }
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setPhase('listening');
    } catch {
      setPhase('permission-denied');
      setShowTextChat(true);
    }
  };

  const sendTextMessage = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean || textLoading) return;

    const updatedHistory: ChatMessage[] = [...messages, { role: 'user', text: clean }];
    setMessages(updatedHistory);
    setTextInput('');
    setShowTextChat(true);

    if (!operational) {
      const lower = clean.toLowerCase();
      let honestReply = `Live AI voice/chat is offline right now while API billing is inactive. Please use our Scope Estimate Builder, send a quote request on /get-quote, or email structural drawings to ${BUSINESS.email}.`;
      if (lower.includes('service')) {
        honestReply = `MCA Reinforcement Ltd delivers Slab Reinforcement, Ground Beams & Core Decks, Level 1 Transfer Beams, Crane Bases & Foundations, Multi-Storey Roofs & Frames, and Subcontract Labour Packages. Explore /services or email ${BUSINESS.email}.`;
      } else if (lower.includes('area')) {
        honestReply = `We mobilise across Central, North, South, East and West London as well as Greater London & UK developments. View coverage on /areas or send your site postcode on /get-quote.`;
      }
      setMessages([...updatedHistory, { role: 'assistant', text: honestReply }]);
      return;
    }

    setTextLoading(true);
    setPhase('processing');
    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, history: messages }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessages([
          ...updatedHistory,
          {
            role: 'assistant',
            text:
              data?.error ||
              `Assistant unavailable right now. Please email ${BUSINESS.email} or use our quote form.`,
          },
        ]);
      } else {
        setMessages([...updatedHistory, { role: 'assistant', text: data.reply }]);
        trackEvent('voice_conversation_complete');
      }
    } catch {
      setMessages([
        ...updatedHistory,
        {
          role: 'assistant',
          text: `Network issue reaching assistant. Please email ${BUSINESS.email} or open the Get a Quote page.`,
        },
      ]);
    } finally {
      setTextLoading(false);
      setPhase('idle');
    }
  };

  const handleTextSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendTextMessage(textInput);
  };

  return (
    <div className="voice-widget-root">
      {/* OPEN STATE — BRAND-MATCHED GLASSMORPHISM VOICE INTERFACE */}
      {isOpen && (
        <section
          className="voice-glass-card"
          role="dialog"
          aria-label="MCA Reinforcement AI Voice Assistant"
        >
          {/* 1. HEADER */}
          <div className="voice-card-header">
            <div className="voice-header-left">
              <span className="voice-mini-badge" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="9" y="2" width="6" height="11" rx="3" />
                  <path d="M5 10a7 7 0 0 0 14 0" />
                  <path d="M12 17v5M8 22h8" />
                </svg>
              </span>
              <div>
                <span className="voice-header-kicker">AI VOICE ASSISTANT</span>
                <span className="voice-header-sub">Here whenever you need us</span>
              </div>
            </div>
            <button
              type="button"
              className="voice-close-btn"
              onClick={handleClose}
              aria-label="Close voice assistant"
            >
              &times;
            </button>
          </div>

          {/* 2. STATUS */}
          <div className="voice-avail-row">
            {operational ? (
              <span className="voice-avail-online">
                <span className="voice-green-dot" aria-hidden="true" />
                ONLINE &middot; READY TO HELP
              </span>
            ) : (
              <span className="voice-avail-offline">
                DIRECT ENQUIRY ASSISTANT &middot; VOICE API OFFLINE
              </span>
            )}
          </div>

          <div className="voice-card-scroll">
            {/* 3. MAIN HEADING */}
            <div className="voice-heading-block">
              <h3>Let&rsquo;s talk about your project.</h3>
              <p>Tell us what you need. We&rsquo;ll help you find the right solution.</p>
            </div>

            {/* 4. LARGE CENTRE 3D MICROPHONE (104px, Brand Red & Obsidian) */}
            <div className="voice-center-stage">
              <div className={`voice-orb-stage voice-orb-stage-lg is-${phase}`}>
                <span className="voice-ring voice-ring-1" aria-hidden="true" />
                <span className="voice-ring voice-ring-2" aria-hidden="true" />
                <span className="voice-ring voice-ring-3" aria-hidden="true" />
                <button
                  type="button"
                  className="voice-orb-3d voice-orb-lg"
                  onClick={handleVoiceButtonClick}
                  aria-label={phase === 'listening' ? 'Stop listening' : 'Start talking'}
                >
                  <svg className="voice-mic-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                    <rect x="18" y="8" width="12" height="20" rx="6" fill="#FFFFFF" />
                    <path
                      d="M12 22c0 6.627 5.373 12 12 12s12-5.373 12-12"
                      stroke="#FFFFFF"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path d="M24 34v7" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M17 41h14" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* 5. VOICE STATE */}
              <p className="voice-status-text" role="status">
                {getStatusText()}
              </p>

              {/* 6. AUDIO WAVEFORM (21 animated bars) */}
              <div
                className={`voice-waveform ${
                  phase === 'listening' || phase === 'speaking' || phase === 'processing'
                    ? 'is-animating'
                    : ''
                }`}
                aria-hidden="true"
              >
                {CARD_WAVE_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: `${h}px`,
                      animationDelay: `${i * 50}ms`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 7. PRIMARY ACTION BUTTON */}
            <button
              type="button"
              className={`voice-primary-cta ${phase === 'listening' ? 'is-listening' : ''}`}
              onClick={handleVoiceButtonClick}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <rect x="9" y="2" width="6" height="11" rx="3" />
                <path d="M5 10a7 7 0 0 0 14 0" />
                <path d="M12 17v5M8 22h8" />
              </svg>
              <span>
                {phase === 'listening'
                  ? 'Stop Listening'
                  : phase === 'connecting'
                  ? 'Connecting...'
                  : 'Start Talking'}
              </span>
            </button>

            {/* 8. TEXT ALTERNATIVE */}
            <button
              type="button"
              className="voice-text-toggle"
              onClick={() => setShowTextChat((prev) => !prev)}
            >
              Prefer typing? Send us a message instead.
            </button>

            {showTextChat && (
              <div className="voice-chat-box">
                <div className="voice-chat-messages" ref={chatScrollRef}>
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`voice-msg is-${msg.role}`}>
                      <span>{msg.text}</span>
                    </div>
                  ))}
                  {textLoading && (
                    <div className="voice-msg is-assistant">
                      <span>Just a moment...</span>
                    </div>
                  )}
                </div>
                <form className="voice-chat-form" onSubmit={handleTextSubmit}>
                  <input
                    type="text"
                    aria-label="Ask a question about MCA steel fixing"
                    placeholder="Ask about slabs, beams, areas..."
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                  />
                  <button type="submit" disabled={textLoading || !textInput.trim()}>
                    Send
                  </button>
                </form>
              </div>
            )}

            {/* 9. QUICK QUESTION PROMPTS */}
            <div className="voice-quick-list">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="voice-quick-btn"
                  onClick={() => sendTextMessage(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* 10. FINAL CTA */}
          <div className="voice-card-footer">
            <span>Need a formal quotation?</span>
            <div className="voice-footer-actions">
              <button
                type="button"
                className="voice-footer-cta"
                onClick={() => {
                  handleClose();
                  navigate('/get-quote');
                }}
              >
                Get a Free Quote &rarr;
              </button>
              <button
                type="button"
                className="voice-footer-link"
                onClick={() => {
                  handleClose();
                  onOpenCalculator();
                }}
              >
                Scope Estimate
              </button>
            </div>
          </div>
        </section>
      )}

      {/* CLOSED STATE — FLOATING 3D BRAND-COLOURED MICROPHONE */}
      <div className="voice-launcher">
        <button
          type="button"
          className="voice-info-pill"
          onClick={() => (isOpen ? handleClose() : handleOpen())}
          aria-expanded={isOpen}
        >
          <span className="voice-pill-kicker">
            {operational ? 'AI VOICE ASSISTANT' : 'VOICE ASSISTANT'}
          </span>
          <span className="voice-pill-status">
            {operational ? (
              <>
                <span className="voice-green-dot" aria-hidden="true" />
                <span>ACTIVE NOW</span>
              </>
            ) : (
              <span>TAP TO ENQUIRE</span>
            )}
          </span>
          <span className="voice-pill-cta">
            {operational ? 'Tap to talk · Get a free quote' : 'Tap to enquire · Get a quote'}
          </span>
        </button>

        <div className="voice-orb-launcher-wrap">
          <span className="voice-ring voice-ring-1" aria-hidden="true" />
          <span className="voice-ring voice-ring-2" aria-hidden="true" />
          <span className="voice-ring voice-ring-3" aria-hidden="true" />
          <button
            type="button"
            className="voice-orb-3d"
            onClick={() => (isOpen ? handleClose() : handleOpen())}
            aria-label={isOpen ? 'Close voice assistant' : 'Open AI voice assistant'}
          >
            <svg className="voice-mic-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect x="18" y="8" width="12" height="20" rx="6" fill="#FFFFFF" />
              <path
                d="M12 22c0 6.627 5.373 12 12 12s12-5.373 12-12"
                stroke="#FFFFFF"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path d="M24 34v7" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M17 41h14" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
            </svg>
          </button>

          <div className="voice-mini-wave" aria-hidden="true">
            {FLOATING_WAVE_HEIGHTS.map((h, i) => (
              <span
                key={i}
                style={{
                  height: `${Math.round(h * 0.65)}px`,
                  animationDelay: `${i * 75}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
