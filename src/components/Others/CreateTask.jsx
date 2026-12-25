import React from 'react'

const CreateTask = () => {
  return (
    <>
    
        <div>
            <div className='p-5 w-[50%] '>
                <form className='flex w-full items-start p-5 bg-red-100 justify-between '>
                    <div>
                        <div>
                        <h3>Task Title</h3>
                        <input className='bg-white p-1' type="text" placeholder='Enter your Task' />


                    </div>
                    <div>
                        <h3>Date</h3>
                        <input className='bg-white p-1' type="date" />
                    </div>
                                        <div>
                        <h3>Assign to</h3>
                        <input className='bg-white p-1' type="date" />
                    </div>
                                        <div>
                        <h3>Category</h3>
                        <input className='bg-white p-1' type="text" />
                    </div>

                    </div>
                   <div>
                     <div>
                        <h3>Description</h3>
                        <textarea cols={50} rows={5} className='bg-white'></textarea>
                    </div>
                    <button className='bg-red-400 p-2 rounded-xl font-bold w-[100%] text-white'>Create Task</button>
                    
                   </div>
                </form>
            </div>
        </div>
    
    </>
  )
}

export default CreateTask