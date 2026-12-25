import React from 'react'
import Header from '../Others/Header'
import TaskListNumbers from '../Others/TaskListNumbers'
import TaskList from '../TaskLists/TaskList'


const EmployeeDashboard = () => {
  return (
    <div className='p-5'>
      <Header />
      <TaskListNumbers />
      <TaskList/>
    </div>
  )
}

export default EmployeeDashboard