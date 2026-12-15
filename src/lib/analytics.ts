export type ConversionEventName =
  | 'phone_click'
  | 'whatsapp_click'
  | 'email_click'
  | 'quote_click'
  | 'callback_request'
  | 'form_start'
  | 'form_submit'
  | 'calculator_start'
  | 'calculator_complete'
  | 'voice_widget_open'
  | 'voice_conversation_complete'
  | 'service_page_cta_click'
  | 'cost_guide_view'
  | 'project_view'
  | 'google_maps_click'
  | 'review_link_click';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: ConversionEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    ...params,
    timestamp: Date.now(),
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
