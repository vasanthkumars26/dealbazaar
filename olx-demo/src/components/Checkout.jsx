import React from 'react'
import { useNavigate } from 'react-router-dom'

const Checkout = () => {

const navigate = useNavigate()

const handlesubmit = (e)=>{
    e.preventDefault()
    navigate("/ordersuccess")
}

  return (
    <div>
         <p className='text-2xl font-bold'>Keep Calm!You are already One Step Ahead 🎉</p>
         <div className='mt-10 font-medium shadow-xl px-24 bg-slate-50 p-10 w-fit mx-auto'>
        <h1 className='text-xl font-semibold'>Enter Your Details Here!</h1>
    <div className='text-start flex justify-center mt-10' >
        <form onSubmit={handlesubmit}>
            <label htmlFor="">Name <br />
                <input type="text" className='border w-96 p-2 py-1 rounded-md mt-1 outline-none shadow-sm'  required/>
            </label><br /><br />
            <label htmlFor="">Email 
                <br /><input type="text" className='border w-96 p-2 py-1 rounded-md mt-1 outline-none shadow-sm' required />
            </label><br /><br />
            <label htmlFor="">Address 
               <br /> <textarea className='border w-96 p-4  rounded-md mt-1 outline-none shadow-sm'  required/>
            </label><br /><br />
            <label htmlFor="">Mobile 
                <br /><input type="text" className='border w-96 p-2 py-1 rounded-md mt-1 outline-none shadow-sm' required />
            </label><br /><br />
            <div className='text-center'><input type='submit' value='Place Order' className='hover:bg-slate-300 hover:cursor-pointer hover:scale-105 transition-all text-lg font-semibold bg-gradient-to-t from-white to-slate-200 w-[50%] p-2 py-1 rounded-lg shadow-md'   /></div>
        </form>
    </div></div></div>
  )
}

export default Checkout