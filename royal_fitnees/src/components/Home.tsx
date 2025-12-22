function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <h3>Build Your</h3>
        <h1>Dream Physique</h1>
        <h3>
          <span>Bodybuilding</span>
        </h3>

        <p>
          Welcome to our gym, where fitness meets purpose and results are built
          through commitment.=
        </p>

        <a href="#login" className="btn">
          Join Us
        </a>
      </div>

      <div className="home-img">
        <img src="/images/home.jpg" alt="Home" />
      </div>
    </section>
  );
}

export default Home;
