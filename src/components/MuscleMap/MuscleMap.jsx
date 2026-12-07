import { getMuscles } from '../../data/exercises'
import './MuscleMap.css'

// A simple front and back body diagram. Muscles in the plan are highlighted,
// and muscles from exercises that are checked off are highlighted darker.
function MuscleMap({ exercises }) {
  const plannedMuscles = []
  const workedMuscles = []

  // Build two lists of muscle names from the exercises
  for (const exercise of exercises) {
    for (const muscle of getMuscles(exercise.name)) {
      if (!plannedMuscles.includes(muscle)) {
        plannedMuscles.push(muscle)
      }
      if (exercise.done && !workedMuscles.includes(muscle)) {
        workedMuscles.push(muscle)
      }
    }
  }

  // Pick the CSS class (color) for a muscle
  function getClass(muscle) {
    if (workedMuscles.includes(muscle)) {
      return 'muscle worked'
    }
    if (plannedMuscles.includes(muscle)) {
      return 'muscle planned'
    }
    return 'muscle'
  }

  return (
    <div className="muscle-map">
      <h3>Muscles in your plan</h3>
      <div className="muscle-figures">
        {/* Front of the body */}
        <figure>
          <svg viewBox="0 0 120 245" role="img" aria-label="Front view of the body">
            <g className="body">
              <circle cx="60" cy="18" r="13" />
              <rect x="54" y="30" width="12" height="10" />
              <rect x="36" y="38" width="48" height="78" rx="14" />
              <rect x="40" y="106" width="40" height="24" rx="8" />
              <rect x="22" y="44" width="14" height="44" rx="7" />
              <rect x="84" y="44" width="14" height="44" rx="7" />
              <rect x="19" y="86" width="12" height="40" rx="6" />
              <rect x="89" y="86" width="12" height="40" rx="6" />
              <rect x="40" y="126" width="19" height="62" rx="9" />
              <rect x="61" y="126" width="19" height="62" rx="9" />
              <rect x="42" y="186" width="15" height="54" rx="7" />
              <rect x="63" y="186" width="15" height="54" rx="7" />
            </g>
            <g className={getClass('shoulders')}>
              <title>Shoulders</title>
              <ellipse cx="33" cy="48" rx="9" ry="8" />
              <ellipse cx="87" cy="48" rx="9" ry="8" />
            </g>
            <g className={getClass('chest')}>
              <title>Chest</title>
              <ellipse cx="50" cy="60" rx="11" ry="9" />
              <ellipse cx="70" cy="60" rx="11" ry="9" />
            </g>
            <g className={getClass('biceps')}>
              <title>Biceps</title>
              <ellipse cx="29" cy="68" rx="5.5" ry="13" />
              <ellipse cx="91" cy="68" rx="5.5" ry="13" />
            </g>
            <g className={getClass('abs')}>
              <title>Abs</title>
              <rect x="51" y="74" width="18" height="36" rx="4" />
            </g>
            <g className={getClass('quads')}>
              <title>Quads</title>
              <ellipse cx="49.5" cy="154" rx="8" ry="25" />
              <ellipse cx="70.5" cy="154" rx="8" ry="25" />
            </g>
            <g className={getClass('calves')}>
              <title>Calves</title>
              <ellipse cx="49.5" cy="208" rx="6" ry="17" />
              <ellipse cx="70.5" cy="208" rx="6" ry="17" />
            </g>
          </svg>
          <figcaption>Front</figcaption>
        </figure>

        {/* Back of the body */}
        <figure>
          <svg viewBox="0 0 120 245" role="img" aria-label="Back view of the body">
            <g className="body">
              <circle cx="60" cy="18" r="13" />
              <rect x="54" y="30" width="12" height="10" />
              <rect x="36" y="38" width="48" height="78" rx="14" />
              <rect x="40" y="106" width="40" height="24" rx="8" />
              <rect x="22" y="44" width="14" height="44" rx="7" />
              <rect x="84" y="44" width="14" height="44" rx="7" />
              <rect x="19" y="86" width="12" height="40" rx="6" />
              <rect x="89" y="86" width="12" height="40" rx="6" />
              <rect x="40" y="126" width="19" height="62" rx="9" />
              <rect x="61" y="126" width="19" height="62" rx="9" />
              <rect x="42" y="186" width="15" height="54" rx="7" />
              <rect x="63" y="186" width="15" height="54" rx="7" />
            </g>
            <g className={getClass('shoulders')}>
              <title>Shoulders</title>
              <ellipse cx="33" cy="48" rx="9" ry="8" />
              <ellipse cx="87" cy="48" rx="9" ry="8" />
            </g>
            <g className={getClass('back')}>
              <title>Back</title>
              <ellipse cx="50" cy="72" rx="10" ry="24" />
              <ellipse cx="70" cy="72" rx="10" ry="24" />
            </g>
            <g className={getClass('triceps')}>
              <title>Triceps</title>
              <ellipse cx="29" cy="68" rx="5.5" ry="13" />
              <ellipse cx="91" cy="68" rx="5.5" ry="13" />
            </g>
            <g className={getClass('glutes')}>
              <title>Glutes</title>
              <ellipse cx="50" cy="120" rx="10" ry="10" />
              <ellipse cx="70" cy="120" rx="10" ry="10" />
            </g>
            <g className={getClass('hamstrings')}>
              <title>Hamstrings</title>
              <ellipse cx="49.5" cy="158" rx="8" ry="23" />
              <ellipse cx="70.5" cy="158" rx="8" ry="23" />
            </g>
            <g className={getClass('calves')}>
              <title>Calves</title>
              <ellipse cx="49.5" cy="208" rx="7" ry="18" />
              <ellipse cx="70.5" cy="208" rx="7" ry="18" />
            </g>
          </svg>
          <figcaption>Back</figcaption>
        </figure>
      </div>

      <ul className="muscle-legend">
        <li><span className="swatch planned"></span> Planned</li>
        <li><span className="swatch worked"></span> Done</li>
      </ul>
    </div>
  )
}

export default MuscleMap
