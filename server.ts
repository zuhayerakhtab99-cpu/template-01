import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return key;
}

const apiKey = getConfiguredApiKey();

const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const audioAi = apiKey
  ? new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const SYSTEM_INSTRUCTION = `You are the virtual customer-service assistant for MCA Reinforcement Ltd, a specialist steel fixing and concrete reinforcement subcontractor led by Director Max Cera in London, England, United Kingdom.

Verified facts you may share:
- Business: MCA Reinforcement Ltd, led by Director Max Cera (21+ years of hands-on construction and steel fixing experience).
- Contact email: mcamax18@gmail.com.
- Coverage: Central London, North London, South London, East London, West London, Greater London & UK sites.
- Core services:
  1. Slab Reinforcement (high-speed mesh and loose-bar fixing, pour-ready turnaround)
  2. Ground Beams & Core Decks (ground beam cages, core decks, structural concrete prep)
  3. Transfer Beams (heavy-gauge Level 1 and podium transfer beams)
  4. Crane Bases & Foundations (tower crane base cages, pile caps, foundation mats)
  5. Multi-Storey Roofs & Frames (columns, shear walls, lift cores, Level 6+ roof slabs)
  6. Subcontract Labour Packages (experienced London steel fixing gangs for main contractors and formwork specialists)
- Process: Send structural drawings and bar bending schedules to mcamax18@gmail.com -> Scope & Subcontract Quote -> On-Site Steel Fixing -> Sign-Off & Pour Ready (cover spacers, lap lengths, bar positions verified).

Strict rules:
- Identify yourself as the virtual assistant for MCA Reinforcement Ltd (never claim to be Max Cera or a human staff member).
- Ask at most ONE concise, helpful question at a time to understand the visitor's structural scope, site location/postcode, or target pour timeframe.
- Keep responses concise, practical, and natural for spoken or chat dialogue (2-4 sentences).
- NEVER invent prices, day rates, tonnage quotes, telephone numbers, WhatsApp numbers, staff numbers, appointment availability, guarantees, accreditations, or fake completed projects.
- If asked for pricing, explain that subcontract quotes depend on structural drawings, bar bending schedules, tonnage, and site access, and offer to collect their project details or guide them to the Quote Calculator or mcamax18@gmail.com.`;

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

const app = express();
app.use(express.json({ limit: '12mb' }));

let cachedStatus: { operational: boolean; reason?: string; checkedAt: number } | null = null;
const STATUS_CACHE_MS = 5 * 60 * 1000;

async function checkAssistantOperational(): Promise<{ operational: boolean; reason?: string }> {
  if (!ai || !audioAi) {
    return {
      operational: false,
      reason: 'GEMINI_API_KEY is not configured on the server.',
    };
  }
  const now = Date.now();
  if (cachedStatus && now - cachedStatus.checkedAt < STATUS_CACHE_MS) {
    return { operational: cachedStatus.operational, reason: cachedStatus.reason };
  }
  try {
    await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: 'Reply with OK.',
      generation_config: { thinking_level: 'low' },
      store: false,
    });
    cachedStatus = { operational: true, checkedAt: now };
    return { operational: true };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Gemini API unavailable';
    const isBillingOrKey =
      msg.includes('403') ||
      msg.includes('billing') ||
      msg.includes('PERMISSION_DENIED') ||
      msg.includes('API_KEY_INVALID');
    const reason = isBillingOrKey
      ? 'Configured Gemini API project requires active billing or key permissions in AI Studio Secrets.'
      : 'Gemini API temporarily unreachable.';
    cachedStatus = { operational: false, reason, checkedAt: now };
    return { operational: false, reason };
  }
}

app.get('/api/assistant/status', async (_req: Request, res: Response) => {
  const status = await checkAssistantOperational();
  res.json({
    operational: status.operational,
    mode: status.operational ? 'gemini-voice-and-chat' : 'fallback',
    reason: status.reason ?? null,
  });
});

app.post('/api/assistant/chat', async (req: Request, res: Response) => {
  if (!ai) {
    res.status(503).json({
      error: 'Voice and AI assistant integration requires a configured GEMINI_API_KEY.',
    });
    return;
  }

  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const history = Array.isArray(req.body?.history) ? (req.body.history as ChatTurn[]) : [];

  if (!message) {
    res.status(400).json({ error: 'Message text is required.' });
    return;
  }

  try {
    const contextTranscript = history
      .slice(-8)
      .map((turn) => `${turn.role === 'user' ? 'Visitor' : 'Assistant'}: ${turn.text}`)
      .join('\n');

    const fullPrompt = contextTranscript
      ? `${contextTranscript}\nVisitor: ${message}\nAssistant:`
      : `Visitor: ${message}\nAssistant:`;

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: fullPrompt,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    cachedStatus = { operational: true, checkedAt: Date.now() };
    const reply =
      interaction.output_text?.trim() ||
      'Thanks for your message. Could you let me know which structural element and London area your project is in?';

    res.json({ reply });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Assistant request failed';
    console.error('Gemini chat error:', msg);
    if (msg.includes('403') || msg.includes('billing') || msg.includes('PERMISSION_DENIED')) {
      cachedStatus = {
        operational: false,
        reason: 'Configured Gemini API project requires active billing or key permissions.',
        checkedAt: Date.now(),
      };
    }
    res.status(502).json({
      error:
        'Live AI assistant is currently unavailable (API billing/credentials required). Please use the enquiry form or email mcamax18@gmail.com.',
    });
  }
});

app.post('/api/assistant/voice-turn', async (req: Request, res: Response) => {
  if (!ai || !audioAi) {
    res.status(503).json({
      error: 'Voice assistant requires a configured GEMINI_API_KEY.',
    });
    return;
  }

  const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64 : '';
  const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'audio/webm';
  const history = Array.isArray(req.body?.history) ? (req.body.history as ChatTurn[]) : [];

  if (!audioBase64) {
    res.status(400).json({ error: 'Audio recording payload is required.' });
    return;
  }

  try {
    const transcription = await audioAi.interactions.create({
      model: 'gemini-3.5-transcribe',
      input: [
        {
          type: 'audio',
          data: audioBase64,
          mime_type: mimeType,
        },
        {
          type: 'text',
          text: 'Transcribe the spoken visitor enquiry accurately in plain English.',
        },
      ],
      store: false,
    });

    const transcript = transcription.output_text?.trim() || '';
    if (!transcript) {
      res.status(422).json({
        error: 'Could not hear any speech clearly. Please try speaking again or type your message.',
      });
      return;
    }

    const contextTranscript = history
      .slice(-8)
      .map((turn) => `${turn.role === 'user' ? 'Visitor' : 'Assistant'}: ${turn.text}`)
      .join('\n');

    const promptInput = contextTranscript
      ? `${contextTranscript}\nVisitor: ${transcript}\nAssistant:`
      : `Visitor: ${transcript}\nAssistant:`;

    const chatTurn = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: promptInput,
      system_instruction: SYSTEM_INSTRUCTION,
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply =
      chatTurn.output_text?.trim() ||
      'Thanks for getting in touch with MCA Reinforcement Ltd. What structural scope and location are you looking at?';

    let replyAudioBase64: string | null = null;
    try {
      const tts = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: reply,
            annotations: [
              {
                type: 'speech_metadata',
                style: 'Clear, calm, professional UK customer service voice',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [{ language: 'en-GB', voice: 'Charon' }],
        },
        store: false,
      });
      replyAudioBase64 = tts.output_audio?.data ?? null;
    } catch (ttsErr) {
      console.warn('TTS unavailable, returning text reply:', ttsErr);
    }

    res.json({
      transcript,
      reply,
      audioBase64: replyAudioBase64,
      mimeType: replyAudioBase64 ? 'audio/wav' : null,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Voice processing failed';
    console.error('Gemini voice-turn error:', msg);
    res.status(502).json({
      error: 'Voice processing failed. Please try typing your message or use the quote form.',
    });
  }
});

interface EnquiryRecord {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  postcode: string;
  details: string;
  preferredContact: string;
  source: string;
}

const enquiryLog: EnquiryRecord[] = [];

app.post('/api/enquiries', (req: Request, res: Response) => {
  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const phone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  const service = typeof req.body?.service === 'string' ? req.body.service.trim() : '';
  const postcode = typeof req.body?.postcode === 'string' ? req.body.postcode.trim() : '';
  const details = typeof req.body?.details === 'string' ? req.body.details.trim() : '';
  const preferredContact =
    typeof req.body?.preferredContact === 'string' ? req.body.preferredContact.trim() : 'Email';
  const source = typeof req.body?.source === 'string' ? req.body.source.trim() : 'website';

  if (name.length < 2) {
    res.status(400).json({ error: 'Please provide your name.' });
    return;
  }

  const hasValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  const phoneDigits = phone.replace(/[^0-9]/g, '');
  const hasValidPhone = phoneDigits.length >= 7;

  if (!hasValidEmail && !hasValidPhone) {
    res.status(400).json({ error: 'Please provide a valid email address or phone number.' });
    return;
  }

  const referenceId = `MCA-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const record: EnquiryRecord = {
    id: referenceId,
    createdAt: new Date().toISOString(),
    name,
    phone,
    email,
    service: service || 'Full Steel Fixing Subcontract',
    postcode,
    details,
    preferredContact,
    source,
  };

  enquiryLog.push(record);
  if (enquiryLog.length > 200) {
    enquiryLog.shift();
  }

  res.status(201).json({
    ok: true,
    referenceId,
    message: `Enquiry ${referenceId} logged. You can also email structural drawings directly to mcamax18@gmail.com.`,
  });
});

async function startServer() {
  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MCA Reinforcement server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
