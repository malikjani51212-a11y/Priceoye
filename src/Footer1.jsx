import React from 'react'
import { FaFacebookF } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa6";
import { FaUpwork } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaClock } from "react-icons/fa";

const Footer1 = () => {
  return (
    <>
      <div className='bg-[#210844] text-white'>
        <div className=' py-[60px] px-[25px] flex justify-around'>
          <div className='w-[550px] flex flex-col gap-10'>
            <img src="logo.png.webp" alt="" className='h-[100px] w-[100px]' />
            <p className='text-[15px] font-thin'>Summarize your business so visitors can learn about your <br />offerings from any page on your website.</p>
            <div className='flex  gap-[15px] text-[18px] pt-[20px] cursor-pointer'>
              <FaFacebookF className='hover:text-[#cc16ae] duration-200 cursor-pointer' />
              <AiFillInstagram className='hover:text-[#cc16ae] duration-200 cursor-pointer' />
              <FaLinkedin className='hover:text-[#cc16ae] duration-200 cursor-pointer' />
              <FaYoutube className='hover:text-[#cc16ae] duration-200 cursor-pointer' />
              <FaTiktok className='hover:text-[#cc16ae] duration-200 cursor-pointer' />
              <FaUpwork className='hover:text-[#cc16ae] duration-200  cursor-pointer' />
            </div>
          </div>
          <div className='w-[350px]'>
            <ul>
              <h1 className='text-[25px] font-bold '>Quick Links</h1><br />
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin  text-[15px]'>Home</li>
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin text-[15px]'>About Us</li>
              <li className='hover:text-[grey]  duration-300 cursor-pointer font-thin text-[15px]'>Services</li>
              <li className='hover:text-[grey]  duration-300 cursor-pointer font-thin text-[15px]'>Portfolio</li>
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin text-[15px]'>Blog</li>
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin text-[15px]'>Contact Us</li>
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin text-[15px]'>HTML sitemap</li>
            </ul>
          </div>
          <div className='w-[350px]'>
            <ul>
              <h1 className='text-[25px] font-bold '>Services</h1><br />
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin text-[15px]'>Web developement</li>
              <li className='hover:text-[grey] duration-300 cursor-pointer font-thin text-[15px]'>App developement</li>
              <li className='hover:text-[grey] duration-300 cursor-pointer font-thin text-[15px]'>Software developement</li>
              <li className='hover:text-[grey] duration-300 cursor-pointer font-thin text-[15px]'>Data science</li>
              <li className='hover:text-[grey] duration-300 cursor-pointer font-thin text-[15px]'>Machine Learning</li>
              <li className='hover:text-[grey] duration-300 cursor-pointer font-thin text-[15px]'>SEO</li>
              <li className='hover:text-[grey] duration-300  cursor-pointer font-thin text-[15px]'>UI/UX Designing(User Interface/User Experience Design)</li>
            </ul>
          </div>
          <div className='w-[450px]'>
            <ul>
              <h1 className='text-[20px] font-bold  '>Get In Touch</h1><br />
              <p className='text-[15px] font-thin'>Office # S-50, S-52, S-138, 2nd Floor, Malikabad <br />Plaza, Murree Road, Rawalpindi.</p>
              <li className='flex text-[14px] gap-2 '><IoMdMail className='mt-1' /><p>info@codesvista.com</p></li>
              <li className='flex text-[14px] gap-2'><FaPhone className='mt-1' /><p>‪+923465987369‬</p></li>
              <li className='flex text-[14px] gap-2'><FaClock className='mt-1 ' /><p>Mon-Sat, 10:00 AM - 6:00 PM</p></li>
            </ul>
          </div>
        </div>
        <hr className='bg-white' />
        <div className='flex justify-around'>
          <p className=' text-white text-center py-[20px] '>CodesVista © 2025 All Rights Reserved.</p>
          <p className=' text-white text-center py-[20px] '>Privacy Policy</p>
        </div>
      </div>
    </>
  )
}

export default Footer1
