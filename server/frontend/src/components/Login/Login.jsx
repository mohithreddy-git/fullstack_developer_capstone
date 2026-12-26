import React, { useState } from 'react';
import Header from '../Header/Header';
import './Login.css';

const Login = ({ onClose }) => {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [open, setOpen] = useState(true);

  const loginUrl = window.location.origin + '/djangoapp/login';

  const login = async (e) => {
    e.preventDefault();
    const res = await fetch(loginUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userName: userName,
        password: password
      })
    });

    const json = await res.json();
    if (json.status != null && json.status === 'Authenticated') {
      sessionStorage.setItem('username', json.userName);
      setOpen(false);
    } else {
      alert('The user could not be authenticated.');
    }
  };

  if (!open) {
    window.location.href = '/dealers';
  }

  return (
    <div>
      <Header />
      <div onClick={onClose}>
        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="modalContainer"
        >
          <form className="login_panel" onSubmit={login}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#0d3b46' }}>Login</h2>
            <div className="input">
              <span className="input_field">Username</span>
              <input
                type="text"
                name="username"
                placeholder="Username"
                className="form-control"
                onChange={(e) => setUserName(e.target.value)}
                required
              />
            </div>
            <div className="input">
              <span className="input_field">Password</span>
              <input
                name="psw"
                type="password"
                placeholder="Password"
                className="form-control"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="login_actions">
              <input className="action_button" type="submit" value="Login" />
              <input
                className="action_button cancel_button"
                type="button"
                value="Cancel"
                onClick={() => setOpen(false)}
              />
            </div>
            <a className="loginlink" href="/register" style={{ justifyContent: 'center', marginTop: '14px' }}>
              Register Now
            </a>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
