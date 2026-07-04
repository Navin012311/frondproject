import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./Components/Navbar"
import Footer from "./Components/Footer"
import Notification from "./Components/Notification"
import SearchBar from "./Components/SearchBar"
import Seat from "./Components/Seat"
import QRCodeTicket from "./Components/QRCodeTicket"
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import SeatSelection from "./Components/SeatSelection";
import Payment from "./pages/Payment";
import Ticket from "./Components/Ticket";
import BookingHistory from "./pages/BookingHistory";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import Analytics from "./pages/Analytics";
import "bootstrap/dist/css/bootstrap.min.css";
function App() {
  return (
    <>
      <Notification />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              <SearchBar />
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/events" element={<Events />} />
        <Route path="/event-details" element={<EventDetails />} />

        <Route
          path="/seat-selection"
          element={
            <>
              <SeatSelection />
              <Seat />
            </>
          }
        />

        <Route path="/payment" element={<Payment />} />

        <Route
          path="/ticket"
          element={
            <>
              <Ticket />
              <QRCodeTicket />
            </>
          }
        />

        <Route path="/booking-history" element={<BookingHistory />} />
        <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />
        <Route path="/analytics" element={<Analytics />} />

        <Route
          path="*"
          element={<h2 style={{ textAlign: "center" }}>404 - Page Not Found</h2>}
        />
      </Routes>

      <Footer />
      </>
     
  );
}

export default App;