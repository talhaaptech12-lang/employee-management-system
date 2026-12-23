import React, { useState } from 'react'

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const submitHandler=(e)=>{
      e.preventDefault()
      console.log("email", email)
      console.log("password", password)
      setEmail("")
      setPassword("")
  }


  return (
    <>
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 p-20'>
<form onSubmit={submitHandler} action="">

  <input onChange={(e)=>{
setEmail(e.target.value)
  }} value={email} autoComplete='email' type="email" className='text-black outline-none bg-transparent border-2 border-emerald-600 text-xl py-3 px-5 rounded-full' placeholder='Enter your Email' />
  <input onChange={(e)=>{
setPassword(e.target.value)
  }} value={password} autoComplete="current-password" type="password"  className='text-black outline-none bg-transparent border-2 mt-1 flex border-emerald-600 text-xl py-3 px-5 rounded-full' placeholder='Enter your Password'/>
  <button className='text-white outline-none mt-1 flex bg-emerald-600 text-xl py-3 px-5 rounded-full'>Log In </button>
</form>

      </div>
    </div>
    
    
    
    
    </>
  )
}

export default Login