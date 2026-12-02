import "./App.css";
import Error from "./pages/Error";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/dashboard";
import Balance from "./pages/balanced";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";

function App() {
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: <Dashboard />,
      errorElement: <Error />,
    },
    {
      path: "/login",
      element: <SignIn />,
      errorElement: <Error />,
    },
    {
      path: "/register",
      element: <SignUp />,
      errorElement: <Error />,
    },
    {
      path: "/balance",
      element: <Balance />,
      errorElement: <Error />,
    },
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;
