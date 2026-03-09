import { Link } from "react-router-dom";

function Pricing() {
  return (
    <section className="plans" style={{ paddingTop: '12rem' }}>
      <h2 className="heading">
        Our <span>Plans</span>
      </h2>
      <div className="plans-content">
        <div className="box">
          <h3>BASIC</h3>
          <h2>
            <span>$100</span>/Month
          </h2>
          <ul>
            <li>Smart Workout Plan</li>
            <li>At Home Workout</li>
          </ul>
          <Link to="/join-us">
            Join Now →
          </Link>
        </div>

        <div className="box">
          <h3>PRO</h3>
          <h2>
            <span>$150</span>/Month
          </h2>
          <ul>
            <li>Pro GYMs</li>
            <li>Smart Workout Plan</li>
            <li>At Home Workout</li>
          </ul>
          <Link to="/join-us">
            Join Now →
          </Link>
        </div>

        <div className="box">
          <h3>PREMIUM</h3>
          <h2>
            <span>$300</span>/Month
          </h2>
          <ul>
            <li>ELITE GYMs and Classes</li>
            <li>Pro GYMs</li>
            <li>Smart Workout Plan</li>
            <li>At Home Workout</li>
            <li>Personal Training</li>
          </ul>
          <Link to="/join-us">
            Join Now →
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Pricing; 