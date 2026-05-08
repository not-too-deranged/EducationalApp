import { useState } from "react";
import { workoutProgram } from "../data/workouts";
import WeekCard from "./WeekCard";
import DayModal from "./DayModal";
import type { DayPlan } from "../data/workouts";
import "./WorkoutProgram.css";

export default function WorkoutProgram() {
  const [openDay, setOpenDay] = useState<{ day: DayPlan; weekNum: number } | null>(null);
  const [expandedWeek, setExpandedWeek] = useState<number | null>(1);

  return (
    <div className="program-page">
      <header className="program-header">
        <div className="program-header-inner">
          <div className="header-logo">
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="10" fill="var(--accent)" />
              <path d="M12 20C12 15.58 15.58 12 20 12C24.42 12 28 15.58 28 20" stroke="#0d0d0d" strokeWidth="2.5" strokeLinecap="round"/>
              <rect x="10" y="19" width="20" height="13" rx="3" fill="#0d0d0d"/>
              <circle cx="20" cy="25" r="2" fill="var(--accent)"/>
            </svg>
          </div>
          <div>
            <h1 className="program-title">6-Week Program</h1>
            <p className="program-subtitle">Select a day to see your workout</p>
          </div>
        </div>
      </header>

      <main className="program-main">
        <div className="weeks-list">
          {workoutProgram.map((week) => (
            <WeekCard
              key={week.weekNumber}
              week={week}
              isExpanded={expandedWeek === week.weekNumber}
              onToggle={() =>
                setExpandedWeek(
                  expandedWeek === week.weekNumber ? null : week.weekNumber
                )
              }
              onDayClick={(day) => setOpenDay({ day, weekNum: week.weekNumber })}
            />
          ))}
        </div>
      </main>

      {openDay && (
        <DayModal
          day={openDay.day}
          weekNum={openDay.weekNum}
          onClose={() => setOpenDay(null)}
        />
      )}
    </div>
  );
}
