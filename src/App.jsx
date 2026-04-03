import React from "react";
import LoginForm from "./components/login/loginform";
import IssuerPage from "./components/home/home";

function App() {
  const handleLogin = (data) => {
    console.log("Form submitted:", data);
  };

  return (
    <>
      {/* <LoginForm onSubmit={handleLogin} /> */}

      <IssuerPage />
    </>

  );
}

export default App;
