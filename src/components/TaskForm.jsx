import React from 'react'

function TaskForm({task, setTask, addTask}) {
  return (
    <div className='flex flex-col sm:flex-row gap-3'>
          <input
            name='task'
            type="text"
            placeholder='Add new task...'
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if(e.key === "Enter") {
                addTask();
              }
            }}
            className='flex-1 rounded-xl bg-slate-800 text-white px-4 py-3 outline-none border border-transparent focus:border-cyan-400'
          />
          <button
            className='bg-cyan-500 rounded-xl py-2 px-6 hover:bg-cyan-400 cursor-pointer font-semibold text-black transition-all duration-300'
            onClick={addTask}
          >
            Add
          </button>
        </div>
  )
}

export default TaskForm