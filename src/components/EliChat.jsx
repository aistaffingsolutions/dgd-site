import { useState, useEffect, useRef } from "react";
import "./EliChat.css";

// ================================
// PARISH CONFIGURATION
// Update these 5 values per parish
// ================================
const PARISH_NAME = "your parish";
const PRIEST_NAME = "your priest";
const GOOGLE_REVIEW_LINK = "https://g.page/r/XXXXXX/review";
const PRIMARY_COLOR = "#2C5F2E";
const SECONDARY_COLOR = "#F5F0E8";
// ================================

const OPENING_MESSAGE = "Hi, I'm Eli. Whatever you're carrying today, you don't have to carry it alone. This is completely private — just between us. What's on your heart?";

export default function EliChat() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: OPENING_MESSAGE }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);
  const conversationId = useRef(crypto.randomUUID());
  const [listening, setListening] = useState(false);
  const speechSupported = typeof window !== "undefined" &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, loading]);

  function toggleMic() {
    if (!speechSupported) return;
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SR();
    recognition.lang = "en-IE";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (e) => {
      const transcript = Array.from(e.results).map(r => r[0].transcript).join("");
      setInput(transcript);
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
      inputRef.current?.focus();
    };
    recognition.onerror = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    recognition.start();
  }

  async function sendMessage(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMessage = { role: "user", content: text };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError(null);

    // Build conversation history to send (exclude the static opening which is
    // prepended via the system prompt, not from an API call)
    const history = newMessages.map(m => ({ role: m.role, content: m.content }));

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history, conversationId: conversationId.current }),
      });

      if (!res.ok) throw new Error("Network error");

      const data = await res.json();
      setMessages(prev => [...prev, { role: "assistant", content: data.response }]);
    } catch {
      setError("I'm sorry, something went wrong on my end. Please try again in a moment.");
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I'm sorry, something went wrong on my end. Please try again in a moment.",
        isError: true,
      }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className="eli-chat" style={{ "--eli-primary": PRIMARY_COLOR, "--eli-secondary": SECONDARY_COLOR }}>
      {/* Message thread */}
      <div ref={messagesRef} className="eli-chat__messages" role="log" aria-live="polite" aria-label="Conversation with Eli">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`eli-msg eli-msg--${msg.role}${msg.isError ? " eli-msg--error" : ""}`}
          >
            {msg.role === "assistant" && (
              <div className="eli-msg__avatar" aria-label="Eli">E</div>
            )}
            <div className="eli-msg__bubble">
              <p>{msg.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="eli-msg eli-msg--assistant" aria-label="Eli is responding">
            <div className="eli-msg__avatar" aria-hidden="true">E</div>
            <div className="eli-msg__bubble eli-msg__bubble--typing">
              <span className="dot" /><span className="dot" /><span className="dot" />
            </div>
          </div>
        )}

      </div>

      {/* Input form */}
      <form className="eli-chat__form" onSubmit={sendMessage} noValidate>
        <label htmlFor="eli-input" className="sr-only">Message Eli</label>
        <input
          id="eli-input"
          ref={inputRef}
          className="eli-chat__input"
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type something…"
          disabled={loading}
          autoComplete="off"
          maxLength={2000}
        />
        {speechSupported && (
          <button
            type="button"
            className={`eli-chat__mic${listening ? " eli-chat__mic--listening" : ""}`}
            onClick={toggleMic}
            aria-label={listening ? "Stop listening" : "Speak your message"}
            disabled={loading}
          >
            <MicIcon />
          </button>
        )}
        <button
          type="submit"
          className="eli-chat__send"
          disabled={loading || !input.trim()}
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </form>

      {/* Legal disclaimer */}
      {showDisclaimer && (
        <div className="eli-disclaimer" role="note">
          <p>Eli is an AI companion. He does not replace professional pastoral care, counselling, or the Sacraments of the Church.</p>
          <button
            className="eli-disclaimer__close"
            onClick={() => setShowDisclaimer(false)}
            aria-label="Dismiss disclaimer"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}

function MicIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="2" width="6" height="11" rx="3" />
      <path d="M19 10a7 7 0 0 1-14 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="9" y1="22" x2="15" y2="22" />
    </svg>
  );
}

function SendIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}
