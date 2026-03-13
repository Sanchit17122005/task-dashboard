import React from "react";
import TaskItem from "./TaskItem";

function TaskList({tasks}) {

  return (
    <div>

      <h2>All Tasks</h2>

      {tasks.map(task => (
        <TaskItem key={task.id} task={task}/>
      ))}

    </div>
  );
}

export default TaskList;