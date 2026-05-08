import { useState, useEffect } from "react";
import { PASSCODE } from "../data/workouts";
import "./PasscodeScreen.css";

interface Props {
  onUnlock: () => void;
}

export default function PasscodeScreen({ onUnlock }: Props) {
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const [error, setError] = useState(false);

  const handleKey = (char: string) => {
    if (input.length >= PASSCODE.length) return;
    setInput((prev) => prev + char);
    setError(false);
  };

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1));
    setError(false);
  };

  const handleSubmit = () => {
    if (input.toUpperCase() === PASSCODE.toUpperCase()) {
      onUnlock();
    } else {
      setShake(true);
      setError(true);
      setTimeout(() => {
        setShake(false);
        setInput("");
        setError(false);
      }, 600);
    }
  };

  useEffect(() => {
    if (input.length === PASSCODE.length) {
      handleSubmit();
    }
  }, [input]);

  const keys = [
    ["Q","W","E","R","T","Y","U","I","O","P"],
    ["A","S","D","F","G","H","J","K","L"],
    ["Z","X","C","V","B","N","M"],
  ];

  return (
    <div className="passcode-screen">
      <div className="passcode-inner">
        <div className="passcode-logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="10" fill="var(--accent)" />
            <path d="M12 20C12 15.58 15.58 12 20 12C24.42 12 28 15.58 28 20" stroke="#0d0d0d" strokeWidth="2.5" strokeLinecap="round"/>
            <rect x="10" y="19" width="20" height="13" rx="3" fill="#0d0d0d"/>
            <circle cx="20" cy="25" r="2" fill="var(--accent)"/>
          </svg>
        </div>

        <h1 className="passcode-title">Enter Code</h1>
        <p className="passcode-subtitle">Access your workout program</p>

        <div className={`passcode-dots ${shake ? "shake" : ""} ${error ? "error" : ""}`}>
          {Array.from({ length: PASSCODE.length }).map((_, i) => (
            <div
              key={i}
              className={`passcode-dot ${i < input.length ? "filled" : ""} ${error ? "error-dot" : ""}`}
            />
          ))}
        </div>

        {error && <p className="passcode-error">Incorrect code</p>}

        <div className="keyboard">
          {keys.map((row, ri) => (
            <div key={ri} className="keyboard-row">
              {row.map((k) => (
                <button
                  key={k}
                  className="key-btn"
                  onClick={() => handleKey(k)}
                >
                  {k}
                </button>
              ))}
            </div>
          ))}
          <div className="keyboard-row keyboard-row-bottom">
            <div className="key-spacer" />
            {["1","2","3","4","5","6","7","8","9","0"].map((k) => (
              <button key={k} className="key-btn key-num" onClick={() => handleKey(k)}>
                {k}
              </button>
            ))}
            <button className="key-btn key-delete" onClick={handleDelete}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M21 4H7l-4 8 4 8h14a1 1 0 001-1V5a1 1 0 00-1-1z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M14 9l-4 6M10 9l4 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
