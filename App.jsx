import React, { useState } from "react";
import image from "./assets/image.png";
import boy from "./assets/boy.jpg";
import butterfly from "./assets/butterfly.jpg";

function App() {
  const [counter, setCounter] = useState(12);

  const addValue = () => {
    if (counter < 30) setCounter(counter + 1);
  };

  const removeValue = () => {
    if (counter > 0) setCounter(counter - 1);
  };

  return (
    <div
     className="relative w-screen h-screen flex items-center justify-center text-white bg-cover bg-center"
    style={{
      backgroundImage: `url(${butterfly})`,
     
      }}
    >
      <div className="absolute left-5 top-1/2 -translate-y-1/2">
        <img
          src={image}
          alt="left"
          className="w-48 rotate-[-12deg] border-2 border-white rounded-lg shadow-lg hover:scale-110 hover:rotate-0 transition duration-300"
        />
      </div>

      <div className="absolute right-5 top-1/2 -translate-y-1/2">
        <img
          src={boy}
          alt="right"
          className="w-48 rounded-xl border-2 border-white shadow-lg hover:scale-110 hover:rotate-6 transition duration-500"
        />
      </div>

      <div className="text-center bg-black/40 p-6 rounded-xl backdrop-blur-md">
        <h1 className="text-4xl font-bold mb-6">
          Counter value: {counter}
        </h1>

        <div className="flex gap-4 justify-center">
          <button
            onClick={addValue}
            className="border border-white px-5 py-2 rounded-lg hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all duration-300"
          >
            Add Value
          </button>

          <button
            onClick={removeValue}
            className="border border-white px-5 py-2 rounded-lg hover:bg-white hover:text-black hover:scale-110 active:scale-95 transition-all duration-300"
          >
            Remove Value
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

