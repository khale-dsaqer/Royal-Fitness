import React from "react";

function Services() {
  const services = [
    {
      id: 1,
      title: "Physical Fitness",
      image: "/images/imeg1.jpg",
    },
    {
      id: 2,
      title: "Weight Gain",
      image: "/images/imeg2.jpg",
    },
    {
      id: 3,
      title: "Strength Training",
      image: "/images/imeg3.jpg",
    },
    {
      id: 4,
      title: "Fat Lose",
      image: "/images/imeg4.jpg",
    },
    {
      id: 5,
      title: "Weight Lifting",
      image: "/images/imeg5.jpg",
    },
    {
      id: 6,
      title: "Running",
      image: "/images/imeg6.jpg",
    },
  ];

  return (
    <section className="Services">
      <h2 className="heading">
        Our <span>Services</span>
      </h2>

      <div className="Services-content">
        {services.map((service) => (
          <div className="row" key={service.id}>
            <img src={service.image} alt={service.title} />
            <h4>{service.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
