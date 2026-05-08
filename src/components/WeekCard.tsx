import type { Week, DayPlan } from "../data/workouts";
import "./WeekCard.css";

interface Props {
  week: Week;
  isExpanded: boolean;
  onToggle: () => void;
  onDayClick: (day: DayPlan) => void;
}

const DAY_ABBR: Record<string, string> = {
  Monday: "MON",
  Tuesday: "TUE",
  Wednesday: "WED",
  Thursday: "THU",
  Friday: "FRI",
  Saturday: "SAT",
  Sunday: "SUN",
};

export default function WeekCard({ week, isExpanded, onToggle, onDayClick }: Props) {
  const completedCount = week.days.filter((d) => !d.isRest).length;

  return (
    <div className={`week-card ${isExpanded ? "expanded" : ""}`}>
      <button className="week-header" onClick={onToggle}>
        <div className="week-header-left">
          <span className="week-number">Week {week.weekNumber}</span>
          <span className="week-theme">{week.theme}</span>
        </div>
        <div className="week-header-right">
          <span className="week-days-count">{completedCount} workouts</span>
          <svg
            className={`chevron ${isExpanded ? "open" : ""}`}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </button>

      {isExpanded && (
        <div className="week-days">
          {week.days.map((day) => (
            <button
              key={day.day}
              className={`day-btn ${day.isRest ? "rest" : "workout"}`}
              onClick={() => !day.isRest && onDayClick(day)}
              disabled={day.isRest}
            >
              <span className="day-abbr">{DAY_ABBR[day.day]}</span>
              <span className="day-label">{day.label}</span>
              {!day.isRest && (
                <span className="day-count">{day.exercises.length} exercises</span>
              )}
              {day.isRest && <span className="rest-badge">Rest</span>}
              {!day.isRest && (
                <svg
                  className="day-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M9 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
