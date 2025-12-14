import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "./components/home";
import Login from "./components/auth/login";
import Signup from "./components/auth/signup";
import CreatePost from "./components/createposts";
import Posts from "./components/posts";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,        // App WRAPS all child pages
    children: [
      { index: true, element: <Home /> },        // localhost:3000/
      { path: "home", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "createposts", element: <CreatePost /> },
      { path: "posts", element: <Posts /> },
    ],
  },
]);

export default router;
