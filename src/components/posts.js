import { useOutletContext } from "react-router-dom";
import '../App.css';

function Posts() {
  const { posts } = useOutletContext();

  return (
    <div className="posts-container">
      <h2>All Posts</h2>

      {posts.length === 0 && <p>No posts yet.</p>}

      {posts.map((post, index) => (
        <div key={index} className="post-card">
          <h3>{post.title}</h3>
          <p><strong>By:</strong> {post.username}</p>
          <p>{post.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Posts;
