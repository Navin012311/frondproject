import React from "react";
import QRCode from "react-qr-code";

function QRCodeTicket() {

  const ticket = {
    bookingId: "BMS2026001",
    movie: "Leo",
    theatre: "PVR Cinemas",
    date: "15 July 2026",
    time: "7:00 PM",
    seats: "A5, A6",
    amount: "₹500"
  };

  const qrData = `
Booking ID : ${ticket.bookingId}
Movie : ${ticket.movie}
Theatre : ${ticket.theatre}
Date : ${ticket.date}
Time : ${ticket.time}
Seats : ${ticket.seats}
Amount : ${ticket.amount}
`;

  return (
    <div className="container mt-5">

      <div className="card shadow-lg mx-auto" style={{ maxWidth: "600px" }}>

        <div className="card-header bg-danger text-white text-center">
          <h3>🎟 BookMyShow E-Ticket</h3>
        </div>

        <div className="card-body">

          <div className="row">

            {/* Ticket Details */}
            <div className="col-md-7">

              <h5><strong>Booking ID:</strong> {ticket.bookingId}</h5>

              <p><strong>Movie:</strong> {ticket.movie}</p>

              <p><strong>Theatre:</strong> {ticket.theatre}</p>

              <p><strong>Date:</strong> {ticket.date}</p>

              <p><strong>Time:</strong> {ticket.time}</p>

              <p><strong>Seats:</strong> {ticket.seats}</p>

              <p><strong>Total Amount:</strong> {ticket.amount}</p>

            </div>

            {/* QR Code */}
            <div className="col-md-5 text-center">

              <QRCode
                value={qrData}
                size={180}
              />

              <p className="mt-3">
                Scan this QR Code at the theatre entrance.
              </p>

            </div>

          </div>

        </div>

        <div className="card-footer text-center">

          <button
            className="btn btn-success me-2"
            onClick={() => window.print()}
          >
            Print Ticket
          </button>

          <button
            className="btn btn-primary"
            onClick={() => alert("Ticket Download Started")}
          >
            Download Ticket
          </button>

        </div>

      </div>

    </div>
  );
}

export default QRCodeTicket;