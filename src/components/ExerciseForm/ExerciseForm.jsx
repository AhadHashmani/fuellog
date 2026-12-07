import { useState } from 'react'
import Button from '../Button/Button'
import { DAYS } from '../../data/days'
import { EXERCISES, SET_OPTIONS, REP_OPTIONS } from '../../data/exercises'
import './ExerciseForm.css'

// Form for adding an exercise. When editing, `exercise` holds the current
// values so the dropdowns start on them.
function ExerciseForm({ exercise, onSubmit, onCancel }) {
  // When there is no exercise we are adding a new one, so use starting values
  const isEditing = exercise !== undefined
  const [name, setName] = useState(isEditing ? exercise.name : '')
  const [day, setDay] = useState(isEditing ? exercise.day : 'Monday')
  const [sets, setSets] = useState(isEditing ? exercise.sets : 3)
  const [reps, setReps] = useState(isEditing ? exercise.reps : 10)
  const [error, setError] = useState('')

  // A unique id for each dropdown so its label is connected to it
  const formId = isEditing ? exercise.id : 'new'

  function handleSubmit(event) {
    event.preventDefault()

    // The exercise dropdown starts on "Choose an exercise", so make sure one was picked
    if (name === '') {
      setError('Please choose an exercise.')
      return
    }

    setError('')
    onSubmit({ name: name, day: day, sets: Number(sets), reps: Number(reps) })

    // Reset the exercise after adding, but keep the day so adding several is quick
    if (!isEditing) {
      setName('')
    }
  }

  return (
    <form className="exercise-form" onSubmit={handleSubmit}>
      {!isEditing && <h3 className="form-title">Add an exercise</h3>}
      <div className="field">
        <label htmlFor={'name-' + formId}>Exercise</label>
        <select id={'name-' + formId} value={name} onChange={(event) => setName(event.target.value)}>
          <option value="">Choose an exercise</option>
          {EXERCISES.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name}
            </option>
          ))}
        </select>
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
        <select id={'sets-' + formId} value={sets} onChange={(event) => setSets(event.target.value)}>
          {SET_OPTIONS.map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor={'reps-' + formId}>Reps</label>
        <select id={'reps-' + formId} value={reps} onChange={(event) => setReps(event.target.value)}>
          {REP_OPTIONS.map((number) => (
            <option key={number} value={number}>
              {number}
            </option>
          ))}
        </select>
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
