import React from "react";
import "./App.css";

function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>;
}

function ProfileCard({ name, profession, image, isActive }) {
  return (
    <div className="card">
      <img src={image} alt={name} width="120" />
      <h3>{name}</h3>
      <p>{profession}</p>
      <span className={isActive ? "active" : "inactive"}>
        {isActive ? "Active" : "Inactive"}
      </span>
    </div>
  );
}

function App() {
  const name = "Alex";
  const year = 2026;
  const age = 19;
  const fruits = ["Apple", "Banana", "Orange"];

  return (
    <div className="container">
      <h1>Welcome to JSX Lab</h1>
      <p>This lab demonstrates JSX features in React.</p>

      <h2>Hello, {name}!</h2>
      <p>Current year: {year}</p>
      <p>5 + 5 = {5 + 5}</p>
      <p>10 &gt; 5 = {10 > 5 ? "true" : "false"}</p>

      <p>{age >= 18 ? "Adult" : "Minor"}</p>
      {age >= 18 && <p>You are over 18.</p>}

      <h3>Fruits List:</h3>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>

      <Greeting name="Aikumis" />

      <ProfileCard
        name="Beksultan"
        profession="Frontend Developer"
        image="https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg"
        isActive={true}
      />
    </div>
  );
}

export default App;