import React from 'react'
const Navbar = () => {
  return (
    <>
    <div className='bg-white h-24 w-[80%] mx-auto flex justify-between items-center'>
        <div className=''>
            <img src="/logo.png.webp" alt="logo" className='w-[80px] h-[80px] ' />
        </div>
        <div>
            <ul className='flex gap-7'>
              
                <li className='text-black-100  hover:underline text-[#f425e5] duration-300 font-semibold'>Home</li>
                <li className='text-black-100  hover:underline hover:text-[#f425e5] duration-300 font-semibold'>Services</li> 
                <li className='text-black-100  hover:underline hover:text-[#f425e5] duration-300 font-semibold'>About us</li>
                <li className='text-black-100  hover:underline hover:text-[#f425e5] duration-300 font-semibold'>Portfolio</li>
                <li className='text-black-100  hover:underline hover:text-[#f425e5] duration-300 font-semibold'>Blog</li>
                <li className='text-black-100  hover:underline hover:text-[#f425e5] duration-300 font-semibold'>Contact us</li>
                <li className='text-black-100  hover:underline hover:text-[#f425e5] duration-300 font-semibold'>Site Navigations</li>
            </ul>
            <ul>
              <li className='text-black hover:underline hover:text-[#f425e5] duration-500 font-semibold text-center pt-5 '>Web Development Services in Rawalpindi</li>
            </ul>
        </div>
        <button className='bg- px-[45px] py[#607fad]-3 hover:bg-[#f425e5] text-white font-bold hover:underline rounded '>Free Consult </button>
    </div>
    <div>
      
    </div>
    </>
  )
}

export default Navbar