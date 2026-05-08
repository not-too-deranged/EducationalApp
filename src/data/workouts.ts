export interface Exercise {
  name: string;
  sets: string;
  reps: string;
  notes?: string;
}

export interface DayPlan {
  day: string;
  label: string;
  isRest: boolean;
  exercises: Exercise[];
}

export interface Week {
  weekNumber: number;
  theme: string;
  days: DayPlan[];
}

export const PASSCODE = "SEE";

export const workoutProgram: Week[] = [
  {
    weekNumber: 1,
    theme: "Foundation",
    days: [
      {
        day: "Monday",
        label: "Upper Body Push",
        isRest: false,
        exercises: [
          { name: "Push-Ups", sets: "3", reps: "10–12", notes: "Focus on form, chest to floor" },
          { name: "Dumbbell Shoulder Press", sets: "3", reps: "10", notes: "Seated or standing" },
          { name: "Dumbbell Chest Press", sets: "3", reps: "10" },
          { name: "Tricep Dips", sets: "3", reps: "10–12", notes: "Use a chair if needed" },
          { name: "Lateral Raises", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Tuesday",
        label: "Lower Body",
        isRest: false,
        exercises: [
          { name: "Bodyweight Squats", sets: "3", reps: "15", notes: "Warm-up set" },
          { name: "Goblet Squat", sets: "3", reps: "12" },
          { name: "Romanian Deadlift", sets: "3", reps: "10", notes: "Hinge at hips, slight knee bend" },
          { name: "Walking Lunges", sets: "3", reps: "10 each leg" },
          { name: "Calf Raises", sets: "3", reps: "20" },
        ],
      },
      {
        day: "Wednesday",
        label: "Active Recovery",
        isRest: false,
        exercises: [
          { name: "Brisk Walk or Light Jog", sets: "1", reps: "20–30 min" },
          { name: "Hip Flexor Stretch", sets: "1", reps: "60 sec each side" },
          { name: "Cat-Cow Stretch", sets: "1", reps: "10 reps" },
          { name: "Child's Pose", sets: "1", reps: "60 sec" },
          { name: "World's Greatest Stretch", sets: "1", reps: "5 each side" },
        ],
      },
      {
        day: "Thursday",
        label: "Upper Body Pull",
        isRest: false,
        exercises: [
          { name: "Dumbbell Rows", sets: "3", reps: "10 each arm", notes: "Keep back flat" },
          { name: "Inverted Rows (or Band Pull-Aparts)", sets: "3", reps: "12" },
          { name: "Dumbbell Bicep Curls", sets: "3", reps: "12" },
          { name: "Face Pulls (band)", sets: "3", reps: "15" },
          { name: "Hammer Curls", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Friday",
        label: "Full Body Circuit",
        isRest: false,
        exercises: [
          { name: "Burpees", sets: "3", reps: "8", notes: "Modify if needed — no push-up burpees" },
          { name: "Kettlebell/Dumbbell Swing", sets: "3", reps: "12" },
          { name: "Jump Squats (or Regular Squats)", sets: "3", reps: "10" },
          { name: "Mountain Climbers", sets: "3", reps: "30 sec" },
          { name: "Plank Hold", sets: "3", reps: "30–45 sec" },
        ],
      },
      {
        day: "Saturday",
        label: "Core & Cardio",
        isRest: false,
        exercises: [
          { name: "Run, Bike, or Row", sets: "1", reps: "20 min moderate pace" },
          { name: "Dead Bug", sets: "3", reps: "10 each side" },
          { name: "Bicycle Crunches", sets: "3", reps: "20" },
          { name: "Leg Raises", sets: "3", reps: "12" },
          { name: "Side Plank", sets: "3", reps: "30 sec each side" },
        ],
      },
      {
        day: "Sunday",
        label: "Rest Day",
        isRest: true,
        exercises: [],
      },
    ],
  },
  {
    weekNumber: 2,
    theme: "Building Base",
    days: [
      {
        day: "Monday",
        label: "Upper Body Push",
        isRest: false,
        exercises: [
          { name: "Push-Ups", sets: "3", reps: "15", notes: "Add a pause at the bottom" },
          { name: "Dumbbell Shoulder Press", sets: "3", reps: "12" },
          { name: "Incline Dumbbell Press", sets: "3", reps: "10" },
          { name: "Close-Grip Push-Ups", sets: "3", reps: "12" },
          { name: "Arnold Press", sets: "3", reps: "10" },
        ],
      },
      {
        day: "Tuesday",
        label: "Lower Body",
        isRest: false,
        exercises: [
          { name: "Barbell or Goblet Squat", sets: "4", reps: "10" },
          { name: "Bulgarian Split Squat", sets: "3", reps: "10 each leg" },
          { name: "Romanian Deadlift", sets: "4", reps: "10" },
          { name: "Leg Press (or Sumo Squat)", sets: "3", reps: "12" },
          { name: "Seated Calf Raises", sets: "4", reps: "15" },
        ],
      },
      {
        day: "Wednesday",
        label: "Active Recovery",
        isRest: false,
        exercises: [
          { name: "Yoga Flow or Pilates", sets: "1", reps: "30 min" },
          { name: "Foam Rolling — Quads & Hamstrings", sets: "1", reps: "90 sec each" },
          { name: "Doorway Chest Stretch", sets: "1", reps: "60 sec" },
          { name: "Pigeon Pose", sets: "1", reps: "60 sec each side" },
          { name: "Thoracic Rotation Stretch", sets: "1", reps: "8 each side" },
        ],
      },
      {
        day: "Thursday",
        label: "Upper Body Pull",
        isRest: false,
        exercises: [
          { name: "Pull-Ups or Assisted Pull-Ups", sets: "3", reps: "6–8" },
          { name: "Seated Cable Row (or Dumbbell Row)", sets: "3", reps: "12" },
          { name: "Barbell or Dumbbell Curl", sets: "3", reps: "12" },
          { name: "Rear Delt Fly", sets: "3", reps: "15" },
          { name: "Concentration Curls", sets: "3", reps: "10 each arm" },
        ],
      },
      {
        day: "Friday",
        label: "Power & Conditioning",
        isRest: false,
        exercises: [
          { name: "Box Jumps (or Squat Jumps)", sets: "4", reps: "6" },
          { name: "Medicine Ball Slams", sets: "4", reps: "8" },
          { name: "Push Press", sets: "3", reps: "8" },
          { name: "Battle Ropes (or 30s Sprint)", sets: "4", reps: "30 sec" },
          { name: "Farmer's Carry", sets: "3", reps: "30 meters" },
        ],
      },
      {
        day: "Saturday",
        label: "Core & Endurance",
        isRest: false,
        exercises: [
          { name: "Steady State Cardio", sets: "1", reps: "25 min" },
          { name: "Ab Wheel Rollout (or Plank Walk-Out)", sets: "3", reps: "8–10" },
          { name: "Russian Twists", sets: "3", reps: "20" },
          { name: "Flutter Kicks", sets: "3", reps: "30 sec" },
          { name: "Hollow Body Hold", sets: "3", reps: "30 sec" },
        ],
      },
      {
        day: "Sunday",
        label: "Rest Day",
        isRest: true,
        exercises: [],
      },
    ],
  },
  {
    weekNumber: 3,
    theme: "Intensity Up",
    days: [
      {
        day: "Monday",
        label: "Chest & Triceps",
        isRest: false,
        exercises: [
          { name: "Bench Press or Dumbbell Press", sets: "4", reps: "8–10" },
          { name: "Cable or Dumbbell Fly", sets: "3", reps: "12" },
          { name: "Dips (weighted if possible)", sets: "3", reps: "8–10" },
          { name: "Tricep Pushdown", sets: "3", reps: "12" },
          { name: "Overhead Tricep Extension", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Tuesday",
        label: "Legs (Quad Focus)",
        isRest: false,
        exercises: [
          { name: "Barbell Back Squat", sets: "4", reps: "8" },
          { name: "Leg Press", sets: "4", reps: "10" },
          { name: "Hack Squat or Front Squat", sets: "3", reps: "10" },
          { name: "Leg Extension", sets: "3", reps: "15" },
          { name: "Walking Lunges with Dumbbells", sets: "3", reps: "12 each leg" },
        ],
      },
      {
        day: "Wednesday",
        label: "Shoulders & Core",
        isRest: false,
        exercises: [
          { name: "Overhead Press (barbell/dumbbell)", sets: "4", reps: "8" },
          { name: "Upright Row", sets: "3", reps: "12" },
          { name: "Lateral Raises (superset with front raises)", sets: "3", reps: "12 each" },
          { name: "Cable Crunch", sets: "3", reps: "15" },
          { name: "Hanging Knee Raise", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Thursday",
        label: "Back & Biceps",
        isRest: false,
        exercises: [
          { name: "Deadlift", sets: "4", reps: "6", notes: "Focus on form — hip hinge" },
          { name: "Wide-Grip Pull-Ups", sets: "3", reps: "6–8" },
          { name: "Bent-Over Barbell Row", sets: "3", reps: "10" },
          { name: "Barbell Curl", sets: "3", reps: "10" },
          { name: "Incline Dumbbell Curl", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Friday",
        label: "Legs (Hamstring Focus)",
        isRest: false,
        exercises: [
          { name: "Romanian Deadlift", sets: "4", reps: "10" },
          { name: "Leg Curl (machine or Nordic)", sets: "4", reps: "10" },
          { name: "Sumo Deadlift", sets: "3", reps: "8" },
          { name: "Good Mornings", sets: "3", reps: "10" },
          { name: "Standing Calf Raises", sets: "4", reps: "20" },
        ],
      },
      {
        day: "Saturday",
        label: "HIIT & Core",
        isRest: false,
        exercises: [
          { name: "HIIT Intervals (20s on / 10s off)", sets: "8", reps: "rounds" },
          { name: "Sprints or Bike Sprints", sets: "1", reps: "15 min total" },
          { name: "Dragon Flag (or Tuck)", sets: "3", reps: "6–8" },
          { name: "Windshield Wipers", sets: "3", reps: "10 each side" },
          { name: "Plank to Pike", sets: "3", reps: "10" },
        ],
      },
      {
        day: "Sunday",
        label: "Rest Day",
        isRest: true,
        exercises: [],
      },
    ],
  },
  {
    weekNumber: 4,
    theme: "Peak Load",
    days: [
      {
        day: "Monday",
        label: "Chest & Triceps (Heavy)",
        isRest: false,
        exercises: [
          { name: "Flat Bench Press", sets: "5", reps: "5", notes: "Work up to a challenging 5RM" },
          { name: "Incline Dumbbell Press", sets: "4", reps: "8" },
          { name: "Cable Crossover", sets: "3", reps: "15" },
          { name: "Skull Crushers", sets: "3", reps: "10" },
          { name: "Tricep Pushdown (narrow grip)", sets: "3", reps: "15" },
        ],
      },
      {
        day: "Tuesday",
        label: "Legs (Strength)",
        isRest: false,
        exercises: [
          { name: "Barbell Back Squat", sets: "5", reps: "5", notes: "Work up to a 5RM" },
          { name: "Pause Squat", sets: "3", reps: "5", notes: "2-second pause at bottom" },
          { name: "Romanian Deadlift", sets: "4", reps: "8" },
          { name: "Leg Press (Heavy)", sets: "4", reps: "8" },
          { name: "Calf Press", sets: "4", reps: "15" },
        ],
      },
      {
        day: "Wednesday",
        label: "Shoulder & Arms",
        isRest: false,
        exercises: [
          { name: "Military Press", sets: "4", reps: "8" },
          { name: "Dumbbell Lateral Raises", sets: "4", reps: "12" },
          { name: "Barbell Curl (21s technique)", sets: "3", reps: "21", notes: "7 low, 7 high, 7 full" },
          { name: "Reverse Curls", sets: "3", reps: "12" },
          { name: "Tricep Overhead Press", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Thursday",
        label: "Back & Deadlift (Heavy)",
        isRest: false,
        exercises: [
          { name: "Conventional Deadlift", sets: "5", reps: "3", notes: "85–90% of 1RM" },
          { name: "Weighted Pull-Ups", sets: "4", reps: "5–6" },
          { name: "T-Bar Row", sets: "4", reps: "8" },
          { name: "Close-Grip Pulldown", sets: "3", reps: "12" },
          { name: "Dumbbell Shrugs", sets: "3", reps: "15" },
        ],
      },
      {
        day: "Friday",
        label: "Power Day",
        isRest: false,
        exercises: [
          { name: "Hang Clean (or Dumbbell Power Clean)", sets: "4", reps: "5" },
          { name: "Push Press", sets: "4", reps: "5" },
          { name: "Trap Bar Deadlift (or Conventional)", sets: "3", reps: "5" },
          { name: "Box Jump", sets: "3", reps: "5" },
          { name: "Battle Ropes", sets: "4", reps: "40 sec" },
        ],
      },
      {
        day: "Saturday",
        label: "Cardio & Recovery",
        isRest: false,
        exercises: [
          { name: "Easy Jog or Bike", sets: "1", reps: "20–30 min" },
          { name: "Full Body Foam Rolling", sets: "1", reps: "10 min" },
          { name: "Static Stretching Routine", sets: "1", reps: "10 min" },
          { name: "Breathing Exercises / Meditation", sets: "1", reps: "5 min" },
        ],
      },
      {
        day: "Sunday",
        label: "Rest Day",
        isRest: true,
        exercises: [],
      },
    ],
  },
  {
    weekNumber: 5,
    theme: "Deload & Refine",
    days: [
      {
        day: "Monday",
        label: "Upper Body (Lighter)",
        isRest: false,
        exercises: [
          { name: "Bench Press", sets: "3", reps: "8", notes: "60–70% of your max — focus on technique" },
          { name: "Dumbbell Row", sets: "3", reps: "10 each" },
          { name: "Shoulder Press", sets: "3", reps: "10" },
          { name: "Bicep Curl", sets: "3", reps: "12" },
          { name: "Tricep Extension", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Tuesday",
        label: "Lower Body (Lighter)",
        isRest: false,
        exercises: [
          { name: "Goblet Squat", sets: "3", reps: "12", notes: "Keep it light and controlled" },
          { name: "Single-Leg RDL", sets: "3", reps: "10 each" },
          { name: "Step-Ups", sets: "3", reps: "12 each leg" },
          { name: "Glute Bridge", sets: "3", reps: "15" },
          { name: "Calf Raises", sets: "3", reps: "20" },
        ],
      },
      {
        day: "Wednesday",
        label: "Active Recovery",
        isRest: false,
        exercises: [
          { name: "Swimming or Cycling", sets: "1", reps: "30 min easy" },
          { name: "Full Body Stretch Flow", sets: "1", reps: "20 min" },
          { name: "Foam Roll — Full Body", sets: "1", reps: "10 min" },
        ],
      },
      {
        day: "Thursday",
        label: "Full Body Technique Day",
        isRest: false,
        exercises: [
          { name: "Squat (moderate weight)", sets: "3", reps: "8", notes: "Video yourself — check form" },
          { name: "Deadlift (technique focus)", sets: "3", reps: "5" },
          { name: "Pull-Ups", sets: "3", reps: "6" },
          { name: "Push-Ups", sets: "3", reps: "15" },
          { name: "Plank", sets: "3", reps: "45 sec" },
        ],
      },
      {
        day: "Friday",
        label: "Conditioning",
        isRest: false,
        exercises: [
          { name: "Moderate Cardio (choice)", sets: "1", reps: "30 min" },
          { name: "Kettlebell Swings", sets: "3", reps: "15" },
          { name: "Box Step-Ups", sets: "3", reps: "10 each" },
          { name: "Jump Rope", sets: "3", reps: "60 sec" },
        ],
      },
      {
        day: "Saturday",
        label: "Core & Mobility",
        isRest: false,
        exercises: [
          { name: "Bird Dog", sets: "3", reps: "10 each side" },
          { name: "Dead Bug", sets: "3", reps: "10 each side" },
          { name: "Pallof Press (band)", sets: "3", reps: "12 each side" },
          { name: "Hip 90/90 Stretch", sets: "1", reps: "90 sec each side" },
          { name: "Lat Stretch", sets: "1", reps: "60 sec each side" },
        ],
      },
      {
        day: "Sunday",
        label: "Rest Day",
        isRest: true,
        exercises: [],
      },
    ],
  },
  {
    weekNumber: 6,
    theme: "Final Push",
    days: [
      {
        day: "Monday",
        label: "Chest & Triceps (Max Effort)",
        isRest: false,
        exercises: [
          { name: "Bench Press (1RM attempt or 3RM)", sets: "5", reps: "3–5", notes: "Best effort — you've earned it" },
          { name: "Incline Dumbbell Press", sets: "4", reps: "10" },
          { name: "Chest Dips", sets: "4", reps: "10" },
          { name: "Diamond Push-Ups to Failure", sets: "3", reps: "to failure" },
          { name: "Tricep Overhead Extension", sets: "3", reps: "12" },
        ],
      },
      {
        day: "Tuesday",
        label: "Legs (Max Effort)",
        isRest: false,
        exercises: [
          { name: "Back Squat (1RM attempt or 3RM)", sets: "5", reps: "3–5", notes: "Go for a PR" },
          { name: "Front Squat or Hack Squat", sets: "3", reps: "8" },
          { name: "Leg Press (max load)", sets: "4", reps: "8" },
          { name: "Walking Lunges (heavy)", sets: "3", reps: "12 each" },
          { name: "Calf Raise (heavy)", sets: "4", reps: "15" },
        ],
      },
      {
        day: "Wednesday",
        label: "Shoulders & Arms",
        isRest: false,
        exercises: [
          { name: "Overhead Press (heavy)", sets: "4", reps: "6–8" },
          { name: "Superset: Lateral + Rear Delt Raises", sets: "4", reps: "12 each" },
          { name: "EZ-Bar Curl", sets: "4", reps: "10" },
          { name: "Incline Dumbbell Curl", sets: "3", reps: "12" },
          { name: "Skull Crusher", sets: "4", reps: "10" },
        ],
      },
      {
        day: "Thursday",
        label: "Back & Deadlift (Max Effort)",
        isRest: false,
        exercises: [
          { name: "Deadlift (1RM attempt or 3RM)", sets: "5", reps: "2–3", notes: "Final PR attempt" },
          { name: "Weighted Pull-Ups", sets: "4", reps: "6" },
          { name: "Barbell Row (heavy)", sets: "4", reps: "6" },
          { name: "Seated Cable Row", sets: "3", reps: "12" },
          { name: "Dumbbell Curl to Failure", sets: "3", reps: "to failure" },
        ],
      },
      {
        day: "Friday",
        label: "Full Body Finisher",
        isRest: false,
        exercises: [
          { name: "Clean & Press (or Thruster)", sets: "4", reps: "8" },
          { name: "Pull-Ups to Failure", sets: "3", reps: "to failure" },
          { name: "Push-Ups to Failure", sets: "3", reps: "to failure" },
          { name: "Goblet Squat (high reps)", sets: "3", reps: "20" },
          { name: "Plank", sets: "3", reps: "60 sec" },
        ],
      },
      {
        day: "Saturday",
        label: "Celebration Cardio",
        isRest: false,
        exercises: [
          { name: "Run, Swim, or Bike (your choice)", sets: "1", reps: "30 min", notes: "You completed 6 weeks — celebrate!" },
          { name: "Full Body Stretch", sets: "1", reps: "15 min" },
          { name: "Reflect & Journal: What improved?", sets: "1", reps: "Take your time" },
        ],
      },
      {
        day: "Sunday",
        label: "Rest Day",
        isRest: true,
        exercises: [],
      },
    ],
  },
];
