import "../styles/Team.css";

import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.jpg";
import team3 from "../assets/images/team3.jpg";
import team4 from "../assets/images/team4.jpg";
import team5 from "../assets/images/team5.jpg";
import team6 from "../assets/images/team6.jpg";
import team7 from "../assets/images/team7.jpg";

function Team() {
  const members = [
    team1,
    team2,
    team3,
    team4,
    team5,
    team6,
    team7,
  ];

  return (
    <section className="team">
        <div className="team-glow"></div>

      {members.map((img, index) => (
        <div className={`member member-${index + 1}`} key={index}>
          <img src={img} alt="" />
        </div>
      ))}

    </section>
  );
}

export default Team;