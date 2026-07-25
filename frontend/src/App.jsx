import React from 'react'
import ErrorDialog from './Components/ErrorDialog'
import HeroSection from './Components/HeroSection'
import ReportCard from './Components/ReportCard'
const App = () => {
  return (
    <div className='h-full w-screen flex flex-col justify-between'>
      <div className='h-full w-full p-5'> <HeroSection/> </div>
      <footer className='mt-5 h-100 text-white text-2xl font-bold text-center italic bg-black p-20 '>
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built for Digital Heroes Training Task
        </a>
      </footer>
    </div>
  )
}

export default App
