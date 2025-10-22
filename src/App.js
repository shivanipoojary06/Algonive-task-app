import React, { useState, useEffect } from "react";
import "./App.css";
import HomeImage from "./HomeImage.jpg"; // Put your image in src/

function App() {
  const [page, setPage] = useState("home");

  // Auth state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Dashboard state
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(saved);
  }, []);

  const saveTasks = (updated) => {
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // ---------- Auth Handlers ----------
  const handleSignup = () => {
    if (!name || !email || !password) return alert("All fields required");
    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Signup successful! Login now.");
    setPage("login");
  };

  const handleLogin = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === email && user.password === password) {
      setPage("dashboard");
    } else {
      alert("Invalid login!");
    }
  };

  const logout = () => {
    setPage("login");
  };

  // ---------- Task Handlers ----------
  const addTask = () => {
    if (!title || !description || !dueDate) return alert("All fields required");
    const updated = [...tasks, { title, description, dueDate, completed: false }];
    saveTasks(updated);
    setTitle(""); setDescription(""); setDueDate("");
  };

  const editTask = (index) => {
    setEditIndex(index);
    setTitle(tasks[index].title);
    setDescription(tasks[index].description);
    setDueDate(tasks[index].dueDate);
  };

  const updateTask = () => {
    const updated = [...tasks];
    updated[editIndex] = { title, description, dueDate, completed: updated[editIndex].completed };
    saveTasks(updated);
    setEditIndex(null);
    setTitle(""); setDescription(""); setDueDate("");
  };

  const deleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    saveTasks(updated);
  };

  const toggleComplete = (index) => {
    const updated = [...tasks];
    updated[index].completed = !updated[index].completed;
    saveTasks(updated);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  // ---------- Render Pages ----------
  if (page === "home") {
    return (
      <div className="container home-container">
        <h1>Welcome to Task Manager ✅</h1>
        <img src={HomeImage} alt="Task Manager" className="home-img" />
        <button onClick={() => setPage("signup")}>Get Started</button>
      </div>
    );
  }

  if (page === "signup") {
    return (
      <div className="container auth-container">
        <h2>Create Account</h2>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleSignup}>Sign Up</button>
        <div className="switch-page">
          <span>Already have an account?</span>
          <button onClick={() => setPage("login")}>Sign In</button>
        </div>
      </div>
    );
  }

  if (page === "login") {
    return (
      <div className="container auth-container">
        <h2>Login</h2>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleLogin}>Sign In</button>
        <div className="switch-page">
          <span>Don't have an account?</span>
          <button onClick={() => setPage("signup")}>Sign Up</button>
        </div>
      </div>
    );
  }

  if (page === "dashboard") {
    return (
      <div className="container dashboard-container">
        <div className="logout-container">
          <button className="logout" onClick={logout}>Logout</button>
        </div>

        <h2>Dashboard</h2>

        {tasks.some(task => !task.completed) && (
          <p className="pending-warning">
            ⚠ You have {tasks.filter(task => !task.completed).length} pending task(s)!
          </p>
        )}

        <div className="task-form">
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          {editIndex === null ? (
            <button onClick={addTask}>Add Task</button>
          ) : (
            <button onClick={updateTask}>Update Task</button>
          )}
        </div>

        <div className="filters">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("completed")}>Completed</button>
          <button onClick={() => setFilter("pending")}>Pending</button>
        </div>

        <ul>
          {filteredTasks.map((task, i) => (
            <li key={i} className={task.completed ? "done" : ""}>
              <div>
                <strong>{task.title}</strong> - {task.description} (Due: {task.dueDate})
              </div>
              <div>
                <button onClick={() => toggleComplete(i)}>
                  {task.completed ? "Incomplete" : "Complete"}
                </button>
                <button onClick={() => editTask(i)}>Edit</button>
                <button onClick={() => deleteTask(i)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default App;