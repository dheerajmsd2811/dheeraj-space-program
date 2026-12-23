import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bot, Send, X } from 'lucide-react';
import { useRouter } from '../../lib/router';
import './MissionControlAI.css';

interface SuggestedAction {
  label: string;
  to: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: SuggestedAction[];
  modeLabel?: string;
}

function getPageAwarePrompting(pathname: string): { greeting: string; suggestions: string[] } {
  if (pathname.startsWith('/projects')) {
    return {
      greeting: 'Would you like the technical breakdown of one of these projects?',
      suggestions: [
        'Explain Oud Alfaisal Shopify build',
        'Which projects used WordPress?',
        'Show UAE & Australia work',
      ],
    };
  }
  if (pathname.startsWith('/skills') || pathname.startsWith('/services')) {
    return {
      greeting: 'Need details about my WordPress or frontend capabilities?',
      suggestions: [
        'What WordPress & Elementor stack do you use?',
        'Do you build bilingual Shopify stores?',
        'How do you handle SEO & speed?',
      ],
    };
  }
  if (pathname.startsWith('/blog')) {
    return {
      greeting: 'Looking for an article about website performance or development?',
      suggestions: [
        'Recommend a Shopify Core Web Vitals guide',
        'WordPress vs custom HTML/CSS/JS?',
        'How to hire Dheeraj for a build?',
      ],
    };
  }
  return {
    greeting:
      'Mission Control AI online. Ask about Dheeraj’s 12 projects, WordPress & Shopify engineering, career timeline, or contact details.',
    suggestions: [
      'Summarize Dheeraj’s 5+ years of experience',
      'Show Shopify & UAE projects',
      'How can I contact Mission Control?',
    ],
  };
}

export const MissionControlAI: React.FC = () => {
  const { pathname, navigate } = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [modeNote, setModeNote] = useState<string>('MISSION CONTROL AI · PORTFOLIO GUIDE');
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const endRef = useRef<HTMLDivElement | null>(null);
  const pageContext = useMemo(() => getPageAwarePrompting(pathname), [pathname]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg].slice(-6).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          currentPath: pathname,
          history: nextHistory,
        }),
      });
      const data = await resp.json().catch(() => null);

      if (!resp.ok || !data?.ok) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content:
              'Communication uplink interrupted. You can browse Mission Archives directly or reach Dheeraj at dheerajmsd2404@gmail.com.',
            actions: [{ label: 'Open Contact Station', to: '/contact/' }],
          },
        ]);
        return;
      }

      if (data.mode === 'ai') {
        setModeNote(`LIVE AI UPLINK (${String(data.provider || 'LLM').toUpperCase()})`);
      } else {
        setModeNote('VERIFIED PORTFOLIO SEARCH FALLBACK');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: data.reply,
          actions: Array.isArray(data.suggestedActions) ? data.suggestedActions : undefined,
          modeLabel: data.mode === 'fallback' ? 'Portfolio Search Fallback' : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content:
            'Unable to reach Mission Control server right now. Explore the Solar System Map or contact dheerajmsd2404@gmail.com directly.',
          actions: [{ label: 'Deep Space Station · Contact', to: '/contact/' }],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mc-ai-root">
      {isOpen && (
        <section
          className="mission-panel panel-corners mc-ai-window"
          role="dialog"
          aria-label="Mission Control AI Assistant"
        >
          <header className="mc-ai-header">
            <div className="mc-ai-header__left">
              <span className="telemetry-dot" />
              <div>
                <div className="font-mono mc-ai-header__title">MISSION CONTROL AI</div>
                <div className="font-mono mc-ai-header__sub">{modeNote}</div>
              </div>
            </div>
            <button
              type="button"
              className="mc-ai-close"
              onClick={() => setIsOpen(false)}
              aria-label="Minimize Mission Control AI"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </header>

          <div className="mc-ai-messages">
            <div className="mc-ai-msg mc-ai-msg--assistant">
              <span className="font-mono mc-ai-msg__role">SYSTEM · {pathname}</span>
              <p>{pageContext.greeting}</p>
            </div>

            {messages.length === 0 && (
              <div className="mc-ai-suggestions">
                {pageContext.suggestions.map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    className="mc-ai-chip"
                    onClick={() => sendPrompt(sug)}
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div key={m.id} className={`mc-ai-msg mc-ai-msg--${m.role}`}>
                <span className="font-mono mc-ai-msg__role">
                  {m.role === 'user' ? 'VISITOR' : m.modeLabel ? `MC-AI · ${m.modeLabel}` : 'MISSION CONTROL AI'}
                </span>
                <p>{m.content}</p>
                {m.actions && m.actions.length > 0 && (
                  <div className="mc-ai-actions">
                    {m.actions.map((act) => (
                      <button
                        key={`${m.id}-${act.to}`}
                        type="button"
                        className="tag-chip mc-ai-action-btn"
                        onClick={() => navigate(act.to)}
                      >
                        {act.label}
                        <ArrowRight size={11} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="mc-ai-msg mc-ai-msg--assistant">
                <span className="font-mono mc-ai-msg__role">TRANSMITTING...</span>
                <div className="mc-ai-typing" aria-label="Mission Control AI is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="mc-ai-input-bar"
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
          >
            <label htmlFor="mc-ai-input" className="sr-only">
              Ask Mission Control AI a question
            </label>
            <input
              id="mc-ai-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={800}
              placeholder="Ask about projects, WordPress, Shopify..."
            />
            <button type="submit" className="mc-ai-send" disabled={loading || !input.trim()} aria-label="Send message">
              <Send size={15} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Terminal Trigger */}
      <button
        type="button"
        className="mc-ai-trigger"
        onClick={() => setIsOpen((o) => !o)}
        aria-expanded={isOpen}
        aria-label="Toggle Mission Control AI Assistant"
      >
        <span className="mc-ai-wave" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <Bot size={16} color="#8CCBFF" aria-hidden="true" />
        <span className="font-mono mc-ai-trigger__label">MISSION CONTROL AI</span>
      </button>
    </div>
  );
};
