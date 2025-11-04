import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Shop from './components/Shop'
import Buynow from './components/Buynow'
import Chatnow from './components/Chatnow'
import Checkout from './components/Checkout'
import Ordersucc from './components/Ordersucc'
import Sample from './components/Sample'
import Pricingplan from './components/Pricingplan'
import Aboutus from './components/Aboutus'

function App() {
  

  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sample/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/buy" element={<Buynow/>} />
        <Route path="/chat" element={<Chatnow/>} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/ordersuccess" element={<Ordersucc/>} />
        <Route path="/pricingplan" element={<Pricingplan/>} />
        <Route path="/about" element={<Aboutus/>} />
      </Routes>
   </BrowserRouter>
  )
}

export default App
