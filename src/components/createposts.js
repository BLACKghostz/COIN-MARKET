import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import '../App.css';

function CreatePost() {
  const [username, setUsername] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const navigate = useNavigate();
  const { addPost } = useOutletContext();   // NOW THIS WILL NOT BE UNDEFINED

  const handleSubmit = (e) => {
    e.preventDefault();
    addPost({ username, title, description });
    navigate("/posts");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" required />
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" required />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default CreatePost;
