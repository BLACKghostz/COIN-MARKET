import React from "react";
import { Link } from "react-router-dom";
import '../App.css';


function Home() {
  return (
    <div className="home-container">
      <h1>🚀 Welcome to Coin Market Hub</h1>
      <p>Your Space to Explore, Share & Talk All Things Crypto</p>

      <p>Whether you're a curious beginner or a seasoned trader, Coin Market Hub is your go-to community to stay informed and inspired in the ever-evolving world of cryptocurrency.</p>

      <ul>
        <li>📚 Read the latest crypto news, trends, and insights</li>
        <li>✍️ Create your own posts, ideas, or market analysis</li>
        <li>💬 Discuss strategies, coins, and blockchain innovations with like-minded crypto enthusiasts</li>
      </ul>

      <p>Join us and become part of a vibrant, knowledge-driven crypto community.</p>
      <p>Let’s decode the future of finance—together.</p>

      <div>
        <Link to="/login" className="cta-button">CLICK HERE to Login</Link>    
      </div>
    </div>
  );
}

export default Home;
