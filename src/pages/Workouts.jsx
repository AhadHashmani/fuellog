import { useState } from 'react'
import ExerciseForm from '../components/ExerciseForm/ExerciseForm'
import ExerciseList from '../components/ExerciseList/ExerciseList'

// Workouts is the parent component. It keeps the list of exercises in state
// and passes the list and the functions that change it down to its children.
function Workouts() {
  const [exercises, setExercises] = useState([])

  // Add a new exercise to the end of the list
  function addExercise(newExercise) {
    const exercise = {
      id: Date.now(),
      name: newExercise.name,
      day: newExercise.day,
      sets: newExercise.sets,
      reps: newExercise.reps,
      done: false,
    }
    setExercises([...exercises, exercise])
  }

  // Keep every exercise except the one with this id
  function deleteExercise(id) {
    setExercises(exercises.filter((exercise) => exercise.id !== id))
  }

  // Replace the name, day, sets and reps of one exercise
  function updateExercise(id, updated) {
    const newList = exercises.map((exercise) => {
      if (exercise.id === id) {
        return { ...exercise, ...updated }
      }
      return exercise
    })
    setExercises(newList)
  }

  // Flip one exercise between done and not done
  function toggleExercise(id) {
    const newList = exercises.map((exercise) => {
      if (exercise.id === id) {
        return { ...exercise, done: !exercise.done }
      }
      return exercise
    })
    setExercises(newList)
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
      />
    </section>
  )
}

export default Workouts
