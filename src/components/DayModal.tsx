import { useEffect } from "react";
import type { DayPlan } from "../data/workouts";
import "./DayModal.css";

interface Props {
  day: DayPlan;
  weekNum: number;
  onClose: () => void;
}

export default function DayModal({ day, weekNum, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="modal-handle" />

        <div className="modal-header">
          <div className="modal-week-tag">Week {weekNum}</div>
          <button className="modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M18 6L6 18M6 6l12 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="modal-title-row">
          <h2 className="modal-day">{day.day}</h2>
          <h3 className="modal-label">{day.label}</h3>
        </div>

        <div className="modal-exercises">
          {day.exercises.map((ex, i) => (
            <div key={i} className="exercise-row">
              <div className="exercise-number">{i + 1}</div>
              <div className="exercise-info">
                <span className="exercise-name">{ex.name}</span>
                {ex.notes && <span className="exercise-notes">{ex.notes}</span>}
              </div>
              <div className="exercise-meta">
                <span className="exercise-sets">{ex.sets} sets</span>
                <span className="exercise-reps">{ex.reps}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="modal-footer">
          <p className="modal-tip">Complete all exercises with proper form</p>
        </div>
      </div>
    </div>
  );
}
