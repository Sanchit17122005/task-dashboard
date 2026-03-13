import React from "react";

function TaskItem({task}) {

  return (
    <div style={{border:"1px solid gray", margin:"10px", padding:"10px"}}>

      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>
      <p>Assigned User: {task.user}</p>

    </div>
  );
}

export default TaskItem;