import { useState } from "react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import "./styles/auth.css";

function App() {
  // This state decides which screen is visible Login or Signup
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="page-center">
      {/* Main authentication box */}
      <div className="auth-box">
        {/* 
          Toggle buttons Login/Signup animation is handled using CSS
        */}
        <div className={`switch-buttons ${isLogin ? "login" : "signup"}`}>
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
           Login
          </button>

          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {/* 
          Sliding container for Login & Signup forms
          CSS translateX is used for smooth transition
        */}
        <div className={`slider ${isLogin ? "show-login" : "show-signup"}`}>
          {/* Login form */}
          <Login />

          {/* Signup form */}
          <Signup />
        </div>
      </div>
    </div>
  );
}

export default App;
