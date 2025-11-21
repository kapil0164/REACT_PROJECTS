import { useState } from "react";
import "./App.css";

function WelcomeMessage() {
  const [message, setMessage] = useState("Hello Guest!");

  const handleClick = () => {
    setMessage('Welcome back, @Kapil');
  };

  return (
    <>
      <h2>{message}</h2>
      <button onClick={handleClick}>Change Message</button>
    </>
  );
}

export default WelcomeMessage;