import "../styles/Testimonials.css";

import user1 from "../assets/images/team1.jpg";
import user2 from "../assets/images/team2.jpg";
import user3 from "../assets/images/team3.jpg";
import user4 from "../assets/images/team4.jpg";
import user5 from "../assets/images/team5.jpg";
import user6 from "../assets/images/team6.jpg";
import user7 from "../assets/images/team7.jpg";
import user8 from "../assets/images/team8.jpg";

function Testimonials() {
  return (
    <section className="testimonial">

      <h2>
        <span className="green-bg">What</span> our customer
        <br />
        says <span className="yellow-line">About Us</span>
      </h2>

      {/* Left Images */}

      <img src={user1} alt="" className="avatar left1" />
      <img src={user2} alt="" className="avatar left2" />
      <img src={user3} alt="" className="avatar left3" />
      <img src={user4} alt="" className="avatar left4" />

      {/* Right Images */}

      <img src={user5} alt="" className="avatar right1" />
      <img src={user6} alt="" className="avatar right2" />
      <img src={user7} alt="" className="avatar right3" />
      <img src={user8} alt="" className="avatar right4" />

      <div className="card">
        <p>
          ❝ Elementum delivered the site within the timeline as they
          requested. In the end, the client found a 50% increase in
          traffic within days since its launch. They also had an
          impressive ability to use technologies that the company
          hadn't used before, which proved reliable and easy to use. ❞
        </p>
      </div>

    </section>
  );
}

export default Testimonials;