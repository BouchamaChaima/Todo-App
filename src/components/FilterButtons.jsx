import React from 'react'

function FilterButtons({filter, setFilter}) {
  return (
    <div className='flex justify-center flex-wrap gap-3 m-8'>
          <button
            onClick={() => setFilter("all")}
            className={`cursor-pointer px-4 py-2 rounded-xl transition-all duration-300 ${
              filter === "all" ?
              "bg-cyan-500 text-black":
              "bg-slate-800 text-white"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`cursor-pointer px-4 py-2 rounded-xl transition-all duration-300 ${
              filter === "active" ?
              "bg-cyan-500 text-black":
              "bg-slate-800 text-white"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`cursor-pointer px-4 py-2 rounded-xl transition-all duration-300 ${
              filter === "completed" ?
              "bg-cyan-500 text-black":
              "bg-slate-800 text-white"
            }`}
          >
            Completed
          </button>
        </div>
  )
}

export default FilterButtons