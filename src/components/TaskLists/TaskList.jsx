import React from 'react'

const TaskList = () => {
  return (
    <>
        
        <div id='taskList' className='bg-red-300 flex gap-5 items-center justify-start flex-nowrap p-5 mt-7 h-[50%] rounded-2xl '>
            <div className='h-full w-[300px] p-5 bg-red-400'>
                <div className='flex justify-between items-center'>
                <h2 className='bg-red-600 px-3 py-1 rounded'>Hell</h2>
            <h3>20 feb 2026</h3>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>Make a web</h2>
            <p className='text-sm text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, molestiae praesentium omnis id quasi magnam, tenetur deleniti, nulla neque blanditiis similique reiciendis soluta at porro eaque numquam dolores velit atque.</p>
            </div>
           
            
        </div>
    </>
  )
}

export default TaskList