import { useState } from "react";
import "./App.css";

function TodoApp() {
  const [task , setTask] = useState("");
  const [todos , setTodos] = useState([]);
  const [editIndex , setEditIndex] = useState(null);

const addTask = () => {
  if (task === "") return alert("Please enter a task")
    if (editIndex !== null){
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = task;
      setTodos(updatedTodos)
      setEditIndex(null)
    }else{
      setTodos([...todos, task]);
    }
    setTask("")
}

const deleteTask = (index) => {
  setTodos(todos.filter((_, i) => i !== index));
}

const editTask = (index) => {
  setTask(todos[index]);
  setEditIndex(index);
}

  return (
   <div className="container">
    <h1>React Todo List</h1>
    <div className="input-box">
    <input type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Enter your Task"/>
    <button onClick={addTask}>{editIndex !== null ? "Updated Task" : "Add Task"}</button>
</div>
<ul className="todo-list">{todos.map((item , index) => (
<li key={index} className="todo-item">
  <span>{item}</span>
  <div className="actions">
<button className="edit" onClick={() => editTask(index)}>Edit</button>
<button className="delete" onClick={() => deleteTask(index)}>Delete</button>
  </div>
</li>
))}
</ul>

   </div>
     );
}
export default TodoApp;
