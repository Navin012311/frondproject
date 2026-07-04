import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaStar,
  FaLanguage,
  FaTicketAlt
} from "react-icons/fa";

function EventDetails() {

  const navigate = useNavigate();

  const event = {
    title: "Leo Movie",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900",
    genre: "Action | Thriller",
    language: "Tamil",
    duration: "2h 45m",
    rating: "8.9/10",
    date: "15 July 2026",
    time: "7:00 PM",
    venue: "PVR Cinemas, Chennai",
    price: 250,
    description:
      "Experience an action-packed blockbuster on the big screen with stunning visuals, immersive sound, and an unforgettable cinematic experience."
  };

  const bookTicket = () => {
    navigate("/seat-selection");
  };

  return (
    <div className="container mt-5">

      <div className="card shadow-lg">

        <div className="row g-0">

          {/* Movie Poster */}
          <div className="col-md-4">
            <img
              src={event.image}
              alt={event.title}
              className="img-fluid rounded-start"
              style={{ height: "100%", objectFit: "cover" }}
            />
          </div>

          {/* Details */}
          <div className="col-md-8">

            <div className="card-body">

              <h2 className="text-danger">{event.title}</h2>

              <p className="text-muted">{event.genre}</p>

              <hr />

              <p>
                <FaStar className="text-warning me-2" />
                <strong>Rating:</strong> {event.rating}
              </p>

              <p>
                <FaLanguage className="me-2 text-primary" />
                <strong>Language:</strong> {event.language}
              </p>

              <p>
                <FaClock className="me-2 text-success" />
                <strong>Duration:</strong> {event.duration}
              </p>

              <p>
                <FaCalendarAlt className="me-2 text-danger" />
                <strong>Date:</strong> {event.date}
              </p>

              <p>
                <FaClock className="me-2 text-info" />
                <strong>Time:</strong> {event.time}
              </p>

              <p>
                <FaMapMarkerAlt className="me-2 text-secondary" />
                <strong>Venue:</strong> {event.venue}
              </p>

              <h4 className="text-danger">
                Ticket Price : ₹{event.price}
              </h4>

              <hr />

              <h5>About the Event</h5>

              <p>{event.description}</p>

              <button
                className="btn btn-danger btn-lg mt-3"
                onClick={bookTicket}
              >
                <FaTicketAlt className="me-2" />
                Book Tickets
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EventDetails;