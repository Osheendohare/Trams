import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      {/* Yellow scribble */}
      <div className="scribble scribble1"></div>
      <div className="scribble scribble2"></div>


      <h1>
        The <span className="thinkers">thinkers</span> and
        <br />

        doers were {" "}
        <span className="pink-highlight">  changing</span>
        <br />

        the{" "}
        <span className="green-highlight "> status</span>{" "}
        Quo with
      </h1>

      <p>
        We are a team of strategists, designers, communicators and researchers.
        Together, <br></br>we believe that progress only happens when you refuse to play
        things safe.
      </p>

    </section>
  );
}

export default Hero;