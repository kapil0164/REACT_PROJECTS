import "./App.css";
import { useState } from "react";

function App() {
  let [count, setCount] = useState(1);

  // let count = 1;
  
  const counter = () => {
    if (count < 10) {
      console.log(count);
      // count = count + 1; ( OR )
      setCount(count + 1);
    } else alert("You have reached a max. value");
  };

  const removeCounter = () => {
    if (count > 0) {
      console.log(count);
      setCount(count - 1);
    } else alert("You have reached a min. value");
  };
  return (
    <>
      <h1>Hello my name is Kapil</h1>
      <h2>Skills : {count}</h2>
      <button onClick={counter}>Add</button>
      <button onClick={removeCounter}>Remove</button>
      <h3>And i'm currently pursuing BCA from a tier - 3 college</h3>
    </>
  );
}

export default App;
