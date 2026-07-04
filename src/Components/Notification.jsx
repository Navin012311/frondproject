import React, { useState } from "react";
import {
  FaBell,
  FaCheckCircle,
  FaTicketAlt,
  FaTimes
} from "react-icons/fa";

function Notification() {

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Booking Successful",
      message: "Your movie tickets have been booked successfully.",
      type: "success"
    },
    {
      id: 2,
      title: "Payment Successful",
      message: "Your payment has been received.",
      type: "success"
    },
    {
      id: 3,
      title: "New Event",
      message: "AR Rahman Live Concert tickets are now available.",
      type: "info"
    }
  ]);

  const removeNotification = (id) => {
    setNotifications(
      notifications.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="container mt-4">

      <div className="card shadow">

        <div className="card-header bg-danger text-white">
          <h4 className="mb-0">
            <FaBell className="me-2" />
            Notifications
          </h4>
        </div>

        <div className="card-body">

          {notifications.length === 0 ? (

            <div className="text-center">
              <h5>No Notifications</h5>
            </div>

          ) : (

            notifications.map((item) => (

              <div
                key={item.id}
                className={`alert ${
                  item.type === "success"
                    ? "alert-success"
                    : "alert-info"
                } d-flex justify-content-between align-items-center`}
              >

                <div>

                  <h5>
                    {item.type === "success"
                      ? <FaCheckCircle className="me-2" />
                      : <FaTicketAlt className="me-2" />
                    }

                    {item.title}
                  </h5>

                  <p className="mb-0">
                    {item.message}
                  </p>

                </div>

                <button
                  className="btn btn-sm btn-outline-dark"
                  onClick={() => removeNotification(item.id)}
                >
                  <FaTimes />
                </button>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}

export default Notification;