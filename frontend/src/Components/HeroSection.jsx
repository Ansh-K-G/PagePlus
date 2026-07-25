import React from 'react'
import AuditForm from './AuditForm'
const HeroSection = () => {
  return (
    <div 
        id='hero'
        className='
            h-screen
            overflow-y-auto 
            w-full 
            bg-blue-300 
            hover:shadow-lg/50 
            shadow-blue-600 
            rounded-3xl 
            flex 
            items-center 
            justify-center 
            flex-col'>

        <h1 className='
            mt-30 
            text-6xl 
            font-extrabold'>
            
            Welcome to 
            
            <span 
                className='
                text-blue-800
                ml-5'>
                    
                    Page Plus

            </span>

        </h1>

        <h2 
            className='
                italic
                mt-6 
                text-4xl 
                font-semibold'>

                Your One Stop Solution To Audit URLs

        </h2 >

      <AuditForm />

      

    </div>
  )
}

export default HeroSection
