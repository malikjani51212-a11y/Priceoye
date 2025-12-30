import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { AiFillTikTok } from "react-icons/ai";

const Head = () => {
  return (
    <>
    
    <div className='text-white flex gap-16 font-bold bg-[#5880ab] py-2 pl-40 text-[20px]'>
        <h1 className=' text-white'>Free consultancy</h1>
        <h1 className=' text-white'>Free Demo class</h1>
        <h1 className=' text-white  ' >Free side audit</h1>
       <ul className='pl-44 flex gap-6 pt-1'>
        <li><FaFacebook  size={22} /></li>
        <li><FaInstagram  size={22}/></li>
        <li><FaLinkedin size={22} /></li>
        <li><FaYoutube size={22} /></li>
        <li><AiFillTikTok size={22} /></li>
       </ul>
    </div>
    </>
  )
}

export default Head