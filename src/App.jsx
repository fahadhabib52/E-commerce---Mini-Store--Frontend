import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/pages/Home'
import Shop from './components/pages/Shop'
import Login from './components/auth/Login'
import About from './components/pages/About'
import Cart from './components/pages/Cart'
import UseEffects from './components/pages/UseEffects'
import Register from './components/auth/Register'


import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Contact from './components/pages/Contact'

function App() {

  let siteName = "Ecommerce Mini Store";
  const [count, setCount] = useState(0)

  
  return (
    <>

    <BrowserRouter>

    <Header title={siteName} count={count}/>
    <Routes>

    <Route path='/' element={<Home count={count} setCount={setCount}/>}/>
    <Route path='/shop' element={<Shop count={count} setCount={setCount}/>}/>
    <Route path='/about' element={<About/>}/>
    <Route path='/cart' element={<Cart/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/effect' element={<UseEffects/>}/>
    <Route path='/contact' element={<Contact/>}/>
    <Route path='/register' element={<Register/>}/>






    </Routes>
    <Footer title={siteName}/>
 
    </BrowserRouter>
    
</>
  )
  
}

export default App

