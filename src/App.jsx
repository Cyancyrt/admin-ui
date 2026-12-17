import "./App.css";
import Error from "./pages/Error";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/dashboard";
import Balance from "./pages/balanced";
import {
  createBrowserRouter,
  Navigate,
  Link,
  RouterProvider,
} from "react-router-dom";
import { AuthContext } from "./context/AuthContext";
import { useContext } from "react";

function App() {
  const { user } = useContext(AuthContext);
  const RequireAuth = ({ children }) => {
    return user ? children : <Navigate to="/login" />;
  };
  const NotRequireAuth = ({ children }) => {
    return !user ? children : <Navigate to="/" />;
  };
  const myRouter = createBrowserRouter([
    {
      path: "/",
      element: (
        <RequireAuth>
          <Dashboard />
        </RequireAuth>
      ),
      errorElement: <Error />,
    },
    {
      path: "/login",
      element: (
        <NotRequireAuth>
          <SignIn />
        </NotRequireAuth>
      ),
    },
    {
      path: "/register",
      element: (
        <NotRequireAuth>
          <SignUp />
        </NotRequireAuth>
      ),
    },
    {
      path: "/balance",
      element: (
        <RequireAuth>
          <Balance />
        </RequireAuth>
      ),
    },
  ]);

  return (
    <>
      <RouterProvider router={myRouter} />
    </>
  );
}

export default App;
