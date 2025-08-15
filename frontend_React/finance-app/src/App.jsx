import React, { useEffect, useState } from "react";
import api from "./api";

import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    is_income: false,
    date: "",
  });

  const fetchTransactions = async () => {
    try {
      const response = await api.get("/transactions");
      setTransactions(response.data);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  const handleInputChange = (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;

    setFormData({
      ...formData,
      [event.target.name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post("/transaction", formData);
      fetchTransactions();
      setFormData({
        amount: "",
        category: "",
        description: "",
        is_income: false,
        date: "",
      });
    } catch (error) {
      console.error("Error creating transaction:", error);
    }
  };

  return (
    <>
      <div>
        <nav className="navbar navbar-dark bg-primary">
          <div className="container-fluid">
            <a className="navbar-brand" href="#">
              Padi Finance App
            </a>
          </div>
        </nav>
        <div className="container">
          <form onSubmit={handleSubmit}>
            <div className="mb-3 mt-3">
              <label htmlFor="amount" className="form-label">
                Amount
              </label>
              <input
                type="number"
                className="form-control"
                id="amount"
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="category" className="form-label mt-3">
                Category
              </label>
              <input
                type="text"
                className="form-control"
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              />

              <label htmlFor="description" className="form-label mt-3">
                Description
              </label>
              <input
                type="text"
                className="form-control"
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
              />

              <div className="form-check mt-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="is_income"
                  name="is_income"
                  checked={formData.is_income}
                  onChange={handleInputChange}
                />
                <label className="form-check-label" htmlFor="is_income">
                  Is Income
                </label>
              </div>

              <label htmlFor="date" className="form-label mt-3">
                Date
              </label>
              <input
                type="date"
                className="form-control"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />

              <button type="submit" className="btn btn-primary mt-4">
                Add Transaction
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default App;
