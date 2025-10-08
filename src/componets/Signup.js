import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Signup = (props) => {
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "", cpassword: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

      if (credentials.password !== credentials.cpassword) {
      props.showAlert("Passwords do not match!", "danger");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/user", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: credentials.name,
          email: credentials.email,
          password: credentials.password,
        }),
      });

      const json = await response.json();
      console.log(json); // Check response structure

      

      if (response.ok && json.authtoken) {
        
        localStorage.setItem('token', json.authtoken);
        navigate("/");
        props.showAlert("Account created successfully","success");
      } else {
          props.showAlert("Signup failed: " + (json.error || "Invalid details"), "danger");

      }
      } catch (error) {
        console.error("Error:", error);
        alert("An error occurred. See console for details.");
      }
    };

    const handleChange = (e) => {
      setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };
    return (
       <div className='mt-2'>
            <h2>Create a account to use  iNotebook</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name</label>
            <input type="text" name='name' className="form-control" id="exampleInputEmail1" onChange={handleChange} aria-describedby="emailHelp" />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input type="email" name="email" className="form-control" onChange={handleChange} id="email" aria-describedby="emailHelp" />
            <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input type="password" name='password' className="form-control" id="password" onChange={handleChange} />
          </div>
          <div className="mb-3">
            <label htmlFor="cpassword" className="form-label">confirm Password</label>
            <input type="password" name='cpassword' className="form-control" id="cpassword" onChange={handleChange} />
          </div>

          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </div>
    )
  }

  export default Signup
