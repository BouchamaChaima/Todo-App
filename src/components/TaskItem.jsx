import React from 'react';
import { Trash2 } from 'lucide-react';

function TaskItem({item, toggleTask, deleteTask}) {
  return (
    <div className='bg-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between hover:scale-[1.02] transition-all duration-300'>
        <p
            onClick={() => toggleTask(item.id)}
            className={`cursor-pointer wrap-break-word text-white text-lg ${item.completed ? "text-gray-400 line-through" : ""}`}
        >
            {item.text}
        </p>
        <button
            onClick={() => deleteTask(item.id)}
            className='cursor-pointer bg-red-500 hover:bg-red-400 transition-all duration-300 px-4 py-2 rounded-xl text-white flex items-center justify-center'
        >
            <Trash2 size={18} />
        </button>
    </div>
  )
}

export default TaskItem