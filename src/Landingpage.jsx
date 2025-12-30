import React from 'react'

const Landingpage = () => {
  return (
    <>
      <div className='bg-[url("bgimage5.png")] h-[550px] bg-no-repeat bg-cover'>
        <div className='text-center text-black font-bold text-[40px] pt-36  '>
            <h1 className='text-white text-[75px]'>Welcome to <span className='text-[#cd16af]'>Code</span><span className='text-[#08c5c8]'>Vista</span></h1>
            <h1 className='font-mono text-[#cd16af]'>Your Vision Our Innovation</h1>
            <h1 className='text-[#08c5c8] text-[18px] pt-2 font-serif'>When vision meets code: Experience it with CodesVista</h1>
            <button className=' mt-7 bg-[#69727d] px-[30px] py-3 hover:bg-[#cd16af] text-white font-bold hover:underline rounded-full duration-700  text-[20px] font-serif '> Join Us</button>
        </div>
      </div>
    </>
  )
}

export default Landingpage