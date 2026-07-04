import React from "react";
import img2 from "../assets/image7.jpg";

function Home() {
  return (
    <div className="container mt-5">
      <div className="text-center">
        <h1 className="text-danger">Welcome to BookMyShow</h1>
        <p className="lead">
          Book movie tickets, events, concerts, and sports shows easily.
        </p>

        <img
          src={img2}
          alt="BookMyShow Banner"
          className="img-fluid rounded shadow"
        />
      </div>
    </div>
  );
}

export default Home;