import "../styles/Services.css";

function Services() {

  const services = [
    {
      left: "Office of multiple interest content",
      title: "Collaborative & partnership"
    },
    {
      left: "The hanger US Air force digital experimental",
      title: "We talk about our weight"
    },
    {
      left: "Delta faucet content, social, digital",
      title: "Piloting digital confidence"
    }
  ];

  return (
    <section className="services">

      {/* Decorative Curve */}
      <div className="curve"></div>

      <h2>
        What we <span className="green-bg">can</span>
        <br />
        <span className="offer-word">
          offer
          <span className="line1"></span>
          <span className="line2"></span>
        </span>
        {" "}you!
      </h2>

      {services.map((item, index) => (
        <div className="service-row" key={index}>

          <div className="service-left">
            {item.left}
          </div>

          <div className="service-title">
            {item.title}
          </div>

          <div className="service-arrow">
            →
          </div>

        </div>
      ))}

    </section>
  );
}

export default Services;