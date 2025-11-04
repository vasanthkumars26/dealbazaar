import React from 'react'
import { useNavigate } from 'react-router-dom'

const Sample = () => {

const navigate = useNavigate()

  return (
    <div className='mt-28'>
        <h1 className='text-3xl font-bold mt-5 m-auto'>Visit our Shop here <span className='inline-block animate-bounce'>👇🏼</span></h1>
        <button onClick={()=>navigate("/shop")} className='bg-slate-300 rounded-xl shadow-md hover:scale-105 hover:bg-black transition-transform mt-5 hover:text-white p-2 ' >Go to Shop</button>
    </div>
  )
}

export default Sample