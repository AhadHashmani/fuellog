import ExerciseItem from '../ExerciseItem/ExerciseItem'
import './ExerciseList.css'

// Shows every exercise, or a message when the list is empty
function ExerciseList({ exercises, onToggle, onDelete, onUpdate }) {
  if (exercises.length === 0) {
    return <p className="empty">No exercises yet. Add your first one above.</p>
  }

  return (
    <ul className="exercise-list">
      {exercises.map((exercise) => (
        <ExerciseItem
          key={exercise.id}
          exercise={exercise}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}

export default ExerciseList
