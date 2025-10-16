import Exercice1 from "./ex1";
import Exercice2 from "./ex2";
import Exercice3 from "./ex3";
import Exercice4 from "./ex4";

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>TP React</h1>

      <hr />
      <section>
        <h2>Exercice 1 : Affichage simple</h2>
        <Exercice1 />
      </section>

      <hr />
      <section>
        <h2>Exercice 2 : Compteur avec useState</h2>
        <Exercice2 />
      </section>

      <hr />
      <section>
        <h2>Exercice 3 : Gérer les événements</h2>
        <Exercice3 />
      </section>

      <hr />
      <section>
        <h2>Exercice 4 : Liste dynamique</h2>
        <Exercice4 />
      </section>
    </div>
  );
}
 export default App;


import React, { useState } from 'react';
import './App.css';

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  const addTask = () => {
    if (task.trim() !== "") {
      setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
      setTask(""); 
    }
  };
  const toggleCompletion = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTask = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>Todo List</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Ajouter une tâche"
      />
      <button onClick={addTask}>Ajouter</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} className={todo.completed ? 'completed' : ''}>
            <span onClick={() => toggleCompletion(todo.id)}>{todo.text}</span>
            <button onClick={() => deleteTask(todo.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/*function App() {
  return (
    <div className="App">
      <TodoApp />
    </div>
  );
}

export default App;*/


