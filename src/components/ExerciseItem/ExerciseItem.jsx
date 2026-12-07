import { useState } from 'react'
import Button from '../Button/Button'
import ExerciseForm from '../ExerciseForm/ExerciseForm'
import './ExerciseItem.css'

// One exercise row: check-off, edit (swaps to a form) and delete
function ExerciseItem({ exercise, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <li className="exercise-item editing">
        <ExerciseForm
          initial={exercise}
          submitLabel="Save"
          onCancel={() => setEditing(false)}
          onSubmit={(values) => {
            onUpdate(exercise.id, values)
            setEditing(false)
          }}
        />
      </li>
    )
  }

  return (
    <li className={`exercise-item ${exercise.done ? 'done' : ''}`}>
      <label className="exercise-check">
        <input type="checkbox" checked={exercise.done} onChange={() => onToggle(exercise.id)} />
        <span className="exercise-name">{exercise.name}</span>
      </label>
      <span className="exercise-detail">{exercise.sets} x {exercise.reps}</span>
      <div className="exercise-actions">
        <Button variant="secondary" onClick={() => setEditing(true)} ariaLabel={`Edit ${exercise.name}`}>Edit</Button>
        <Button variant="danger" onClick={() => onDelete(exercise.id)} ariaLabel={`Delete ${exercise.name}`}>Delete</Button>
      </div>
    </li>
  )
}

export default ExerciseItem
