import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import ReportCard from './ReportCard';
import ErrorDialog from './ErrorDialog';
const API_URL = import.meta.env.VITE_API_URL;
const AuditForm = () => {

  const [Url, setUrl] = useState("");
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Sending Request to " , "https://pageplus.onrender.com/api/audit")
    // axios.post("https://pageplus.onrender.com/api/audit", {
    //   url: Url
    // })
    axios.post("http://localhost:5173/api/audit", {
      url: Url
    })
      .then((response) => {
        console.log(response.data);
        setReport(response.data);
        setError(null);
      })
      .catch((error) => {
        console.log(error);
        setError(error.message);
        setReport(null);
      });
    setUrl("");
  };

  return (
    <div className='h-full w-full flex flex-col justify-center'>
      <article
        className='
          h-full 
          w-full 
          flex 
          items-center 
          justify-center'>

        <form
          onSubmit={(e) => {
            submitHandler(e)
          }}
          className='
            flex 
            flex-col 
            items-center 
            justify-center 
            py-20 
            px-20 
            w-full'>

          <div
            className='
              w-full 
              h-20
              transform hover:scale-[1.01] transition duration-300
              bg-blue-100 
              border-2
              border-gray-400
              hover:drop-shadow-lg
              shadow-blue-900/50
              rounded-4xl 
              flex  
              px-5 
              py-6'>

            <label
              className='
              w-20
              text-2xl
              text-gray-600
              font-semibold
              italic'
              htmlFor="URL">
              URL
            </label>

            <input
              value={Url}
              onChange={(e) => {
                setUrl(e.target.value)
              }}
              className='
              focus:outline-none 
              text-2xl 
              text-gray-700
              font-medium 
              w-full'
              name="URL"
              type="url"
              placeholder='Enter Your Website URL https://...'
            />

          </div>

          <button
            className='
            hover:cursor-pointer
            text-2xl 
            text-white
            font-semibold 
            bg-blue-600 
            mt-8 
            px-7 
            py-3 
            rounded-2xl 
            hover:shadow-lg/50
            hover:bg-blue-700
            transition-all
            duration-300 
            shadow-blue-800'
            type='submit'>

            Audit

          </button>

        </form>

      </article>
      {error ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <ErrorDialog error={error} onClose={() => setError(null)} />
        </div>
      ) : (
        report && 
        <div className='mt-400 flex items-center justify-center w-full bg-white'>
          <ReportCard report={report} />
        </div>
      )}
    </div>
  )
}

export default AuditForm
