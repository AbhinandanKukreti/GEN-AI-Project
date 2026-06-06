import {createBrowserRouter} from "react-router-dom";
import ErrorPage from "./ErrorPage.jsx";
import Login from "./features/auth/pages/login";
import Register from "./features/auth/pages/register";
import Protected from "./features/auth/components/protected.jsx";
import Home from "./features/interview/pages/home.jsx";
import Interview from "./features/interview/pages/interview.jsx";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Protected><Home /></Protected>,
    errorElement: <ErrorPage />
  },
  {
    path: "/login",
    element: <Login />,
    errorElement: <ErrorPage />
  },
  {
    path: "/register",
    element: <Register />,
    errorElement: <ErrorPage />
  },
  {
    path:"/interview/:interviewId",
    element:<Protected><Interview /></Protected>
  },
  {
    path: "*",
    element: <ErrorPage />
  }
])
