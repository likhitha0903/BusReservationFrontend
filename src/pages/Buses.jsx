import React from "react";
import "../styles/buses.css";

const Buses = () => {
  const buses = [
    {
      id: 1,
      name: "VRL Travels",
      type: "AC Sleeper",
      depart: "22:30",
      arrive: "06:00",
      duration: "7h 30m",
      price: 1200,
      seats: 12,
      rating: 4.5,
    },
    {
      id: 2,
      name: "SRS Travels",
      type: "Non-AC Seater",
      depart: "21:00",
      arrive: "05:30",
      duration: "8h 30m",
      price: 850,
      seats: 8,
      rating: 4.1,
    },
    {
      id: 3,
      name: "Orange Travels",
      type: "AC Seater",
      depart: "23:15",
      arrive: "06:45",
      duration: "7h 30m",
      price: 1050,
      seats: 5,
      rating: 4.6,
    },
  ];

  return (
    <section className="buses-page">
      <div className="container">
        <h2 className="page-title mb-4">Available Buses</h2>

        {buses.map((bus) => (
          <div className="bus-card" key={bus.id}>
            <div className="bus-left">
              <h5>{bus.name}</h5>
              <span className="bus-type">{bus.type}</span>
            </div>

            <div className="bus-middle">
              <div>
                <strong>{bus.depart}</strong>
                <p>Departure</p>
              </div>

              <div className="duration">
                <span>{bus.duration}</span>
              </div>

              <div>
                <strong>{bus.arrive}</strong>
                <p>Arrival</p>
              </div>
            </div>

            <div className="bus-right">
              <div className="rating">⭐ {bus.rating}</div>
              <div className="price">₹{bus.price}</div>
              <div className="seats">{bus.seats} seats left</div>
              <button className="btn btn-primary btn-sm">
                View Seats
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Buses;
