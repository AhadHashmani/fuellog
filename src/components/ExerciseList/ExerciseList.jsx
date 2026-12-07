import ExerciseItem from '../ExerciseItem/ExerciseItem'
import { DAYS } from '../../data/days'
import './ExerciseList.css'

// Shows the exercises grouped by day, or a message when there are none
function ExerciseList({ exercises, selectedDay, onToggle, onDelete, onUpdate }) {
  if (exercises.length === 0) {
    if (selectedDay === 'All days') {
      return <p className="empty">No exercises yet. Add your first one above.</p>
    }
    return <p className="empty">Nothing planned for {selectedDay} yet.</p>
  }

  return (
    <div className="exercise-days">
      {DAYS.map((day) => {
        const dayExercises = exercises.filter((exercise) => exercise.day === day)

        // Skip days that have nothing planned
        if (dayExercises.length === 0) {
          return null
        }

        return (
          <div key={day} className="exercise-day">
            <h3 className="exercise-day-title">
              {day} <span className="day-count">{dayExercises.length}</span>
            </h3>
            <ul className="exercise-list">
              {dayExercises.map((exercise) => (
                <ExerciseItem
                  key={exercise.id}
                  exercise={exercise}
                  onToggle={onToggle}
                  onDelete={onDelete}
                  onUpdate={onUpdate}
                />
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export default ExerciseList
