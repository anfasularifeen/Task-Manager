import React from 'react'
import { useState } from 'react'  

export default function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const addTask = () => {
    if (input.trim() !== '') {
      setTasks([...tasks, {text:input,id:Date.now()}])
      setInput('')
    }
  }
  const deleteTask = (id) => {
    setTasks(tasks.filter(task=>task.id !== id))
  }

  const outerStyle = {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #4f8cff 0%, #a259ff 100%)',
    minWidth: '100vw'
  }
  const containerStyle = {
    maxWidth: '400px',
    width: '100%',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    background: '#f9f9f9',
    fontFamily: 'Arial, sans-serif',
    color: '#333'
  }
  const inputStyle = {
    padding: '8px',
    width: '70%',
    marginRight: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc'
  }
  const buttonStyle = {
    padding: '8px 16px',
    borderRadius: '4px',
    border: 'none',
    background: '#007bff',
    color: '#fff',
    cursor: 'pointer'
  }
  const deleteButtonStyle = {
    marginLeft: '12px',
    background: '#dc3545',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '4px 10px',
    cursor: 'pointer'
  }
  const listStyle = {
    listStyle: 'none',
    padding: 0,
    marginTop: '20px'
  }
  const listItemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '8px 0',
    borderBottom: '1px solid #eee'
  }

  return (
    <div style={outerStyle}>
      <div style={containerStyle}>
        <h2 style={{textAlign: 'center', color: '#333'}}>Task Manager</h2>
        <div style={{display: 'flex', marginBottom: '16px'}}>
          <input
            type="text"
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            style={inputStyle}
            placeholder="Enter a task"
          />
          <button onClick={addTask} style={buttonStyle}>Add</button>
        </div>

        <ul style={listStyle}>
          {tasks.map((task)=>(
            <li key={task.id} style={listItemStyle}>
              <span>{task.text}</span>
              <button onClick={()=>{deleteTask(task.id)}} style={deleteButtonStyle}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}