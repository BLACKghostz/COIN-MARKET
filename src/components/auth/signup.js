import React, { useState } from 'react';
import { useNavigate} from 'react-router-dom';
import axios from 'axios';
import '../../App.css';


function Hub(){

    const[user1 , Setuser1] = useState();
    const[email , Setemail] = useState();
    const[password , Setpassword] = useState();
    const[confirmpassword , Setconfirmpassword] = useState();
    const[error , Seterror] = useState();
    const navigate  = useNavigate();

    function signUp (event) {
        event.preventDefault();
        if(password !== confirmpassword){
            Seterror("Password and Confirm Password should be same");
            return
        }

        var user = {
        user1 : user1,
        email : email,
        password : password,
        confirmpassword : confirmpassword
        };

        axios.post("http://127.0.0.1:8000/apiSignup", user).then(response=>{
            Seterror('');
            navigate('/login');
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
        <h2>SIGNUP</h2>
        {error?<div className="alert alert-danger">{error}</div>:''}
        <form>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              onInput={(event)=>Setuser1(event.target.value)}
              placeholder="Enter your username"
            />
          </div>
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
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              onInput={(event)=>Setconfirmpassword(event.target.value)}
              placeholder="Confirm your password"
            />
          </div>
          <button type="submit" className="register-btn" onClick={signUp}>
            Register
          </button>
          <p>
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>
        <button
          className="home-button"
          onClick={() => navigate('/')} // Navigate to the home page
        >
          Home
        </button>
      </div>
    </div>



    );

}

export default Hub;
