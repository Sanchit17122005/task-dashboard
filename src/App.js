import React, { useState } from "react";
import tasksData from "./data/tasks.json";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";
import AddTask from "./components/AddTask";

function App() {

  const [tasks, setTasks] = useState(tasksData);
  const [filter, setFilter] = useState("All");

  const addTask = (task) => {

    const userExists = tasks.find(t => t.user === task.user);

    if(userExists){
      alert("User already assigned to another task!");
      return;
    }

    setTasks([...tasks, task]);
  };

  const filteredTasks =
    filter === "All"
      ? tasks
      : tasks.filter(task => task.status === filter);

  return (
    <div style={{padding:"20px"}}>

      <h1>Task Management Dashboard</h1>

      <Filter setFilter={setFilter} />

      <AddTask addTask={addTask} />

      <TaskList tasks={filteredTasks} />

    </div>
  );
}

export default App;