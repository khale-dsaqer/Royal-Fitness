import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about" style={{ paddingTop: '12rem' }}>
      <div className="about-img">
        <img src="/images/images0.jpg" alt="Gym facility" />
      </div>
      <div className="about-content">
        <h2 className="heading">
          Why Choose <span>Us?</span>
        </h2>
        <p>
          Our Diverse membership base creates a friendly and supportive atmosphere, where you can make friends and stay motivated.
        </p>
        <p>
          Its a modern gym which dedicates fitness facility designed to support physical health, strength development, and overall well-being through structured exercise and professional guidance.
        </p>
        <p>
          It typically offers a wide range of equipment, including cardiovascular machines, free weights, resistance machines, and functional training areas, enabling members to pursue goals such as weight management, muscle building, endurance improvement, and rehabilitation.
        </p>
        <p>
          It provides group classes, personal training services, and wellness programs that emphasize proper technique, injury prevention, and sustainable lifestyle habits.
        </p>
        <Link to="/join-us" className="btn">
          Book a Free Class
        </Link>
      </div>
    </section>
  );
}

export default About;