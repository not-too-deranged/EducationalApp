import { useState } from "react";
import PasscodeScreen from "./components/PasscodeScreen";
import WorkoutProgram from "./components/WorkoutProgram";
import "./index.css";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="app">
      {unlocked ? (
        <WorkoutProgram />
      ) : (
        <PasscodeScreen onUnlock={() => setUnlocked(true)} />
      )}
    </div>
  );
}
