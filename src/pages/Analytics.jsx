import React from "react";
import {
  FaUsers,
  FaTicketAlt,
  FaCalendarAlt,
  FaRupeeSign
} from "react-icons/fa";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from "chart.js";

import { Bar, Pie } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Title
);

function Analytics() {

  const bookingData = {
    labels: [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun"
    ],
    datasets: [
      {
        label: "Bookings",
        data: [120, 180, 250, 300, 450, 500],
        backgroundColor: [
          "#dc3545",
          "#0d6efd",
          "#198754",
          "#ffc107",
          "#6f42c1",
          "#20c997"
        ]
      }
    ]
  };

  const revenueData = {
    labels: [
      "Movies",
      "Concerts",
      "Sports",
      "Comedy"
    ],
    datasets: [
      {
        data: [40, 25, 20, 15],
        backgroundColor: [
          "#dc3545",
          "#0d6efd",
          "#198754",
          "#ffc107"
        ]
      }
    ]
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center text-danger mb-4">
        📊 BookMyShow Analytics Dashboard
      </h2>

      {/* Dashboard Cards */}

      <div className="row">

        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white shadow">
            <div className="card-body text-center">
              <FaUsers size={40} />
              <h3 className="mt-2">15,000</h3>
              <p>Total Users</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white shadow">
            <div className="card-body text-center">
              <FaTicketAlt size={40} />
              <h3 className="mt-2">8,750</h3>
              <p>Tickets Sold</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-warning shadow">
            <div className="card-body text-center">
              <FaCalendarAlt size={40} />
              <h3 className="mt-2">120</h3>
              <p>Events</p>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-danger text-white shadow">
            <div className="card-body text-center">
              <FaRupeeSign size={40} />
              <h3 className="mt-2">₹12,50,000</h3>
              <p>Revenue</p>
            </div>
          </div>
        </div>

      </div>

      {/* Charts */}

      <div className="row mt-5">

        {/* Bar Chart */}

        <div className="col-md-7">

          <div className="card shadow">

            <div className="card-header bg-danger text-white">
              Monthly Ticket Bookings
            </div>

            <div className="card-body">

              <Bar
                data={bookingData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      display: false
                    }
                  }
                }}
              />

            </div>

          </div>

        </div>

        {/* Pie Chart */}

        <div className="col-md-5">

          <div className="card shadow">

            <div className="card-header bg-success text-white">
              Revenue by Category
            </div>

            <div className="card-body">

              <Pie
                data={revenueData}
              />

            </div>

          </div>

        </div>

      </div>

      {/* Recent Statistics */}

      <div className="card shadow mt-5">

        <div className="card-header bg-dark text-white">
          Performance Report
        </div>

        <div className="card-body">

          <table className="table table-bordered table-striped">

            <thead className="table-danger">

              <tr>
                <th>Category</th>
                <th>Events</th>
                <th>Bookings</th>
                <th>Revenue</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>Movies</td>
                <td>45</td>
                <td>3500</td>
                <td>₹5,50,000</td>
              </tr>

              <tr>
                <td>Concerts</td>
                <td>20</td>
                <td>2000</td>
                <td>₹3,00,000</td>
              </tr>

              <tr>
                <td>Sports</td>
                <td>30</td>
                <td>1800</td>
                <td>₹2,50,000</td>
              </tr>

              <tr>
                <td>Comedy</td>
                <td>25</td>
                <td>1450</td>
                <td>₹1,50,000</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Analytics;