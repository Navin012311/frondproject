import React from "react";
import {
  FaTicketAlt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaDownload,
  FaEye
} from "react-icons/fa";

function BookingHistory() {

  const bookings = [
    {
      id: "BMS1001",
      movie: "Leo",
      theatre: "PVR Cinemas",
      date: "15 July 2026",
      time: "7:00 PM",
      seats: "A5, A6",
      amount: 500,
      status: "Confirmed"
    },
    {
      id: "BMS1002",
      movie: "Jailer",
      theatre: "INOX",
      date: "20 July 2026",
      time: "6:30 PM",
      seats: "C3, C4",
      amount: 600,
      status: "Confirmed"
    },
    {
      id: "BMS1003",
      movie: "AR Rahman Live Concert",
      theatre: "Chennai Stadium",
      date: "25 July 2026",
      time: "8:00 PM",
      seats: "VIP-12",
      amount: 1500,
      status: "Confirmed"
    }
  ];

  return (
    <div className="container mt-5">

      <h2 className="text-center text-danger mb-4">
        <FaTicketAlt className="me-2" />
        Booking History
      </h2>

      <div className="table-responsive">

        <table className="table table-bordered table-hover shadow">

          <thead className="table-danger">

            <tr>
              <th>Booking ID</th>
              <th>Event</th>
              <th>Date</th>
              <th>Time</th>
              <th>Venue</th>
              <th>Seats</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {bookings.map((booking) => (

              <tr key={booking.id}>

                <td>{booking.id}</td>

                <td>{booking.movie}</td>

                <td>
                  <FaCalendarAlt className="me-2 text-primary" />
                  {booking.date}
                </td>

                <td>{booking.time}</td>

                <td>
                  <FaMapMarkerAlt className="me-2 text-danger" />
                  {booking.theatre}
                </td>

                <td>{booking.seats}</td>

                <td>₹{booking.amount}</td>

                <td>
                  <span className="badge bg-success">
                    {booking.status}
                  </span>
                </td>

                <td>

                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() =>
                      alert("Viewing Ticket : " + booking.id)
                    }
                  >
                    <FaEye />
                  </button>

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() =>
                      alert("Downloading Ticket : " + booking.id)
                    }
                  >
                    <FaDownload />
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default BookingHistory;