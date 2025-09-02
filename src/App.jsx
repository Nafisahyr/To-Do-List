import { useEffect, useRef, useState } from 'react'
import './App.css'
import Form from './components/Form'
import ToDoList from './components/ToDoList'

function App() {
  const newTask = useRef('');
  const STORAGE = 'TODOLIST_APP';
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem(STORAGE)) || []
  })

  const [taskCompleted, setTaskCompleted] = useState(0)

  useEffect(()=>{
    localStorage.setItem(STORAGE, JSON.stringify(tasks));
    const completed = tasks.filter((item) => item.completed == true).length
    setTaskCompleted(completed)
  },[tasks])

  function setId() {
  if (tasks.length === 0) {
    return 1;
  } else {
    return Math.max(...tasks.map(task => task.id)) + 1;
  }
}

  function addTask(event) {
    event.preventDefault();
    if (newTask.current.value === '') {
      alert('Please enter your task');
      return false
    }
    const data = {
      id: setId(),
      task: newTask.current.value,
      completed: false
    }
    newTask.current.value = '';
    setTasks([...tasks, data]);
    
  }

  function setCompleted(id) {
    let taskItem = []
    tasks.map((item, index) => {
      if (item.id == id) {
        taskItem[index] = {...item, completed: !item.completed}
      } else {
        taskItem[index] = item
      }
    })
    setTasks(taskItem)
  }

  function move(currentIndex, updateIndex) {
    const currentData = tasks[currentIndex]
    const updateData = tasks[updateIndex]

    tasks[currentIndex] = {...currentData, id: updateData.id }
    tasks[updateIndex] = {...updateData, id: currentData.id }

    const newData = [...tasks]
    setTasks(newData)
    console.log(tasks)
  }

  function deleteTask(id) {
    if(window.confirm('Are you sure want to delete this task?')){
      setTasks(tasks.filter((item) => item.id != id))
    }

  }
  return (
    <>
      <Form setId={setId} addTask={addTask} newTask={newTask} taskCompleted={taskCompleted} tasks={tasks}/>
      <ToDoList tasks={tasks} setCompleted={setCompleted} move={move} deleteTask={deleteTask} />
    </>
  )
}

export default App
