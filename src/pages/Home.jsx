import { Link } from 'react-router-dom'
import './Home.css'

// Landing page that explains the app and points to the workout planner
function Home() {
  return (
    <section className="home">
      <div className="hero">
        <h2>Plan your week. Track every rep.</h2>
        <p>
          FuelLog helps you build a weekly workout plan, check off exercises as you go, and
          see which muscle groups you are training.
        </p>
        <Link to="/workouts" className="hero-button">
          Start planning
        </Link>
      </div>

      <div className="home-features">
        <div className="feature-card">
          <h3>Build your plan</h3>
          <p>Pick exercises, days, sets and reps from simple dropdowns.</p>
        </div>
        <div className="feature-card">
          <h3>See your muscles</h3>
          <p>A body map lights up the muscle groups your plan works.</p>
        </div>
        <div className="feature-card">
          <h3>Track progress</h3>
          <p>Check off exercises and watch your weekly summary fill up.</p>
        </div>
      </div>
    </section>
  )
}

export default Home
