import React, { useState } from "react";
import "./FormAssignment.css";

export default function FormAssignment() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    gender: "",
    country: "",
    hobby: [],
  });

  const [data, setData] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        hobby: checked
          ? [...prev.hobby, value]
          : prev.hobby.filter((h) => h !== value),
      }));
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const validate = () => {
    const err = {};

    if (!form.firstName.trim()) err.firstName = "First name is required";
    if (!form.lastName.trim()) err.lastName = "Last name is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email) err.email = "Email required";
    else if (!emailRegex.test(form.email)) err.email = "Invalid email";

    const phoneRegex = /^[0-9]{10}$/;
    if (!form.phone) err.phone = "Phone required";
    else if (!phoneRegex.test(form.phone))
      err.phone = "Phone must be 10 digits";

    if (!form.gender) err.gender = "Select gender";
    if (!form.country) err.country = "Select country";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = form;
      setData(updated);
      setEditIndex(null);
    } else {
      setData([...data, form]);
    }

    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      gender: "",
      country: "",
      hobby: [],
    });

    setErrors({});
  };

  const handleEdit = (index) => {
    setForm(data[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (index) => {
    if (!window.confirm("Are you sure?")) return;
    setData(data.filter((_, i) => i !== index));
  };

  return (
    <div className="app-wrap">
      <div className="card">
        <header>
          <h1>Student Registration Form</h1>
          <div className="sub">Add · Edit · Delete Records</div>
        </header>

        <form onSubmit={handleSubmit}>
          <div>
            <label>First Name</label>
            <input
              type="text"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
            {errors.firstName && <div className="errors">{errors.firstName}</div>}
          </div>

          <div>
            <label>Last Name</label>
            <input
              type="text"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
            {errors.lastName && <div className="errors">{errors.lastName}</div>}
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <div className="errors">{errors.email}</div>}
          </div>

          <div>
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
            />
            {errors.phone && <div className="errors">{errors.phone}</div>}
          </div>

          <div>
            <label>Gender</label>
            <div className="radio-group">
              <label><input type="radio" name="gender" value="Male"
                checked={form.gender === "Male"} onChange={handleChange}/> Male</label>
              <label><input type="radio" name="gender" value="Female"
                checked={form.gender === "Female"} onChange={handleChange}/> Female</label>
            </div>
            {errors.gender && <div className="errors">{errors.gender}</div>}
          </div>

          <div>
            <label>Country</label>
            <select name="country" value={form.country} onChange={handleChange}>
              <option value="">-- Select --</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
              <option value="UK">UK</option>
            </select>
            {errors.country && <div className="errors">{errors.country}</div>}
          </div>

          <div className="full">
            <label>Hobbies</label>
            <div className="checkbox-group">
              {["Cricket", "Music", "Reading", "Travelling"].map((h) => (
                <label key={h}>
                  <input
                    type="checkbox"
                    value={h}
                    checked={form.hobby.includes(h)}
                    onChange={handleChange}
                  />
                  {h}
                </label>
              ))}
            </div>
          </div>

          <div className="full actions">
            <button className="primary" type="submit">
              {editIndex !== null ? "Update" : "Submit"}
            </button>

            <button
              className="ghost"
              type="button"
              onClick={() =>
                setForm({
                  firstName: "",
                  lastName: "",
                  email: "",
                  phone: "",
                  gender: "",
                  country: "",
                  hobby: [],
                })
              }
            >
              Clear
            </button>
          </div>
        </form>
      </div>

      <div className="grid-wrap">
        <div className="card table-wrap">
          <header>
            <h1>Saved Records</h1>
          </header>

          <table>
            <thead>
              <tr>
                <th>First</th>
                <th>Last</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Gender</th>
                <th>Country</th>
                <th>Hobbies</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.length === 0 && (
                <tr>
                  <td colSpan="8" className="center">No records found.</td>
                </tr>
              )}

              {data.map((row, i) => (
                <tr key={i}>
                  <td data-label="First">{row.firstName}</td>
                  <td data-label="Last">{row.lastName}</td>
                  <td data-label="Email">{row.email}</td>
                  <td data-label="Phone">{row.phone}</td>
                  <td data-label="Gender">{row.gender}</td>
                  <td data-label="Country">{row.country}</td>
                  <td data-label="Hobbies">
                    {row.hobby.length
                      ? row.hobby.map((h) => <span key={h} className="chip">{h}</span>)
                      : "—"}
                  </td>

                  <td data-label="Actions" className="actions-cell">
                    <button className="ghost" onClick={() => handleEdit(i)}>Edit</button>
                    <button className="warn" onClick={() => handleDelete(i)}>Delete</button>
                  </td>
                </tr>
              ))}

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
