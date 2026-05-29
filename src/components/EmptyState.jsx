import React from 'react'

function EmptyState() {
  return (
    <div className='text-center py-10'>
        <h2 className='text-2xl text-gray-300 mb-2'>No Tasks Found</h2>
        <p className='text-gray-500'>Add your first task</p>
    </div>
  )
}

export default EmptyState