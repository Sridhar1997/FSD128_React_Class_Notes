import React from "react";
import { useFormik } from "formik";

export default function FormikExample() {
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      gender: "",
      skills: []
    },
    validate: (values) => {
      const errors = {};

      if (!values.name) {
        errors.name = "Name is required";
      }
      if (!values.email) {
        errors.email = "Email is required";
      }
      if (!values.password) {
        errors.password = "Password is required";
      } else if (values.password.length < 6) {
        errors.password = "Password must be at least 6 characters";
      }
      if (!values.confirmPassword) {
        errors.confirmPassword = "Confirm Password is required";
      } else if (values.confirmPassword !== values.password) {
        errors.confirmPassword = "Passwords must match";
      }
      if (!values.gender) {
        errors.gender = "Select a gender";
      }
      if (values.skills.length === 0) {
        errors.skills = "Select at least one skill";
      }

      return errors;
    },
    onSubmit: (values) => {
      alert("Form Submitted:\n" + JSON.stringify(values, null, 2));
    }
  });

  return (
    <div className="App">
      <h2>Formik Form Example</h2>
      <form onSubmit={formik.handleSubmit}>
        {/* Name */}
        <div>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            onChange={formik.handleChange}
            value={formik.values.name}
          />
          {formik.errors.name && <div style={{ color: "red" }}>{formik.errors.name}</div>}
        </div>

        {/* Email */}
        <div>
          <label>Email: </label>
          <input
            type="text"
            name="email"
            onChange={formik.handleChange}
            value={formik.values.email}
          />
          {formik.errors.email && <div style={{ color: "red" }}>{formik.errors.email}</div>}
        </div>

        {/* Password */}
        <div>
          <label>Password: </label>
          <input
            type="password"
            name="password"
            onChange={formik.handleChange}
            value={formik.values.password}
          />
          {formik.errors.password && <div style={{ color: "red" }}>{formik.errors.password}</div>}
        </div>

        {/* Confirm Password */}
        <div>
          <label>Confirm Password: </label>
          <input
            type="password"
            name="confirmPassword"
            onChange={formik.handleChange}
            value={formik.values.confirmPassword}
          />
          {formik.errors.confirmPassword && (
            <div style={{ color: "red" }}>{formik.errors.confirmPassword}</div>
          )}
        </div>

        {/* Gender */}
        <div>
          <label>Gender: </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={formik.handleChange}
              checked={formik.values.gender === "Male"}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={formik.handleChange}
              checked={formik.values.gender === "Female"}
            />
            Female
          </label>
          {formik.errors.gender && <div style={{ color: "red" }}>{formik.errors.gender}</div>}
        </div>

        {/* Skills */}
        <div>
          <label>Skills: </label>
          <label>
            <input
              type="checkbox"
              name="skills"
              value="Java"
              onChange={formik.handleChange}
              checked={formik.values.skills.includes("Java")}
            />
            Java
          </label>
          <label>
            <input
              type="checkbox"
              name="skills"
              value="Python"
              onChange={formik.handleChange}
              checked={formik.values.skills.includes("Python")}
            />
            Python
          </label>
          <label>
            <input
              type="checkbox"
              name="skills"
              value="JavaScript"
              onChange={formik.handleChange}
              checked={formik.values.skills.includes("JavaScript")}
            />
            JavaScript
          </label>
          {formik.errors.skills && <div style={{ color: "red" }}>{formik.errors.skills}</div>}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
