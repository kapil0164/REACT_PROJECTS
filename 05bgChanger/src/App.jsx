import { useState } from "react";

function App() {
  const [color, setColor] = useState("black");

  return (
    <div className="w-full h-screen" style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap justify-center top-20 px-2 inset-x-0 ">
        <div className="flex flex-wrap justify-center px-3 py-2 rounded-xl gap-8 bg-white">
          <button
            onClick={() => setColor("red")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "Red" }}>
            Red
          </button>
          <button
            onClick={() => setColor("Green")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "Green" }}>
            Green
          </button>
          <button
            onClick={() => setColor("Blue")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "Blue" }}>
            Blue
          </button>
          <button
            onClick={() => setColor("Orange")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "Orange" }}>
            Orange
          </button>
          <button
            onClick={() => setColor("Olive")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "Olive" }}>
            Olive
          </button>
          <button
            onClick={() => setColor("Black")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "Black" }}>
            Black
          </button>
          <button
            onClick={() => setColor("Pink")}
            className="px-5 py-2 rounded-3xl shadow-xl text-white"
            style={{ backgroundColor: "Pink" }}>
            Pink
          </button>
          <button
            onClick={() => setColor("grey")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "grey" }}>
            Grey
          </button>
          <button
            onClick={() => setColor("navy")}
            className="px-5 py-2 rounded-3xl shadow-lg text-white"
            style={{ backgroundColor: "navy" }}>
            Navy
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
