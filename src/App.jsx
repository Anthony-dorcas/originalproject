import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from  './Components/Navbar.jsx';
import Middlesection from './Components/Middlesection.jsx';
import Downsection from './Components/Downsection.JSX';
import About from  './Components/About.jsx';
import Featured from './Components/Featured.jsx';
import Whychooseus from './Components/Whychooseus.jsx';
import Services from './Components/Services.jsx';
import Footer from './Components/Footer.jsx';



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Navbar/>
     <Middlesection/>
      <Downsection/>
      <About/>
      <Featured/>
      <Whychooseus/>
      <Services/>
       <Footer/>

      
      


    </>
  )
}

export default App
