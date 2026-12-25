import React from 'react'
import Header from '../Others/Header'
const AdminDashboard = () => {
  return (
    <div>

        <Header />


        <div>
            <div>
                <form >
                    <div>
                        <h3>Task Title</h3>
                        <input type="text" placeholder='Enter your Task' />


                    </div>
                    <div>
                        <h3>Date</h3>
                        <input type="date" />
                    </div>
                </form>
            </div>
        </div>
    </div>
  )
}

export default AdminDashboard