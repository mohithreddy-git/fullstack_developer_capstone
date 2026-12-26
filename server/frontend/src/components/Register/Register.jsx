import React, { useState } from 'react';
import Header from '../Header/Header';
import './Register.css';

const Register = () => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const gohome = () => {
    window.location.href = window.location.origin;
  };

  const register = async (e) => {
    e.preventDefault();
    const registerUrl = window.location.origin + '/djangoapp/register';

    const res = await fetch(registerUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userName: userName,
        password: password,
        firstName: firstName,
        lastName: lastName,
        email: email
      })
    });

    const json = await res.json();
    if (json.status) {
      sessionStorage.setItem('username', json.userName);
      window.location.href = '/dealers';
    } else if (json.error === 'Already Registered') {
      alert('The user with same username is already registered');
      window.location.href = window.location.origin;
    }
  };

  return (
    <div>
      <Header />
      <div className="register_container">
        <div className="header_row">
          <span className="register_title">SignUp</span>
          <button type="button" className="close_btn" onClick={gohome} aria-label="Close">
            ×
          </button>
        </div>
        <hr />
        <form onSubmit={register}>
          <div className="inputs">
            <div className="input_group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                name="username"
                placeholder="Username"
                className="input_field_box"
                onChange={(e) => setUserName(e.target.value)}
                required
              />
            </div>
            <div className="input_group">
              <label htmlFor="first_name">First Name</label>
              <input
                id="first_name"
                type="text"
                name="first_name"
                placeholder="First Name"
                className="input_field_box"
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="input_group">
              <label htmlFor="last_name">Last Name</label>
              <input
                id="last_name"
                type="text"
                name="last_name"
                placeholder="Last Name"
                className="input_field_box"
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
            <div className="input_group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Email"
                className="input_field_box"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="input_group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="psw"
                type="password"
                placeholder="Password"
                className="input_field_box"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="submit_panel">
            <input className="submit" type="submit" value="Register" />
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
