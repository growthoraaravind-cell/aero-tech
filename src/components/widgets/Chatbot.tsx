import { useCallback, useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { MdPrecisionManufacturing } from 'react-icons/md';
import { LuSend, LuX, LuUserRound } from 'react-icons/lu';
import { CONTACT, whatsappLink } from '@/data/contact';
import { FALLBACK, SUGGESTIONS, WELCOME, matchIntent } from '@/data/chatbot';
import { GEAR_MARK } from '@/data/images';
import { useEnquiry } from '@/app/EnquiryContext';
import type { ChatAction, ChatMessage } from '@/types';

const STORE_KEY = 'apt-chat-v1';

function load(): ChatMessage[] | null {
  try {
    const raw = sessionStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as ChatMessage[]) : null;
  } catch {
    return null;
  }
}

/** Rule-based assistant. No API, no backend: intents live in src/data/chatbot.ts. */
export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(true);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const [chips, setChips] = useState<string[]>(SUGGESTIONS);
  const [messages, setMessages] = useState<ChatMessage[]>(
    () => load() ?? [{ id: 1, from: 'bot', text: WELCOME }],
  );
  const idRef = useRef(messages.length + 1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const { openEnquiry } = useEnquiry();

  const closeChat = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => launcherRef.current?.focus());
  }, []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages));
    } catch {
      /* storage unavailable: keep in memory only */
    }
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) {
      setUnread(false);
      inputRef.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') {
        closeChat();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [closeChat, open]);

  const push = useCallback((m: Omit<ChatMessage, 'id'>) => {
    const id = idRef.current;
    idRef.current += 1;
    setMessages((prev) => [...prev, { ...m, id }]);
  }, []);

  const ask = useCallback(
    (text: string) => {
      const q = text.trim();
      if (!q) return;
      push({ from: 'user', text: q });
      setInput('');
      setTyping(true);
      const intent = matchIntent(q);
      const reply = intent
        ? { answer: intent.answer, actions: intent.actions, chips: intent.chips ?? SUGGESTIONS }
        : FALLBACK;
      window.setTimeout(() => {
        setTyping(false);
        push({ from: 'bot', text: reply.answer, actions: reply.actions });
        setChips(reply.chips ?? SUGGESTIONS);
      }, 600);
    },
    [push],
  );

  const run = (a: ChatAction): void => {
    switch (a.kind) {
      case 'enquiry':
        setOpen(false);
        openEnquiry();
        break;
      case 'link':
        if (a.to) {
          setOpen(false);
          navigate(a.to);
        }
        break;
      case 'whatsapp':
        window.open(whatsappLink(), '_blank', 'noopener,noreferrer');
        break;
      case 'tel':
        window.location.href = `tel:${CONTACT.phoneTel}`;
        break;
      case 'mail':
        window.location.href = `mailto:${CONTACT.email}`;
        break;
    }
  };

  const onSubmit = (e: FormEvent): void => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div className="chat">
      <AnimatePresence>
        {open ? (
          <motion.section
            className="chat__window"
            role="dialog"
            aria-label="Aero Platina Technologies Private Limited assistant chat"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <header className="chat__head">
              <img src={GEAR_MARK.src} alt="" width={36} height={36} />
              <div>
                <p className="chat__name">Aero Platina Technologies Private Limited</p>
                <p className="chat__status">
                  <span className="chat__dot" aria-hidden="true" /> Online
                </p>
              </div>
              <button type="button" className="icon-btn icon-btn--light" aria-label="Close chat" onClick={closeChat}>
                <LuX aria-hidden="true" />
              </button>
            </header>

            <div className="chat__body" role="log" aria-live="polite" aria-label="Chat messages">
              {messages.map((m) => (
                <div key={m.id} className={`msg msg--${m.from}`}>
                  <p>{m.text}</p>
                  {m.actions?.length ? (
                    <div className="msg__actions">
                      {m.actions.map((a) => (
                        <button type="button" key={a.label} className="chip chip--action" onClick={() => run(a)}>
                          {a.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              {typing ? (
                <div className="msg msg--bot msg--typing" aria-label="Assistant is typing">
                  <span /><span /><span />
                </div>
              ) : null}
              <div ref={endRef} />
            </div>

            <div className="chat__chips">
              {chips.map((c) => (
                <button type="button" key={c} className="chip" onClick={() => ask(c)}>
                  {c}
                </button>
              ))}
              <button type="button" className="chip chip--human" onClick={() => { setOpen(false); openEnquiry(); }}>
                <LuUserRound aria-hidden="true" /> Talk to a human
              </button>
            </div>

            <form className="chat__form" onSubmit={onSubmit}>
              <label htmlFor="chat-input" className="sr-only">
                Type your question
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Aero Platina Technologies Private Limited…"
                autoComplete="off"
              />
              <button type="submit" className="chat__send" aria-label="Send message" disabled={!input.trim()}>
                <LuSend aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        ) : null}
      </AnimatePresence>

      {!open ? (
        <button
          ref={launcherRef}
          type="button"
          className="chat__launcher"
          onClick={() => setOpen(true)}
          aria-label="Open Aero Platina Technologies Private Limited assistant chat"
          aria-expanded={false}
          data-cursor="link"
        >
          <MdPrecisionManufacturing aria-hidden="true" />
          {unread ? <span className="chat__unread" aria-hidden="true" /> : null}
        </button>
      ) : null}
    </div>
  );
}
