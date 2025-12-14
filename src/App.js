import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar";

function App() {
  const [posts, setPosts] = useState([]);

  const addPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  return (
    <>
      <Navbar />
      <Outlet context={{ posts, addPost }} />
    </>
  );
}

export default App;
