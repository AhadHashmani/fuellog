import { useState } from 'react'
import ExerciseForm from '../components/ExerciseForm/ExerciseForm'
import ExerciseList from '../components/ExerciseList/ExerciseList'
import MuscleMap from '../components/MuscleMap/MuscleMap'
import WorkoutSummary from '../components/WorkoutSummary/WorkoutSummary'
import { DAYS } from '../data/days'
import './Workouts.css'

// Workouts is the parent component. It keeps the list of exercises in state
// and passes the list and the functions that change it down to its children.
function Workouts() {
  const [exercises, setExercises] = useState([])
  const [selectedDay, setSelectedDay] = useState('All days')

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

  // Only show the exercises for the chosen day
  let shownExercises = exercises
  if (selectedDay !== 'All days') {
    shownExercises = exercises.filter((exercise) => exercise.day === selectedDay)
  }

  return (
    <section className="page">
      <h2>Weekly workout plan</h2>
      <p className="page-intro">
        Pick an exercise, the day, and how many sets and reps. Check it off when you finish
        and watch the body map fill in.
      </p>

      <ExerciseForm onSubmit={addExercise} />

      <div className="day-filter">
        <label htmlFor="day-filter">Show:</label>
        <select
          id="day-filter"
          value={selectedDay}
          onChange={(event) => setSelectedDay(event.target.value)}
        >
          <option value="All days">All days</option>
          {DAYS.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      <div className="workouts-layout">
        <div className="workouts-main">
          <ExerciseList
            exercises={shownExercises}
            selectedDay={selectedDay}
            onToggle={toggleExercise}
            onDelete={deleteExercise}
            onUpdate={updateExercise}
          />
        </div>
        <aside className="workouts-side">
          <WorkoutSummary exercises={shownExercises} />
          <MuscleMap exercises={shownExercises} />
        </aside>
      </div>
    </section>
  )
}

export default Workouts
