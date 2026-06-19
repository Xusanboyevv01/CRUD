import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    topic: "",
    slot: "",
  });

  const [loading, setLoading] = useState(false); 

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); 

    try {
      await axios.post("http://localhost:3002/users", form);
      
      alert("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
      
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        topic: "",
        slot: "",
      });
    } catch (err) {
      console.error("Server bilan bog'lanishda xatolik:", err);
      
      alert(`Xatolik yuz berdi: ${err.message}. Server yoqilganini tekshiring!`);
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className="katta-div">
      <form className="ikkinchi-div" onSubmit={handleSubmit}>
        <h2>Event Registration</h2>
        <p className="place">Register with us to get more details.</p>
        
        <label>Name</label>
        <div className="NEW">
          <input
            type="text"
            name="firstName"
            placeholder="First"
            value={form.firstName}
            onChange={handleChange}
            required
          />
          <label id="Last">Last</label>
          <input
            type="text"
            name="lastName"
            placeholder="Last"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <label>Topic</label>
        <select
          name="topic"
          value={form.topic}
          onChange={handleChange}
          required
        >
          <option value="">Select topic</option>
          <option value="React">React</option>
          <option value="Vue">Vue</option>
          <option value="Angular">Angular</option>
        </select>

        <label>Preferred Slot</label>
        <select 
          name="slot" 
          value={form.slot} 
          onChange={handleChange} 
          required
        >
          <option value="">Select slot</option>
          <option value="Morning">Morning</option>
          <option value="Afternoon">Afternoon</option>
          <option value="Evening">Evening</option>
        </select>

        <button type="submit" className="btn" disabled={loading}>
          {loading ? "Yuborilmoqda..." : "Sign me up"}
        </button>
      </form>
    </div>
  );
};

export default Login;
