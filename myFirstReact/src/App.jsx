//import { useState } from "react";
//import reactLogo from "./assets/react.svg";
//import viteLogo from "/vite.svg";
import { useEffect, useState } from "react";
import "./App.css";
import "./components/welcome";
import Welcome from "./components/welcome";
import Counter from "./components/Counter";

function App() {
  const [users, setUsers] = useState([]);
  console.log(users);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    const response = await fetch(
      "https://raw.githubusercontent.com/cederdorff/race/master/data/users.json"
    );
    const data = await response.json();
    setUsers(data);
  }

  return (
    <main className="app">
      <Counter />
      <h1>Min Første React</h1>
      <section className="grid">
        {users.map((user) => (
          <Welcome
            name={user.name}
            mail={user.mail}
            image={user.image}
            title={user.title}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
