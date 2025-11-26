import { useEffect, useState } from "react";
import "./App.css";

function App(){

  const [task,setTask] = useState("");
  const [category, setCategory] = useState("Work");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : []
  });
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () =>{
    if(!task.trim()) return;

    const newTask = {
      id: Date.now(),
      name: task,
      category,
      completed: false,
    };
    setTasks([...tasks,newTask]);
    setTask("");
    setCategory("Work");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((t) => t.id === id ? {...t, completed: !t.completed} : t)
    );
  };


  const filteredTasks =tasks.filter((t)=>{
    const matchesSearch = t.name
    .toLowerCase()
    .includes(search.toLowerCase());

    const matchesCategory = 
      filterCategory === "All" || t.category === filterCategory;

      return matchesSearch && matchesCategory;
  });

  return(
    <div className="container">
      <h1>Task Manager</h1>

      <div className="task-input">
        <input
        type="text"
        placeholder="Enter your task.."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        />

        <select 
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
        </select>

        <button onClick={addTask}>Add task</button>
      </div>

      <div className="filters">
        <input 
           type="text"
           placeholder="Search tasks..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
        />

        <select 
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Work">Work</option>
          <option value="Study">Study</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      <div className="task-list">
  {filteredTasks.map((t) => {
    return (
      <div key={t.id} className={`task-card ${t.completed ? "done" : ""}`}>
        <div className="task-info">
          <span className="task-name">{t.name}</span>
          <span className={`badge ${t.category.toLowerCase()}`}>
            {t.category}
          </span>

          <div className="actions">
            <button onClick={() => toggleComplete(t.id)}>
              {t.completed ? "Undo" : "Done"}
            </button>

            <button className="delete-btn" onClick={() => deleteTask(t.id)}>
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  })}

  {filteredTasks.length === 0 && <p>No tasks found...</p>}
</div>
</div> 
  );
}
export default App;