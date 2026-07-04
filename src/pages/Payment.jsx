import React, { useState } from "react";
import {
  FaCreditCard,
  FaMobileAlt,
  FaUniversity,
  FaLock
} from "react-icons/fa";

function Payment() {
  const [paymentMethod, setPaymentMethod] = useState("Card");

  const [formData, setFormData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
    upiId: "",
    bank: ""
  });

  const amount = 500;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePayment = (e) => {
    e.preventDefault();

    alert(
      "✅ Payment Successful!\n\n" +
      "Amount Paid: ₹" +
      amount +
      "\n\nThank you for booking with BookMyShow."
    );
  };

  return (
    <div className="container mt-5 mb-5">

      <div className="row justify-content-center">

        <div className="col-md-7">

          <div className="card shadow-lg">

            <div className="card-header bg-danger text-white text-center">
              <h2>💳 Payment Gateway</h2>
            </div>

            <div className="card-body">

              <h4 className="text-center text-success mb-4">
                Total Amount : ₹{amount}
              </h4>

              {/* Payment Method */}

              <div className="mb-4">

                <label className="form-label fw-bold">
                  Select Payment Method
                </label>

                <select
                  className="form-select"
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                >
                  <option>Card</option>
                  <option>UPI</option>
                  <option>Net Banking</option>
                </select>

              </div>

              <form onSubmit={handlePayment}>

                {/* CARD */}

                {paymentMethod === "Card" && (

                  <>

                    <div className="mb-3">

                      <label className="form-label">
                        <FaCreditCard className="me-2" />
                        Card Number
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="1234 5678 9012 3456"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleChange}
                        required
                      />

                    </div>

                    <div className="mb-3">

                      <label className="form-label">
                        Card Holder Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        placeholder="John Doe"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleChange}
                        required
                      />

                    </div>

                    <div className="row">

                      <div className="col-md-6">

                        <label className="form-label">
                          Expiry Date
                        </label>

                        <input
                          type="month"
                          className="form-control"
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleChange}
                          required
                        />

                      </div>

                      <div className="col-md-6">

                        <label className="form-label">
                          CVV
                        </label>

                        <input
                          type="password"
                          className="form-control"
                          maxLength="3"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          required
                        />

                      </div>

                    </div>

                  </>

                )}

                {/* UPI */}

                {paymentMethod === "UPI" && (

                  <div className="mb-3">

                    <label className="form-label">
                      <FaMobileAlt className="me-2" />
                      UPI ID
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      placeholder="name@upi"
                      name="upiId"
                      value={formData.upiId}
                      onChange={handleChange}
                      required
                    />

                  </div>

                )}

                {/* NET BANKING */}

                {paymentMethod === "Net Banking" && (

                  <div className="mb-3">

                    <label className="form-label">
                      <FaUniversity className="me-2" />
                      Select Bank
                    </label>

                    <select
                      className="form-select"
                      name="bank"
                      value={formData.bank}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose Bank</option>
                      <option>SBI</option>
                      <option>HDFC</option>
                      <option>ICICI</option>
                      <option>Axis Bank</option>
                    </select>

                  </div>

                )}

                <div className="alert alert-success mt-4">
                  <FaLock className="me-2" />
                  Your payment is secured with SSL encryption.
                </div>

                <button
                  className="btn btn-danger w-100 btn-lg"
                  type="submit"
                >
                  Pay ₹{amount}
                </button>

              </form>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Payment;