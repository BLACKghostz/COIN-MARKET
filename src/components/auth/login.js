import React, { useState } from 'react';
import { useNavigate} from 'react-router-dom';
import axios from 'axios';
import '../../App.css';

function Log (){

    const[email ,Setemail] = useState();
    const[password,Setpassword] = useState();
    const[error,Seterror] = useState();
    const navigate = useNavigate();

    function login(event){
        event.preventDefault();
        var user = {
            email: email,
            password: password,
        };
        axios.post('',user).then(response=>{
            Seterror('');
            navigate('/posts');
        })
        .catch(error => {
            if (error.response && error.response.data && error.response.data.errors) {
                Seterror(Object.values(error.response.data.errors).join(' '));
            } else {
                Seterror('Failed to connect to the API or unexpected error');
            }
        });
    }

    return(
        <div>
      <div className="register-container">
        <h2>Login</h2>
        <form>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              onInput={(event)=>Setemail(event.target.value)}
              placeholder="Enter your email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              onInput={(event)=>Setpassword(event.target.value)}
              placeholder="Enter your password"
            />
          </div>
          <button type="submit" className="register-btn" onClick={login}>
            Login
          </button>
        </form>
        <button
          className="home-button"
          onClick={() => (window.location.href = "/")}
        >
          Home
        </button>
        <p>
          Don't have an account? <a href="/signup">Signup</a>
        </p>
      </div>
    </div>
  );   
}
export default Log;