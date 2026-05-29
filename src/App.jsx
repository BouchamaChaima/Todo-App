import { useState } from 'react'
import { useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import FilterButtons from './components/FilterButtons';
import TaskList from './components/TaskList';

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if(task.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((item) => item.id !== id);
    setTasks(filteredTasks);
  }

  const toggleTask = (id) => {
    const updatedTasks = tasks.map((item) => {
      if(item.id === id) {
        return {
          ...item,
          completed: !item.completed
        };
      }
      return item;
    });
    setTasks(updatedTasks);
  }

  const clearAllTasks = () => {
    setTasks([]);
  };

  const filteredTasks = tasks.filter((item) => {
    if(filter === "completed") {
      return item.completed;
    }
    if(filter === "active") {
      return !item.completed;
    }
    return true;
  })

  return (
    <div className='min-h-screen bg-slate-900 flex items-center justify-center px-4'>
      <div className='w-full max-w-2xl m-28 rounded-3xl border-white/10 bg-white/10 backdrop-blur-xl p-4 sm:p-6'>

        <Header 
          totalTasks={tasks.length}
        />
        <TaskForm
          task={task}
          setTask={setTask}
          addTask={addTask}
        />
        <FilterButtons
          filter={filter}
          setFilter={setFilter}
        />

        {tasks.length > 0 && (
          <div className='flex justify-end'>
            <button
              onClick={clearAllTasks}
              className='cursor-pointer bg-red-500 hover:bg-red-400 transition-all duration-300 px-4 py-2 rounded-xl text-white'
            >
              Clear All
            </button>
          </div>
        )}

        <TaskList
          filteredTasks={filteredTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  )
}

export default App
