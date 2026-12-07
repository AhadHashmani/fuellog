import ExerciseItem from '../ExerciseItem/ExerciseItem'
import './ExerciseList.css'

// Renders the exercises, or an empty-state message when there are none
function ExerciseList({ exercises, onToggle, onDelete, onUpdate, emptyMessage }) {
  if (exercises.length === 0) {
    return <p className="empty">{emptyMessage}</p>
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
