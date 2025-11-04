import React from 'react'
import { FaBolt, FaBriefcase, FaClock, FaComments, FaFacebook, FaGem, FaGlobe, FaHeart, FaInstagram, FaLeaf, FaMapMarkerAlt, FaPeopleCarry, FaRocket, FaShieldAlt, FaShoppingCart, FaTwitter, FaUserCheck, FaWhatsapp } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

const Aboutus = () => {

const navigate = useNavigate()

    return (
        <div>
            <div className='flex justify-end gap-3'>
      <h1 onClick={()=>navigate("/pricingplan")} className='hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl py-2 px-4 font-semibold w-fit' >PRICING PLANS</h1>
      <h1 onClick={()=>navigate("/shop")} className='hover:scale-105 hover:bg-slate-200 hover:cursor-pointer bg-slate-300 rounded-full shadow-xl py-2 px-4 font-semibold w-fit' >EXPLORE SHOP</h1>
    </div>
        <div>
            <h1 className='text-3xl font-bold mx-auto mt-5'>About Us</h1>
            <div className=' mt-10 text-start mb-5'><p className='text-2xl font-bold'>About Our Agency :)</p></div>
               <div className='flex gap-10 p-10 border shadow-xl bg-slate-100 roundeed-xl'><p className='font-semibold w-[33%] mt-3 text-start'>Welcome to <span className='text-slate-500 text-2xl font-bold px-1' >DealBazaar</span>, your trusted online marketplace for buying and selling anything you need. Whether it’s electronics, 
                    vehicles, furniture, or fashion, we make it easy for users to connect directly and trade safely within their community.</p> 
            <div>
                <img src="https://thumbs.dreamstime.com/b/trade-industry-product-development-concepts-customer-relationship-management-system-enterprise-resource-planning-crm-data-385849661.jpg" className='h-full rounded-xl shadow-md' alt="" />
            </div></div>

               <div className='mt-4 flex gap-10 p-10 border shadow-xl bg-slate-100 roundeed-xl'>
                <div>
                <img src="https://www.shutterstock.com/image-photo/customer-relationship-management-businessman-use-260nw-2268386623.jpg" className='h-full  rounded-xl shadow-md' alt="" />
            </div>
               <div className='my-1 font-semibold'>
                <p className='flex items-center gap-3'><FaGlobe /> Millions of Users</p>
  <p className='flex items-center gap-3'><FaPeopleCarry /> Happy Customers Across the World</p>
  <p className='flex items-center gap-3'><FaBolt /> Fast and Easy Listings</p>
  <p className='flex items-center gap-3'><FaShieldAlt /> Secure and Safe Transactions</p>
  <p className='flex items-center gap-3'><FaShoppingCart /> Buy, Sell, and Save Smartly</p>
  <p className='flex items-center gap-3'><FaClock /> 24/7 Access Anytime, Anywhere</p>
  <p className='flex items-center gap-3'><FaUserCheck /> Verified Sellers, Trusted Buyers</p>
  <p className='flex items-center gap-3'><FaRocket /> Quick Uploads, Instant Visibility</p>
  <p className='flex items-center gap-3'><FaMapMarkerAlt /> Local Deals Near You</p>
  <p className='flex items-center gap-3'><FaComments /> Connect Directly with Sellers</p>
  <p className='flex items-center gap-3'><FaGem /> Find Everything in One Place</p>
  <p className='flex items-center gap-1'><FaBriefcase />Empowering Small Businesses Online</p> 
                </div> 
            </div>
            <div >
                <p className='flex items-center gap-5 font-bold text-3xl justify-center mt-5'>Follow us on  <FaInstagram className='text-pink-500 ' /> <FaTwitter className='text-blue-500'/> <FaFacebook className='text-blue-900'/> <FaWhatsapp className='text-green-700'/> </p>
            </div> 
            <p className='font-medium mt-2 flex items-center justify-center mb-5' >&copy;Copyrights reserved 2025,www.DealBazaar.Com</p>
        </div></div>
    )
}

export default Aboutus