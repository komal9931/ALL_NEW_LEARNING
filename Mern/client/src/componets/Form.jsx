import { useState } from "react";

const FormSubmission = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    password: "",
    city: "",
    gender: "",
    hobbies: [],
  });

  const handleChange = (e) => {
    console.log(e);
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prevData) => ({
        ...prevData,
        hobbies: checked
          ? [...prevData.hobbies, value]
          : prevData.hobbies.filter((hobby) => hobby !== value),
      }));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Form submitted successfully!");
  };

  return (
    
    <div className="container mt-5">
      <h2 className="text-center mb-4">Form Submission</h2>
      <form
        className="shadow p-4 rounded bg-light"
        onSubmit={handleSubmit}
        style={{ maxWidth: "600px", margin: "auto" }}
      >
        {/* Name */}
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name:
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email:
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Contact */}
        <div className="mb-3">
          <label htmlFor="contact" className="form-label">
            Contact:
          </label>
          <input
            type="text"
            className="form-control"
            id="contact"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password:
          </label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* City */}
        <div className="mb-3">
          <label htmlFor="city" className="form-label">
            City:
          </label>
          <select
            className="form-select"
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select City
            </option>
            <option value="New York">New York</option>
            <option value="Los Angeles">Los Angeles</option>
            <option value="Chicago">Chicago</option>
            <option value="Houston">Houston</option>
          </select>
        </div>

        {/* Gender */}
        <div className="mb-3">
          <label className="form-label">Gender:</label>
          <div>
            <div className="form-check form-check-inline">
              <input
                type="radio"
                id="male"
                name="gender"
                value="Male"
                className="form-check-input"
                onChange={handleChange}
                required
              />
              <label htmlFor="male" className="form-check-label">
                Male
              </label>
            </div>
            <div className="form-check form-check-inline">
              <input
                type="radio"
                id="female"
                name="gender"
                value="Female"
                className="form-check-input"
                onChange={handleChange}
              />
              <label htmlFor="female" className="form-check-label">
                Female
              </label>
            </div>
          </div>
        </div>

        {/* Hobbies */}
        <div className="mb-3">
          <label className="form-label">Hobbies:</label>
          <div>
            <div className="form-check">
              <input
                type="checkbox"
                id="reading"
                name="hobbies"
                value="Reading"
                className="form-check-input"
                onChange={handleChange}
              />
              <label htmlFor="reading" className="form-check-label">
                Reading
              </label>
            </div>
            <div className="form-check">
              <input
                type="checkbox"
                id="traveling"
                name="hobbies"
                value="Traveling"
                className="form-check-input"
                onChange={handleChange}
              />
              <label htmlFor="traveling" className="form-check-label">
                Traveling
              </label>
            </div>
            <div className="form-check">
              <input
                type="checkbox"
                id="sports"
                name="hobbies"
                value="Sports"
                className="form-check-input"
                onChange={handleChange}
              />
              <label htmlFor="sports" className="form-check-label">
                Sports
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default FormSubmission;
