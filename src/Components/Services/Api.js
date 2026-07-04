import axios from "axios";

// Backend Base URL
const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// =======================
// Authentication APIs
// =======================

// Register User
export const registerUser = (userData) =>
  API.post("/auth/register", userData);

// Login User
export const loginUser = (userData) =>
  API.post("/auth/login", userData);

// =======================
// Events APIs
// =======================

// Get All Events
export const getEvents = () =>
  API.get("/events");

// Get Event by ID
export const getEventById = (id) =>
  API.get(`/events/${id}`);

// Search Events
export const searchEvents = (keyword) =>
  API.get(`/events/search/${keyword}`);

// =======================
// Booking APIs
// =======================

// Book Ticket
export const bookTicket = (bookingData) =>
  API.post("/bookings", bookingData);

// Get Booking History
export const getBookingHistory = (userId) =>
  API.get(`/bookings/user/${userId}`);

// Cancel Booking
export const cancelBooking = (bookingId) =>
  API.delete(`/bookings/${bookingId}`);

// =======================
// Seat APIs
// =======================

// Get Available Seats
export const getSeats = (eventId) =>
  API.get(`/seats/${eventId}`);

// =======================
// Payment APIs
// =======================

// Create Payment
export const makePayment = (paymentData) =>
  API.post("/payment", paymentData);

// Verify Payment
export const verifyPayment = (paymentId) =>
  API.get(`/payment/${paymentId}`);

// =======================
// QR Ticket APIs
// =======================

// Generate QR Ticket
export const generateTicket = (bookingId) =>
  API.get(`/ticket/${bookingId}`);

// =======================
// Notifications
// =======================

// Get Notifications
export const getNotifications = (userId) =>
  API.get(`/notifications/${userId}`);

// =======================
// Organizer Dashboard
// =======================

// Organizer Events
export const organizerEvents = () =>
  API.get("/organizer/events");

// Add Event
export const addEvent = (eventData) =>
  API.post("/organizer/events", eventData);

// Update Event
export const updateEvent = (id, eventData) =>
  API.put(`/organizer/events/${id}`, eventData);

// Delete Event
export const deleteEvent = (id) =>
  API.delete(`/organizer/events/${id}`);

// =======================
// Analytics APIs
// =======================

// Dashboard Analytics
export const getAnalytics = () =>
  API.get("/analytics");

// Revenue Report
export const getRevenue = () =>
  API.get("/analytics/revenue");

// Booking Report
export const getBookingReport = () =>
  API.get("/analytics/bookings");

// =======================
// Default Export
// =======================

export default API;