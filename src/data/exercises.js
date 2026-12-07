// Exercises the user can pick from, and the muscle groups each one works
export const EXERCISES = [
  { name: 'Bench press', muscles: ['chest', 'shoulders', 'triceps'] },
  { name: 'Push-ups', muscles: ['chest', 'shoulders', 'triceps'] },
  { name: 'Incline dumbbell press', muscles: ['chest', 'shoulders'] },
  { name: 'Overhead press', muscles: ['shoulders', 'triceps'] },
  { name: 'Lateral raises', muscles: ['shoulders'] },
  { name: 'Pull-ups', muscles: ['back', 'biceps'] },
  { name: 'Barbell row', muscles: ['back', 'biceps'] },
  { name: 'Lat pulldown', muscles: ['back', 'biceps'] },
  { name: 'Bicep curls', muscles: ['biceps'] },
  { name: 'Tricep dips', muscles: ['triceps', 'chest'] },
  { name: 'Squats', muscles: ['quads', 'glutes', 'hamstrings'] },
  { name: 'Lunges', muscles: ['quads', 'glutes'] },
  { name: 'Leg press', muscles: ['quads', 'glutes'] },
  { name: 'Deadlift', muscles: ['back', 'glutes', 'hamstrings'] },
  { name: 'Romanian deadlift', muscles: ['hamstrings', 'glutes'] },
  { name: 'Calf raises', muscles: ['calves'] },
  { name: 'Plank', muscles: ['abs'] },
  { name: 'Crunches', muscles: ['abs'] },
]

// Find the muscle groups for an exercise name
export function getMuscles(exerciseName) {
  for (const exercise of EXERCISES) {
    if (exercise.name === exerciseName) {
      return exercise.muscles
    }
  }
  return []
}

// Options for the sets and reps dropdowns
export const SET_OPTIONS = [1, 2, 3, 4, 5, 6]
export const REP_OPTIONS = [5, 6, 8, 10, 12, 15, 20]
