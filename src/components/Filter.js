import React from "react";

function Filter({setFilter}) {

  return (
    <div>

      <h3>Filter Tasks</h3>

      <select onChange={(e)=>setFilter(e.target.value)}>
        <option value="All">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

    </div>
  );
}

export default Filter;