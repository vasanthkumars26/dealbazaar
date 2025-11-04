import React, { useState } from 'react'
import { FaDoorOpen } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom'

const Chatnow = () => {
  const location = useLocation();
  const product = location.state?.product;
  const navigate = useNavigate()

const [text,settext] = useState("")
const [textarea,settextarea] = useState([])
const [err,setErr] = useState("")

const currenttime = new Date()
const formattedtime = currenttime.toLocaleDateString([],{
  hour:'2-digit',
  minute:'2-digit',
});

  const handlesubmit = (e)=>{
    e.preventDefault()

    if(text.trim() === "") {setErr("Message Can't Send Empty...");
      return;
    }
    settextarea([...textarea,{text,time:formattedtime}])
    settext("")
    setErr("")
  }

  const handlebuy = (item)=>{
    navigate("/buy",{state:{product:item}})
  }
  
  if(!product){
       return (
    <div>
      <h1 className='text-2xl font-bold p-2 mt-36 mb-8'>"Select the Products to Chat with the Seller..."</h1>
      <p onClick={()=>navigate("/shop")} className='underline text-blue-400 hover:cursor-pointer hover:text-blue-600  text-md' >To Check the Products Click here...</p>
    </div>
  )
  }

  return(
    <div >
      <div className='flex justify-between items-center'>
              <button onClick={()=>navigate("/shop")} className='flex items-center text-lg bg-slate-200 rounded-xl shadow-md gap-2 p-2 py-1 mb-5' >Back to Shop<FaDoorOpen/></button>
           <div className='flex gap-5 items-center mb-3'>
        <h1 onClick={()=>navigate("/pricingplan")} className='hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl p-2 font-semibold w-fit' >PRICING PLANS</h1>
      <h1 onClick={()=>navigate("/about")} className=' hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl p-2 font-semibold w-fit' >ABOUT US</h1>
        </div>
          </div>
      <div className='shadow-xl  rounded-xl bg-gradient-to-br from-slate-200 to-white p-5'>
      <div>
        <h1 className='text-2xl font-bold mb-5'>You Choosed </h1>
        <div className='bg-gradient-to-t from-slate-600 to-black p-3 rounded-lg shadow-md w-fit mx-auto'>
        <img className='h-80 w-full mx-auto ' src={product.img || product.imgg} alt={product.title} />
         <div className='text-start mt-1 font-semibold text-slate-300'> <h1>{product.title}</h1> 
          <h2>Rs.{product.amt}</h2>
         <div className='text-center' ><button onClick={()=>handlebuy(product)}  className='hover:bg-black hover:text-white hover:scale-105 transition-transform text-sm mt-2 bg-slate-500 text-slate-300 px-3 py-1 rounded-full shadow-xl' >{product.bt2}</button>
         </div></div>  
        </div>
      </div>
        <h1 className='text-2xl font-semibold mb-5 mt-5' >What are your Queries?</h1>
       <textarea value={text} onChange={(e)=>settext(e.target.value)} className='w-[40%] p-6 border border-slate-400 rounded-xl shadow-xl py-8 outline-none mb-6' name="" id="" placeholder='Chat with the seller..' ></textarea>
      <div>
        <input onClick={handlesubmit} type="submit" className='bg-slate-300 px-3 py-1 rounded-xl shadow-md hover:scale-105 transition-transform hover-bg-slate-400 hover:cursor-pointer' />
      </div>

    <div className='flex flex-col  p-10'>
      {textarea.map((txt,index)=>(
        <div key={index} className={`flex flex-col  ${ index === 0 || index%2===0 ? "items-end" : "items-start"} mt-2 `} >
          <h1 key={index} className={`mt-5 text-md ${index === 0 || index % 2 === 0 ? "bg-slate-200" : "bg-blue-200"}  rounded-full p-3 px-4 w-fit`}>{txt.text} <span className='text-xs text-gray-600 text-right font-light  mt-1 block' >{txt.time}</span> </h1>
        </div>
        
      ))}
      { err && <p className='text-red-500 font-semibold text-sm animate-pulse'>{err}</p>}
    </div></div>

    </div>
  )

}

export default Chatnow