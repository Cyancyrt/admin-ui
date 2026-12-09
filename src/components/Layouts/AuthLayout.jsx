import React from "react";
import Logo from "../elements/Logo";
import { ThemeContext } from "../../context/ThemeContext.jsx";

function AuthLayout(props) {
  const { children } = props;
  const { theme } = React.useContext(ThemeContext);
  return (
    <>
      <main
        className={`min-h-screen bg-special-mainBg flex items-center justify-center ${theme.name}`}
      >
        {/* container start */}
        <div className="w-full max-w-sm">
          {/* logo start */}
          <Logo />
          {children}
          {/* logo end */}
          {/*form  */}
        </div>
        {/* container end */}
      </main>
    </>
  );
}

export default AuthLayout;
