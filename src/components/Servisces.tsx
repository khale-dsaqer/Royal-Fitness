import { useEffect, useState } from "react";

interface Service {
  id: number;
  title: string;
  image: string;
}

function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/services.json")
      .then((res) => res.json())
      .then((data: Service[]) => {
        setServices(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <section className="Services">
      <h2 className="heading">
        Our <span>Services</span>
      </h2>

      {loading ? (
        <p style={{ textAlign: "center", fontSize: "2rem" }}>Loading...</p>
      ) : (
        <div className="Services-content">
          {services.map((service) => (
            <div className="row" key={service.id}>
              <img src={service.image} alt={service.title} />
              <h4>{service.title}</h4>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Services;