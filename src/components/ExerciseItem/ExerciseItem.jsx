import { useState } from 'react'
import Button from '../Button/Button'
import ExerciseForm from '../ExerciseForm/ExerciseForm'
import { getMuscles } from '../../data/exercises'
import './ExerciseItem.css'

// One exercise in the list. It can be checked off, edited or deleted.
function ExerciseItem({ exercise, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)

  function handleSave(updated) {
    onUpdate(exercise.id, updated)
    setIsEditing(false)
  }

  // While editing, show the form instead of the exercise text
  if (isEditing) {
    return (
      <li className="exercise-item editing">
        <ExerciseForm
          exercise={exercise}
          onSubmit={handleSave}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    )
  }

  return (
    <li className={exercise.done ? 'exercise-item done' : 'exercise-item'}>
      <div className="exercise-info">
        <label className="exercise-check">
          <input
            type="checkbox"
            checked={exercise.done}
            onChange={() => onToggle(exercise.id)}
          />
          <span className="exercise-name">{exercise.name}</span>
        </label>
        <span className="exercise-detail">
          {exercise.sets} sets x {exercise.reps} reps
        </span>
        <span className="exercise-muscles">
          {getMuscles(exercise.name).map((muscle) => (
            <span key={muscle} className="muscle-tag">
              {muscle}
            </span>
          ))}
        </span>
      </div>
      <div className="exercise-actions">
        <Button variant="secondary" onClick={() => setIsEditing(true)}>
          Edit
        </Button>
        <Button variant="danger" onClick={() => onDelete(exercise.id)}>
          Delete
        </Button>
      </div>
    </li>
  )
}

export default ExerciseItem
