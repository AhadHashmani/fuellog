import { useState } from 'react'
import Button from '../Button/Button'
import { DAYS } from '../../data/days'
import './ExerciseForm.css'

// Form for adding an exercise. When editing, `exercise` holds the current
// values so the inputs start filled in.
function ExerciseForm({ exercise, onSubmit, onCancel }) {
  // When there is no exercise we are adding a new one, so start with blanks
  const isEditing = exercise !== undefined
  const [name, setName] = useState(isEditing ? exercise.name : '')
  const [day, setDay] = useState(isEditing ? exercise.day : 'Monday')
  const [sets, setSets] = useState(isEditing ? exercise.sets : '')
  const [reps, setReps] = useState(isEditing ? exercise.reps : '')
  const [error, setError] = useState('')

  // A unique id for each input so its label is connected to it
  const formId = isEditing ? exercise.id : 'new'

  function handleSubmit(event) {
    event.preventDefault()

    // Check the inputs before saving
    if (name.trim() === '') {
      setError('Please enter an exercise name.')
      return
    }
    if (sets < 1 || reps < 1) {
      setError('Sets and reps must be at least 1.')
      return
    }

    setError('')
    onSubmit({ name: name.trim(), day: day, sets: Number(sets), reps: Number(reps) })

    // Clear the inputs after adding a new exercise
    if (!isEditing) {
      setName('')
      setSets('')
      setReps('')
    }
  }

  return (
    <form className="exercise-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={'name-' + formId}>Exercise</label>
        <input
          id={'name-' + formId}
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Bench press"
        />
      </div>

      <div className="field">
        <label htmlFor={'day-' + formId}>Day</label>
        <select id={'day-' + formId} value={day} onChange={(event) => setDay(event.target.value)}>
          {DAYS.map((dayName) => (
            <option key={dayName} value={dayName}>
              {dayName}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor={'sets-' + formId}>Sets</label>
        <input
          id={'sets-' + formId}
          type="number"
          value={sets}
          onChange={(event) => setSets(event.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor={'reps-' + formId}>Reps</label>
        <input
          id={'reps-' + formId}
          type="number"
          value={reps}
          onChange={(event) => setReps(event.target.value)}
        />
      </div>

      <div className="form-actions">
        <Button type="submit">{isEditing ? 'Save' : 'Add exercise'}</Button>
        {isEditing && (
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>

      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default ExerciseForm
