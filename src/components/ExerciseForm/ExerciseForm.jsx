import { useState } from 'react'
import Button from '../Button/Button'
import { DAYS } from '../../data/days'
import './ExerciseForm.css'

// Controlled form used for both adding and editing an exercise.
// `initial` pre-fills the fields when editing; onSubmit receives clean values.
function ExerciseForm({ initial, onSubmit, onCancel, submitLabel = 'Add exercise' }) {
  const [name, setName] = useState(initial?.name ?? '')
  const [day, setDay] = useState(initial?.day ?? 'Monday')
  const [sets, setSets] = useState(initial?.sets ?? '')
  const [reps, setReps] = useState(initial?.reps ?? '')
  const [errors, setErrors] = useState({})

  // Returns an object of error messages; empty object means valid
  function validate() {
    const found = {}
    if (name.trim() === '') found.name = 'Exercise name is required.'
    const setsNum = Number(sets)
    const repsNum = Number(reps)
    if (sets === '' || !Number.isInteger(setsNum) || setsNum < 1 || setsNum > 20) {
      found.sets = 'Sets must be a whole number from 1 to 20.'
    }
    if (reps === '' || !Number.isInteger(repsNum) || repsNum < 1 || repsNum > 100) {
      found.reps = 'Reps must be a whole number from 1 to 100.'
    }
    return found
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length > 0) return
    onSubmit({ name: name.trim(), day, sets: Number(sets), reps: Number(reps) })
    // Clear the form after adding (editing closes the form instead)
    if (!initial) {
      setName('')
      setSets('')
      setReps('')
    }
  }

  return (
    <form className="exercise-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor={`name-${initial?.id ?? 'new'}`}>Exercise</label>
        <input
          id={`name-${initial?.id ?? 'new'}`}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Bench press"
        />
        {errors.name && <p className="error" role="alert">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor={`day-${initial?.id ?? 'new'}`}>Day</label>
        <select id={`day-${initial?.id ?? 'new'}`} value={day} onChange={(e) => setDay(e.target.value)}>
          {DAYS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor={`sets-${initial?.id ?? 'new'}`}>Sets</label>
        <input
          id={`sets-${initial?.id ?? 'new'}`}
          type="number"
          value={sets}
          onChange={(e) => setSets(e.target.value)}
        />
        {errors.sets && <p className="error" role="alert">{errors.sets}</p>}
      </div>
      <div className="field">
        <label htmlFor={`reps-${initial?.id ?? 'new'}`}>Reps</label>
        <input
          id={`reps-${initial?.id ?? 'new'}`}
          type="number"
          value={reps}
          onChange={(e) => setReps(e.target.value)}
        />
        {errors.reps && <p className="error" role="alert">{errors.reps}</p>}
      </div>
      <div className="form-actions">
        <Button type="submit">{submitLabel}</Button>
        {onCancel && <Button variant="secondary" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  )
}

export default ExerciseForm
