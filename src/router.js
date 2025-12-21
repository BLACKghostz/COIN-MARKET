import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Home from "./components/home";
import Login from "./components/auth/login";
import Signup from "./components/auth/signup";
import CreatePost from "./components/createposts";
import Posts from "./components/posts";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./components/profile";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,       
    children: [
      { index: true, element: <Home /> },       
      { path: "home", element: <Home /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "createposts", element:(<ProtectedRoute> <CreatePost /></ProtectedRoute>) },
      { path: "posts", element:(<ProtectedRoute><Posts /></ProtectedRoute>)},
      { path: "profile", element:(<ProtectedRoute><Profile /></ProtectedRoute>) },
    ],
  },
]);

export default router;
