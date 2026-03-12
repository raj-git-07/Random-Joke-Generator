import React, { useState } from "react";

function Joke() {

  const jokes = [
    "Why did the computer go to the doctor? Because it caught a virus!",
    "Why do programmers prefer dark mode? Because light attracts bugs.",
    "Why was the JavaScript developer sad? Because he didn't Node how to Express himself.",
    "Why did the developer go broke? Because he used up all his cache.",
    "Why do Java developers wear glasses? Because they can't C#."
  ];

  const [joke, setJoke] = useState("Click the button to generate a joke");

  const generateJoke = () => {
    const random = jokes[Math.floor(Math.random() * jokes.length)];
    setJoke(random);
  };

  const resetJoke = () => {
    setJoke("Click the button to generate a joke");
  };

  return (
    <div>

      <p style={{ fontSize: "18px", margin: "20px" }}>{joke}</p>

      <button onClick={generateJoke}>Generate Joke</button>
      <button onClick={resetJoke} style={{ marginLeft: "8px" }}>Reset</button>

    </div>
  );
}

export default Joke;
