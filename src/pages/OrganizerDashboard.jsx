import React from "react";
import {
  FaCalendarAlt,
  FaTicketAlt,
  FaUsers,
  FaRupeeSign,
  FaPlus,
  FaEdit,
  FaTrash
} from "react-icons/fa";

function OrganizerDashboard() {

  const events = [
    {
      id: 1,
      name: "Leo Movie",
      venue: "PVR Cinemas",
      date: "15 July 2026",
      tickets: 250
    },
    {
      id: 2,
      name: "AR Rahman Concert",
      venue: "Chennai Stadium",
      date: "20 July 2026",
      tickets: 500
    },
    {
      id: 3,
      name: "IPL Match",
      venue: "Chepauk",
      date: "28 July 2026",
      tickets: 800
    }
  ];

  return (
    <div className="container-fluid mt-4">

      <h2 className="text-center text-danger mb-4">
        Organizer Dashboard
      </h2>

      {/* Dashboard Cards */}
      <div className="row">

        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white shadow">
            <div className="card-body text-center">
              <FaCalendarAlt size={40} />
              <h4 className="mt-2">15</h4>
              <p>Total Events</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white shadow">
            <div className="card-body text-center">
              <FaTicketAlt size={40} />
              <h4 className="mt-2">1,250</h4>
              <p>Total Bookings</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-dark shadow">
            <div className="card-body text-center">
              <FaUsers size={40} />
              <h4 className="mt-2">850</h4>
              <p>Registered Users</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
              <FaRupeeSign size={40} />
              <h4 className="mt-2">₹2,50,000</h4>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

      </div>

      {/* Event Management */}

      <div className="card shadow mt-4">

        <div className="card-header bg-danger text-white d-flex justify-content-between align-items-center">

          <h4>Manage Events</h4>

          <button
            className="btn btn-light"
            onClick={() => alert("Add Event")}
          >
            <FaPlus className="me-2" />
            Add Event
          </button>

        </div>

        <div className="card-body">

          <table className="table table-bordered table-hover">

            <thead className="table-danger">

              <tr>
                <th>ID</th>
                <th>Event</th>
                <th>Venue</th>
                <th>Date</th>
                <th>Tickets Sold</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {events.map((event) => (

                <tr key={event.id}>

                  <td>{event.id}</td>

                  <td>{event.name}</td>

                  <td>{event.venue}</td>

                  <td>{event.date}</td>

                  <td>{event.tickets}</td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() =>
                        alert("Edit Event: " + event.name)
                      }
                    >
                      <FaEdit />
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        alert("Delete Event: " + event.name)
                      }
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Recent Bookings */}

      <div className="card shadow mt-4">

        <div className="card-header bg-success text-white">
          <h4>Recent Bookings</h4>
        </div>

        <div className="card-body">

          <table className="table table-striped">

            <thead>

              <tr>
                <th>Booking ID</th>
                <th>User</th>
                <th>Event</th>
                <th>Seats</th>
                <th>Amount</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>BMS1001</td>
                <td>Rahul</td>
                <td>Leo Movie</td>
                <td>A5, A6</td>
                <td>₹500</td>
              </tr>

              <tr>
                <td>BMS1002</td>
                <td>Priya</td>
                <td>AR Rahman Concert</td>
                <td>VIP-12</td>
                <td>₹1500</td>
              </tr>

              <tr>
                <td>BMS1003</td>
                <td>Arun</td>
                <td>IPL Match</td>
                <td>B10</td>
                <td>₹800</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default OrganizerDashboard;