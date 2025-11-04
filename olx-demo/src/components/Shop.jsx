import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Shop = () => {
  const lapimg = [
    {
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600",
      title: "Asus A55",
      amt:55000,
      category:"Laptops",
      btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
      img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      title: "MacBook M1",
      amt:77000,
      category:"Laptops",
      btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
      img: "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODF8fGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
      title: "Dell XPS",
      amt:33000,
      category:"Laptops",
      btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1681666713728-9ed75e148617?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU3fHxsYXB0b3B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      title: "HP Pavilion",
      amt:42000,
      category:"Laptops",
      btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
      img: "https://images.unsplash.com/photo-1580522154071-c6ca47a859ad?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQyfHxsYXB0b3B8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
      title: "Acer Aspire",
      amt:50000,
      category:"Laptops",
      btn1:"Chat Now",
      bt2:"Buy Now"
    },
  ]

  const mobimg = [
    {
        imgg:"https://images.unsplash.com/photo-1706372124839-f35d821ccd24?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW9iaWxlc3xlbnwwfDB8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
        title:"Samsung S25",
        amt:60000,
        category:"Mobiles",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://cf-img-a-in.tosshub.com/sites/visualstory/wp/2024/08/iPhone-16-Pro.jpeg?size=*:900",
        title:"Iphone 16 ProMax",
        amt:99000,
        category:"Mobiles",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1580993390368-78542f087c69?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bW9iaWxlc3xlbnwwfDB8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
        title:"LG(Life's good)",
        amt:25000,
        category:"Mobiles",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1571380401583-72ca84994796?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bW9iaWxlc3xlbnwwfDF8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
        title:"Iphone 12",
        amt:32000,
        category:"Mobiles",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1598327105740-820e04db502e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1vYmlsZXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Xiaomi",
        amt:17000,
        category:"Mobiles",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
  ]

  const camimg = [
    {
        imgg:"https://images.unsplash.com/photo-1497103605554-5c44031f0b1a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FtZXJhc3xlbnwwfDF8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600",
        title:"Sony",
        amt:100000,
        category:"Cameras",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1680468857617-31ee0d563a6b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGNhbWVyYXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Canon",
        amt:90000,
        category:"Cameras",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1725264775968-ff72b58f4392?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzh8fGNhbWVyYXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Nikon",
        amt:78000,
        category:"Cameras",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1531635410863-4c7d45c6f712?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNhbWVyYXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Yashica",
        amt:55000,
        category:"Cameras",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1761314757095-3548641d3a64?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzl8fGNhbWVyYXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Kodak",
        amt:50000,
        category:"Cameras",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
  ]

  const carimg = [
    {
        imgg:"https://images.unsplash.com/photo-1619189557311-ef0bc299d2b9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fGNhcnN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"MiniCooper",
        amt:400000,
        category:"Cars",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1679945415591-0ff3e9fa132d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fGNhcnN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Bugatti",
        amt:990000,
        category:"Cars",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1583771181920-99122e6072e0?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fGNhcnN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Defender",
        amt:880000,
        category:"Cars",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1577372794873-e6b8efa7dcc3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fGNhcnN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Benz",
        amt:590000,
        category:"Cars",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1625231334168-35067f8853ed?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fGNhcnN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Mustang",
        amt:6900000,
        category:"Cars",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
  ]

  const bikeimg = [
    {
        imgg:"https://images.unsplash.com/photo-1610553556003-9b2ae8ef1b8e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlrZXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Duke 200",
        amt:125000,
        category:"Bikes",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1611429532458-f8bf8f6121fe?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmlrZXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"Classic 350",
        amt:100000,
        category:"Bikes",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1617109887854-f661d37fca2d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmlrZXN8ZW58MHwxfDB8fHww&auto=format&fit=crop&q=60&w=600",
        title:"NS 200",
        amt:99000,
        category:"Bikes",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1624087977573-7c316f150750?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGJpa2VzfGVufDB8MXwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
        title:"Xpulse",
        amt:88000,
        category:"Bikes",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
    {
        imgg:"https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJpa2VzfGVufDB8MXwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600",
        title:"Duke 390",
        amt:130000,
        category:"Bikes",
        btn1:"Chat Now",
      bt2:"Buy Now"
    },
  ]
const [filter,setFilter] = useState("All")
const navigate = useNavigate()
//   const allitems = [...carimg,...bikeimg,...lapimg,...camimg,...mobimg]
// const filtereditems = "All" ? allitems : allitems.filter((item)=>item.category === filter)
const buynow =(item)=>{
  navigate("/buy",{state:{product:item}})
}
const chatnow = (item)=>{
  navigate("/chat",{state:{product:item}})
}


  return (
    <div className="p-6">

    <div className='flex justify-end gap-3'>
      <h1 onClick={()=>navigate("/pricingplan")} className='hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl py-2 px-4 font-semibold w-fit' >PRICING PLANS</h1>
      <h1 onClick={()=>navigate("/about")} className='hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl py-2 px-4 font-semibold w-fit' >ABOUT US</h1>
    </div>

      <h1 className="text-3xl font-bold mb-4">For a Change, Shop Here :)</h1>
      <h1 className='items-center gap-28 font-medium text-lg text-slate-600' >What are you looking for ?  <select className='hover:scale-105 ml-2 transition-all hover:cursor-pointer text-slate-200 text-sm outline-none bg-gradient-to-r from-black to-red-900  p-2 py-1 rounded-2xl font-bold ' value={filter} name="" id="" onChange={(e)=>setFilter(e.target.value)} ><option className='text-black' value="All">All</option>
      <option className='text-black' value="Cars">Cars</option>
      <option className='text-black' value="Bikes">Bikes</option>
      <option className='text-black' value="Laptops">Laptops</option>
      <option className='text-black' value="Mobiles">Mobiles</option>
      <option className='text-black' value="Cameras">Cameras</option>
      </select></h1> 

      {(filter == "All" || filter == "Cars") && (
        <>
      <h1 className='mt-10 mb-6 text-2xl font-semibold' >Cars</h1>
        <div className='flex overflow-x-auto scrollbar-hide space-x-4'>
            {carimg.map((item,idx)=>(
                <div className='text-start flex-shrink-0 bg-slate-200 p-3 rounded-lg shadow-md w-64 hover:scale-105 transition-transform duration-300 ' key={idx} >
                    <img className='h-60 w-full object-cover rounded-md' src={item.imgg} alt={item.title} />
                    <p className='text-lg font-medium text-gray-700' >{item.title}</p>
                    <p>Rs.{item.amt}</p>
                    <div className='flex gap-3 mt-3' >
                <button  onClick={()=>chatnow(item)} className='bg-slate-400 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-300'>{item.btn1}</button>
                <button onClick={()=>buynow(item)} className='bg-slate-300 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-400' >{item.bt2}</button>
            </div>
                </div>
            ))}
        </div>
        </>
       )}


       {(filter == "All" || filter == "Bikes") && (
        <>
      <h1 className='mt-10 mb-6 text-2xl font-semibold' >Bikes</h1>
        <div className='flex overflow-x-auto scrollbar-hide space-x-4'>
            {bikeimg.map((item,idx)=>(
                <div className='text-start flex-shrink-0 bg-slate-200 p-3 rounded-lg shadow-md w-64 hover:scale-105 transition-transform duration-300 ' key={idx} >
                    <img className='h-60 w-full object-cover rounded-md' src={item.imgg} alt={item.title} />
                    <p className='text-lg font-medium text-gray-700' >{item.title}</p>
                    <p>Rs.{item.amt}</p>
                    <div className='flex gap-3 mt-3' >
                <button onClick={()=>chatnow(item)} className='bg-slate-400 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-300'>{item.btn1}</button>
                <button onClick={()=>buynow(item)} className='bg-slate-300 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-400' >{item.bt2}</button>
            </div>
                </div>
            ))}
        </div> 
        </>
      )}

        {(filter == "All" || filter == "Laptops") && (
          <>
        <h1 className='text-2xl font-semibold text-black mt-12 mb-6' >Laptops</h1>
      <div className="flex overflow-x-auto scrollbar-hide space-x-4 ">
        {lapimg.map((item, idx) => (
          <div
            key={idx}
            className="text-start flex-shrink-0 bg-slate-200 p-3 rounded-lg shadow-md w-64 hover:scale-105 transition-transform duration-300"
          >
            <img
              className="h-60 w-full object-cover rounded-md"
              src={item.img}
              alt={item.title}
            />
            <p className="mt-2 text-lg font-medium text-gray-700">{item.title}</p>
            <p>Rs.{item.amt}</p>

            <div className='flex gap-3 mt-3' >
                <button onClick={()=>chatnow(item)} className=' bg-slate-400 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-300'>{item.btn1}</button>
                <button onClick={()=>buynow(item)} className='bg-slate-300 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-400' >{item.bt2}</button>
            </div>

          </div>
        ))}
      </div> 
      </>
      )}


      {(filter == "All" || filter == "Mobiles") && (
        <>
        <h1 className='mt-10 mb-6 text-2xl font-semibold' >Mobiles</h1>
        <div className='flex overflow-x-auto scrollbar-hide space-x-4'>
            {mobimg.map((item,idx)=>(
                <div className='text-start flex-shrink-0 bg-slate-200 p-3 rounded-lg shadow-md w-64 hover:scale-105 transition-transform duration-300 ' key={idx} >
                    <img className='h-60 w-full object-cover rounded-md' src={item.imgg} alt={item.title} />
                    <p className='text-lg font-medium text-gray-700' >{item.title}</p>
                    <p>Rs.{item.amt}</p>
                    <div className='flex gap-3 mt-3' >
                <button onClick={()=>chatnow(item)} className='bg-slate-400 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-300'>{item.btn1}</button>
                <button onClick={()=>buynow(item)} className='bg-slate-300 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-400' >{item.bt2}</button>
            </div>
                </div>
            ))}
        </div> </> 
      )}

        {(filter == "All" || filter == "Cameras") && (
          <>
        <h1 className='mt-10 mb-6 text-2xl font-semibold' >Cameras</h1>
        <div className='flex overflow-x-auto scrollbar-hide space-x-4'>
            {camimg.map((item,idx)=>(
                <div className='text-start flex-shrink-0 bg-slate-200 p-3 rounded-lg shadow-md w-64 hover:scale-105 transition-transform duration-300 ' key={idx} >
                    <img className='h-60 w-full object-cover rounded-md' src={item.imgg} alt={item.title} />
                    <p className='text-lg font-medium text-gray-700' >{item.title}</p>
                    <p>Rs.{item.amt}</p>
                    <div className='flex gap-3 mt-3' >
                <button onClick={()=>chatnow(item)} className='bg-slate-400 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-300'>{item.btn1}</button>
                <button onClick={()=>buynow(item)} className='bg-slate-300 text-black font-medium p-2 py-1 rounded-md hover:bg-slate-400' >{item.bt2}</button>
            </div>
                </div>
            ))}
        </div>
        </>
        )}


    </div>
  )
}

export default Shop
