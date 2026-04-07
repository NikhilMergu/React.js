import React, { useState } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      {isLogin ? <LoginForm /> : <SignupForm />}
      
      <p style={{ marginTop: "10px" }}>
        {isLogin ? (
          <>
            Don’t have an account?{" "}
            <button onClick={() => setIsLogin(false)}>Sign up</button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button onClick={() => setIsLogin(true)}>Login</button>
          </>
        )}
      </p>
    </div>
  );
}

export default Auth;