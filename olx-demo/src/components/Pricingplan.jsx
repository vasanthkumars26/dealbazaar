import React from 'react'
import { FaGlobe } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const Pricingplan = () => {
    const navigate = useNavigate()

    const bronze = [
        {
            heading:"BRONZE",
            desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
            amt:999,
        },
    ]
    const silver = [
        {
            heading:"SILVER",
            desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
            amt:1999,
        },
    ]
    const gold = [
        {
            heading:"GOLD",
            desc:"Lorem ipsum dolor sit, amet consectetur adipisicing elit.",
            amt:2999,
        },
    ]

  return (
    <div>
        <div className='mt-4 flex justify-end gap-5'>
      <h1 onClick={()=>navigate("/shop")} className='hover:scale-105 hover:bg-slate-200 flex items-center gap-2 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl py-2 px-4 font-semibold w-fit' ><FaGlobe/>EXPLORE SHOP</h1>
      <h1 onClick={()=>navigate("/about")} className='hover:scale-105 hover:bg-slate-200 flex items-center gap-2 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl py-2 px-4 font-semibold w-fit' ><FaGlobe/>ABOUT US</h1>
    </div>
        <h1 className='text-3xl font-bold mb-6' >Here are the Pricing Plans You Need !</h1>
        <p className='text-xl font-semibold p-3 mb-4'>Choose your plan right now :)</p>
    <div className='flex gap-6'>
        <div>
            {bronze.map((data,index)=>(
            <div key={index} className='bg-gradient-to-b from-amber-800 to-amber-500 rounded-md shadow-xl w-fit  py-14 hover:scale-105 transition-transform' >
            <div className='mb-10 bg-gradient-to-r from-orange-300 to-white border-b-2'><h1 className='text-2xl font-extrabold' >{data.heading}</h1></div>
            <div className='px-3 text-center'>
                <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            </div>
            <p className='text-lg font-extrabold mt-4 text-black' >Rs. <span className='text-gray-700 line-through'>1999</span> {data.amt}</p>
            <button className='mt-5 bg-gradient-to-r from-amber-800 to-amber-950 text-white rounded-full shadow-md w-[50%] p-3 font-semibold text-md hover:bg-gradient-to-r hover:from-white hover:to-amber-700 hover:text-black'>Purchase</button>
        </div>
        ))}
        </div>
        
        <div>
            {silver.map((data,index)=>(
            <div key={index} className='bg-gradient-to-b from-zinc-400 to-neutral-200 rounded-md shadow-xl w-fit py-14 hover:scale-105 transition-transform' >
            <div className='mb-10 bg-gradient-to-r from-neutral-300 to-white border-b-2'><h1 className='text-2xl font-extrabold' >{data.heading}</h1></div>
            <div className='px-3 text-center'>
                <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            </div>
            <p className='text-lg font-extrabold mt-4 text-black' >Rs. <span className='text-gray-700 line-through'>2999</span> {data.amt}</p>
            <button className='mt-5 bg-gradient-to-r from-slate-800 to-slate-500 text-white rounded-full shadow-md w-[50%] p-3 font-semibold text-md hover:bg-gradient-to-r hover:from-slate-500 hover:to-white hover:text-black'>Purchase</button>
        </div>
        ))}
        </div>
        
        <div>
            {gold.map((data,index)=>(
            <div key={index} className='bg-gradient-to-b from-yellow-600 to-yellow-300 rounded-md shadow-xl w-fit py-14 hover:scale-105 transition-transform' >
            <div className='mb-10 bg-gradient-to-r from-yellow-200 to-white border-b-2'><h1 className='text-2xl font-extrabold' >{data.heading}</h1></div>
            <div className='px-3 text-center'>
                <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            <p className='mb-2'><span className='mr-2'>◉</span>{data.desc}</p>
            </div>
            <p className='text-lg font-extrabold mt-4 text-black' >Rs. <span className='text-gray-700 line-through'>3999</span> {data.amt}</p>
            <button className='mt-5 bg-gradient-to-r from-yellow-700 text-white to-yellow-950 rounded-full shadow-md w-[50%] p-3 font-semibold text-md hover:bg-gradient-to-r hover:from-white hover:to-yellow-700 hover:text-black'>Purchase</button>
        </div>
        ))}
        </div>
       
        
    </div>
     </div>
  )
}

export default Pricingplan