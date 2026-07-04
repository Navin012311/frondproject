import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Seat() {
  const navigate = useNavigate();
  const ticketPrice = 250;

  const seatList = Array.from({ length: 50 }, (_, index) => ({
    id: index + 1,
    booked: [5, 8, 12, 15, 21, 28, 35, 42].includes(index + 1),
  }));

  const [selectedSeats, setSelectedSeats] = useState([]);

  const selectSeat = (seat) => {
    if (seat.booked) return;

    setSelectedSeats((prev) =>
      prev.includes(seat.id)
        ? prev.filter((id) => id !== seat.id)
        : [...prev, seat.id]
    );
  };

  const totalAmount = selectedSeats.length * ticketPrice;

  const handleProceed = () => {
    // You can pass the selected seats to the Payment page
    navigate("/payment", {
      state: {
        seats: selectedSeats,
        totalAmount,
      },
    });
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-danger mb-4">
        Select Your Seats
      </h2>

      {/* Screen */}
      <div className="bg-secondary text-white text-center p-2 rounded mb-4">
        SCREEN
      </div>

      {/* Seat Grid */}
      <div className="row justify-content-center">
        {seatList.map((seat) => (
          <div key={seat.id} className="col-2 col-sm-1 m-2">
            <button
              className={
                seat.booked
                  ? "btn btn-secondary w-100"
                  : selectedSeats.includes(seat.id)
                  ? "btn btn-success w-100"
                  : "btn btn-outline-primary w-100"
              }
              disabled={seat.booked}
              onClick={() => selectSeat(seat)}
            >
              {seat.id}
            </button>
          </div>
        ))}
      </div>

      {/* Booking Summary */}
      <div className="mt-5">
        <h4>Selected Seats</h4>

        <p>
          {selectedSeats.length === 0
            ? "No seats selected"
            : selectedSeats.join(", ")}
        </p>

        <h5>Total Tickets: {selectedSeats.length}</h5>

        <h5>Total Amount: ₹{totalAmount}</h5>

        <button
          className="btn btn-danger mt-3"
          disabled={selectedSeats.length === 0}
          onClick={handleProceed}
        >
          Proceed to Payment
        </button>
      </div>

      {/* Legend */}
      <div className="mt-4 d-flex justify-content-center gap-4">
        <div>
          <button className="btn btn-outline-primary btn-sm" disabled></button>
          <span className="ms-2">Available</span>
        </div>

        <div>
          <button className="btn btn-success btn-sm" disabled></button>
          <span className="ms-2">Selected</span>
        </div>

        <div>
          <button className="btn btn-secondary btn-sm" disabled></button>
          <span className="ms-2">Booked</span>
        </div>
      </div>
    </div>
  );
}

export default Seat;