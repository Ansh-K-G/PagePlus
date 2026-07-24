import React from 'react'
import CrossImage from "../assets/cross.png";
const ErrorDialog = ({error, onClose}) => {
  return (
      <div
        className="
          absolute
          h-50
          w-80
          rounded-2xl
          bg-red-100
          backdrop-blur-md
          border-b-5
          border-b-red-600
          shadow-lg
          flex
          flex-col
          items-center
        "
      >   
          <div className='flex flex-row justify-end w-full px-2 py-2'>
          <button onClick={onClose}>
            <img src={CrossImage} alt="Custom Icon" height={25} width={25}/>
          </button>
          
          </div>
          <header 
            className='text-center font-bold text-red-600 text-3xl'>
              Oooooops! 
          </header>

          <p 
            className='bg-white/20 mt-5 text-xl font-semibold px-5'>
              {error}
          </p>

          
          
      </div>
  )
}

export default ErrorDialog
