import React from 'react'
import TaskItem from './TaskItem'
import EmptyState from './EmptyState'

function TaskList({filteredTasks, toggleTask, deleteTask}) {
  return (
    <div className='space-y-4 my-6'>
        {filteredTasks.length > 0 ? (
            filteredTasks.map((item) => (
                <TaskItem key={item.id} item={item} toggleTask={toggleTask} deleteTask={deleteTask} />
            ))
        ) : (
            <EmptyState />
        )}
    </div>
  )
}

export default TaskList