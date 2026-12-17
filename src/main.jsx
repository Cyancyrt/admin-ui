import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import PageLogin from "./Latihan/pages/PageLogin.jsx";
// import PageRegister from "./Latihan/pages/PageRegister.jsx";
// import Form from "./latihan/Form.jsx";
import App from "./App.jsx";
import { ThemeContextProvider } from "./context/ThemeContext.jsx";
import { AuthContextProvider } from "./context/AuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <ThemeContextProvider>
        <App />
      </ThemeContextProvider>
    </AuthContextProvider>
  </StrictMode>,
);
