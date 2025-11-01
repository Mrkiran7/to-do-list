import React, { useState } from "react"

function ToDoList() {

    const [tasks, setTasks] = useState(["Play Cards", "Eat mid day meal", "Sleep "]);
    const [newTask, setNewTask] = useState("");

    function handdleInputChange(event) {
        setNewTask(event.target.value);
    }
    function addTask() {
        if(newTask.trim() !==""){
              setTasks(t =>[...t,newTask]);
             setNewTask(" ");
        }
    }

    function deleteTask(index) {
      const updatedTask = tasks.filter((_, i) => i !== index);
      setTasks(updatedTask);
    }

    function movetaskUp(index) {
        if(index >0 ){
            const updatedTask = [...tasks];
            [updatedTask[index],updatedTask[index-1]]=
            [updatedTask[index-1],updatedTask[index]];
            setTasks(updatedTask);
        }

    }
    function movetaskDown(index) {
         if(index <tasks.length -1){
            const updatedTask = [...tasks];
            [updatedTask[index],updatedTask[index+1]]=
            [updatedTask[index+1],updatedTask[index]];
            setTasks(updatedTask);
        }

    }

    return (
        <div className="to-do-list">
            <h1>To-Do-List</h1>

            <div>
                <input
                    type="text"
                    placeholder="Enter a task ...."
                    value={newTask}
                    onChange={handdleInputChange} />
                <button
                    className="add-button"
                    onClick={addTask}>Add
                </button>
            </div>
            <ol>
                {tasks.map((task, index) =>
                    <li key={index}>
                        <span className="text">{task}</span>

                        <button className="delete-button"
                            onClick={() =>
                                deleteTask(index)}>
                            delete
                        </button>
                         <button className="move-button"
                            onClick={() =>
                                movetaskUp(index)}>
                            ☝️
                        </button>

                        <button className="move-button"
                            onClick={() =>
                                movetaskDown(index)}>
                            👇
                        </button>
                    </li>)}
            </ol>

        </div>);
}
export default ToDoList