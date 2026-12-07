import { useState, useEffect } from 'react'
import ExerciseForm from '../components/ExerciseForm/ExerciseForm'
import ExerciseList from '../components/ExerciseList/ExerciseList'

const STORAGE_KEY = 'fuellog-exercises'

// Read saved exercises; fall back to an empty list if storage is empty or blocked
function loadExercises() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// Parent of the form and list: owns the exercise state and passes it down via props
function Workouts() {
  const [exercises, setExercises] = useState(loadExercises)

  // Keep the list between visits
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(exercises))
    } catch {
      // Storage unavailable: the app still works for this session
    }
  }, [exercises])

  function addExercise(values) {
    setExercises((current) => [...current, { id: crypto.randomUUID(), done: false, ...values }])
  }

  function deleteExercise(id) {
    setExercises((current) => current.filter((e) => e.id !== id))
  }

  function updateExercise(id, values) {
    setExercises((current) => current.map((e) => (e.id === id ? { ...e, ...values } : e)))
  }

  function toggleExercise(id) {
    setExercises((current) => current.map((e) => (e.id === id ? { ...e, done: !e.done } : e)))
  }

  return (
    <section className="page">
      <h2>Weekly workout plan</h2>
      <ExerciseForm onSubmit={addExercise} />
      <ExerciseList
        exercises={exercises}
        onToggle={toggleExercise}
        onDelete={deleteExercise}
        onUpdate={updateExercise}
        emptyMessage="No exercises yet. Add your first one above."
      />
    </section>
  )
}

export default Workouts
