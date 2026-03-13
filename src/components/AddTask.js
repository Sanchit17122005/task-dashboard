import React, { useState } from "react";

function AddTask({addTask}) {

  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [status,setStatus] = useState("Pending");
  const [user,setUser] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    const newTask = {
      id: Date.now(),
      title,
      description,
      status,
      user
    };

    addTask(newTask);

    setTitle("");
    setDescription("");
    setUser("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <h3>Add Task</h3>

      <input
        placeholder="Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <input
        placeholder="User"
        value={user}
        onChange={(e)=>setUser(e.target.value)}
      />

      <select onChange={(e)=>setStatus(e.target.value)}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button type="submit">Add Task</button>

    </form>
  );
}

export default AddTask;