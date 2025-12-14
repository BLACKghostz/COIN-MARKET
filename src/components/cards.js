import '../App.css';
import React from 'react';

function Card({ post }) {
  return (
    <div className="card">
      <h3 className="card-username">{post.username}</h3>
      <h4 className="card-title">{post.title}</h4>
      <p className="card-description">{post.description}</p>
    </div>
  );
}

export default Card;
