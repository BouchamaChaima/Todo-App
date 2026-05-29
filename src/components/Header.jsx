import React from 'react'

function Header({totalTasks}) {
  return (
    <>
        <h1 className='text-3xl sm:text-4xl text-white font-bold text-center mb-8'>
          Todo App
        </h1>

        <p className='text-center text-gray-400 mb-8'>
          Total tasks: {totalTasks}
        </p>
    </>
  )
}

export default Header