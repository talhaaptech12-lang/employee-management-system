import React from 'react'

const Header = () => {
  return (
    <div className='flex items-end justify-between p-10' >
        <h1 className='text-2xl font-medium'>hell <br /> fedo</h1>
        <button className=' bg-red-600 text-lg font-medium rounded p-2 text-white'>Log Out</button>

    </div>
  )
}

export default Header