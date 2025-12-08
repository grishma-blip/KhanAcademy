import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import ThreeColumnSection from './components/whyworks'
import Teacher from './components/teacher'
import Learners from './components/learners-students'
import Footer from './components/footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Navbar/>
        <Hero/>
        <ThreeColumnSection/>
        <Teacher/>
        <Learners/>
        <Footer/>
        

        </div>
      <div>
        
      </div>
    </>
  )
}

export default App;
