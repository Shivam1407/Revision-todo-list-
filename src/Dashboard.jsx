import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, clearTasks, removeTask } from './store';
import TaskItem from './TaskItem';
export default function Dashboard() {
  const [task, setTask] = useState("");
  
  // Postman banaya jo store tak data le jayega
  const dispatch = useDispatch();
  
  // Store me se tasks ki list padh li
  const taskList = useSelector((state) => state.tasks.list);
  // TERA NAYA CODE: Jab bhi taskList change hogi, ye usko LocalStorage me save kar dega
  useEffect(() =>{
    localStorage.setItem("myTasks", JSON.stringify(taskList));
  },[taskList])
  const handleAdd = () => {
    if (task.trim() !== "") {
      dispatch(addTask(task)); // Store ko bola: "Bhai, ye naya task add kar de"
      setTask(""); // Task add hone ke baad input box ko wapas khali kar diya
    }
  };

  return (
    <section className="dashboard-card">
      <h1>Smart Task Dashboard</h1>
      <div className="task-input-row">
        <input
          type="text"
          placeholder="Naya task likho..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key=="Enter" && handleAdd()}   // yha mai decide kar rha hu isiliye handleadd() aise likha hai
        />
        <button onClick={handleAdd}>Add Task</button>   {/*yha mai react call karega button dabte hi toh reference dia just. */}
        <button className="clear-btn" onClick={() => {return dispatch(clearTasks())}}>Clear All</button>
      </div>
      <h2 className="task-title">Your Tasks : {task}</h2>
      <ul className="task-list">
        {taskList.map((t) =>(
          // return <li key={t.id}>{t.text} <button onClick={() => {return dispatch(removeTask(t.id))}}>Delete</button></li>;
          <TaskItem
            key={t.id}
            taskText={t.text}
            onDeleteClick={() => dispatch(removeTask(t.id))}
            onEditClick={()=>{
              setTask(t.text);
              dispatch(removeTask(t.id));
            }}
          />
        ))}
      </ul>
    </section>
  );
}