import office from "../assets/images/office.jpg";
import office2 from "../assets/images/office2.jpg";
import "../styles/About.css";

function About() {
  return (
    <section className="about-wrapper">
<svg className="about-curve" viewBox="0 0 1200 500">
  <path
    d="M150 350
       C350 150, 500 450, 700 250
       S950 50, 1050 120"
    fill="none"
    stroke="#f48b9d"
    strokeWidth="4"
  />
</svg>
      {/* Section 1 */}
      <div className="about-section">
        <div className="about-content">
          <h2>
  <span className="scribble-word">
    Tomorrow
    <span className="line1"></span>
    <span className="line2"></span>
  </span>{" "}
  should
  <br />
  be better than{" "}
  <span className="green-bg">today</span>
</h2>

          <p>
            We are a team of strategists, designers, communicators,
            researchers. Together, we believe that progress only happens
            when you refuse to play things safe.
          </p>

          <a href="/">Read more →</a>
        </div>

        <div className="image-box">
          <div className="square"></div>
          <img src={office} alt="Office" />
        </div>
      </div>

      {/* Section 2 */}
      <div className="about-section">
        <div className="image-box">
          <div className="triangle"></div>
          <div className="triangle small"></div>
          <img src={office2} alt="Office" />
        </div>

        <div className="about-content">
          <h2>
  <span className="green-bg">See</span> how we can
  <br />
  help you{" "}
  <span className="scribble-word">
    progress
    <span className="line1"></span>
    <span className="line2"></span>
  </span>
</h2>

          <p>
            We add a layer of fearless insights and action that allows
            change makers to accelerate their progress in areas such as
            brand, design, digital, comms and social research.
          </p>

          <a href="/">Read more →</a>
        </div>
      </div>
    </section>
  );
}

export default About;