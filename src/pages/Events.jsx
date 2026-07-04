import React, {useEffect, useState} from "react";
import {getEvents} from "../Components/Services/Api";

function Events() {
  const eventsData = [
    {
      id: 1,
      title: "Leo Movie",
      category: "Movie",
      location: "PVR Cinemas",
      date: "15 July 2026",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500"
    },
    {
      id: 2,
      title: "AR Rahman Live Concert",
      category: "Concert",
      location: "Chennai Stadium",
      date: "20 July 2026",
      price: 1200,
      image:
        "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=500"
    },
    {
      id: 3,
      title: "IPL Cricket Match",
      category: "Sports",
      location: "Chepauk Stadium",
      date: "25 July 2026",
      price: 800,
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=500"
    },
    {
      id: 4,
      title: "Stand-up Comedy",
      category: "Comedy",
      location: "Town Hall",
      date: "30 July 2026",
      price: 500,
      image:
        "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500"
    }
  ];

  const [search, setSearch] = useState("");

  const filteredEvents = eventsData.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mt-5">

      <h2 className="text-center text-danger mb-4">
        🎟 BookMyShow Events
      </h2>

      {/* Search Box */}
      <div className="row mb-4 justify-content-center">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search Movies, Concerts, Sports..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Event Cards */}
      <div className="row">

        {filteredEvents.map((event) => (
          <div className="col-md-3 mb-4" key={event.id}>

            <div className="card h-100 shadow">

              <img
                src={event.image}
                className="card-img-top"
                alt={event.title}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <div className="card-body">

                <h5 class="text-primary">{event.title} </h5>

                <p>
                  <strong>Category:</strong> {event.category}
                </p>

                <p>
                  <strong>Venue:</strong> {event.location}
                </p>

                <p>
                  <strong>Date:</strong> {event.date}
                </p>

                <p className="text-danger fw-bold">
                  ₹{event.price}
                </p>

                <button className="btn btn-danger w-100">
                  Book Now
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Events;