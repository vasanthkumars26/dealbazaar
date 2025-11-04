import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { FaDoorOpen} from 'react-icons/fa'

const Buynow = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const product = location.state?.product;

    const chatnow = (item)=>{
        navigate("/chat",{state:{product:item}})
    }

    if(!product){
        return(
            <div>
            <h1 className='text-2xl font-bold p-3 ' >"No Products Selected."</h1>
            <button className='bg-slate-300 p-2 py-1 rounded-xl hover:scale-105 transition-transform' onClick={()=>navigate("/shop")} >Go Back</button></div>
        )
    }

  return (
      <div className='' >
        <div className='flex justify-between items-center'>
        <button onClick={()=>navigate("/shop")} className='flex items-center text-lg bg-slate-200 rounded-xl shadow-md gap-2 p-2 py-1 mb-5' >Back to Shop<FaDoorOpen/></button>
      <div className='flex gap-5 items-center mb-3'>
        <h1 onClick={()=>navigate("/pricingplan")} className='hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl p-2 font-semibold w-fit' >PRICING PLANS</h1>
      <h1 onClick={()=>navigate("/about")} className=' hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl p-2 font-semibold w-fit' >ABOUT US</h1>
        </div>
    </div>
      <div className='bg-slate-100 shadow-md rounded-xl p-5 flex items-center gap-32'>

    <div className='text-start flex-shrink-0 bg-slate-200 p-3 rounded-lg shadow-md w-[40%] hover:scale-105 transition-transform duration-300 '  >
                    <img className='h-96 w-full object-cover rounded-md' src={product.imgg || product.img} alt={product.title} />
                    <p className='text-lg font-medium text-gray-700' >{product.title}</p>
                    <p>Rs.{product.amt}</p>
                    <div className='flex gap-3 mt-3' >
                
                <button onClick={()=>chatnow(product)} className='bg-slate-300 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-400' >Chat Now!</button>
            </div>
                </div>

                    <div className='text-start shadow-xl border w-[80%] p-5 rounded-xl'>
 
                        <h1 className='text-3xl font-bold text-slate-400 mb-8' >A EveryDay Friend You Need :)</h1>
                        <h1 className='text-2xl font-bold mb-3' >Classifications</h1>
                        <p className='font-medium text-lg mb-3' >{product.title}</p>
                        {(product.category === "Cars" || product.category === "Bikes") && (
                            <p className='font-medium text-lg mb-3'>32000kms Driven</p>
                                )}
                        <p className='font-medium text-lg mb-3 bg-yellow-50 py-1 px-1 rounded-md' >Single Owner Condition! Well Maintained!</p>
                        <p className=' flex items-center font-bold text-lg mb-3 mt-5 text-end backdrop-blur-sm ' >#Order Total: <span className='text-green-500' >Rs.{product.amt}</span><span className='ml-2 font-normal text-sm'>(Final price)</span> </p>

                        <div className='text-xl font-semibold text-end mt-5'>
                            <button onClick={()=>navigate("/checkout")} className='text-lg rounded-md p-2 py-1 bg-gradient-to-t from-black to-slate-700 text-white hover:scale-105 transition-transform '>CheckOut 
                                <span className='inline-block animate-bounce  ml-1'>🚀</span> </button>
                        </div>
                    </div>

                </div></div>
  )
}

export default Buynow