import React, { useState } from "react"

function Todo(){
    const [newtask, setNewtask] = useState("")
    const [task, setTask] = useState([])

    function handleInputChange(event){
        setNewtask(event.target.value)
    }

    function addTask(){
        if(newtask.trim() !== ""){
            setTask( t => [...t, newtask])
            setNewtask("")
        }
    }

    function deleteTask(index){
        const del = task.filter((_,i) => i !==index)
        setTask(del)
    }

    return(
        <div className="to-do-list">
            <h1>To-Do-List</h1>

            <div className="input-area">
                <input 
                type="text" 
                placeholder="Enter a task..." 
                value={newtask} 
                onChange={handleInputChange}/>

                <button className="add-btn" onClick={addTask}>Add Task</button>
            </div>

            <ol>
                {task.map((tsk,index) => 
                    <li key={index}>
                        <span className="text">{tsk}</span>
                        <button className="delete-btn" onClick={ () => deleteTask(index)}>Delete</button>
                    </li>
                )}
            </ol>
        </div>
    )
}

export default Todo