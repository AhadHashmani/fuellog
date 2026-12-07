import { getMuscles } from '../../data/exercises'
import './WorkoutSummary.css'

// Totals for the exercises being shown: how many are done, sets, reps and muscles
function WorkoutSummary({ exercises }) {
  let doneCount = 0
  let totalSets = 0
  let totalReps = 0
  const muscles = []

  for (const exercise of exercises) {
    if (exercise.done) {
      doneCount = doneCount + 1
    }
    totalSets = totalSets + exercise.sets
    totalReps = totalReps + exercise.sets * exercise.reps
    for (const muscle of getMuscles(exercise.name)) {
      if (!muscles.includes(muscle)) {
        muscles.push(muscle)
      }
    }
  }

  // Avoid dividing by zero when the list is empty
  let percent = 0
  if (exercises.length > 0) {
    percent = Math.round((doneCount / exercises.length) * 100)
  }

  return (
    <div className="workout-summary">
      <h3>Workout summary</h3>
      <div className="summary-stats">
        <div className="stat">
          <span className="stat-number">{exercises.length}</span>
          <span className="stat-label">Exercises</span>
        </div>
        <div className="stat">
          <span className="stat-number">{totalSets}</span>
          <span className="stat-label">Sets</span>
        </div>
        <div className="stat">
          <span className="stat-number">{totalReps}</span>
          <span className="stat-label">Total reps</span>
        </div>
      </div>

      <p className="progress-text">
        {doneCount} of {exercises.length} done ({percent}%)
      </p>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: percent + '%' }}></div>
      </div>

      {muscles.length > 0 ? (
        <p className="summary-muscles">Working: {muscles.join(', ')}</p>
      ) : (
        <p className="summary-muscles">Add exercises to see which muscles you will work.</p>
      )}

      {exercises.length > 0 && doneCount === exercises.length && (
        <p className="summary-complete">Great job, everything is done!</p>
      )}
    </div>
  )
}

export default WorkoutSummary
