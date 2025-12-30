import React from 'react'
import { FaStar } from "react-icons/fa";

const Card3 = () => {
  return (
    <>
    <div className='text-center bg-[#f7f5f7]'>
        <div className='py-8'>
            <h1 className='text-[#060221] text-[40px] font-bold font-serif'>What our clients says!</h1>
        </div>
        <div className='flex justify-center gap-[10px] p-[40px]'>
            <div className='w-[250px] h-[250px] bg-[#dedede] px-[10px]'>
                <div className='flex my-[10px]'>
                    <img src="coment1.png" alt="" className='h-[40px] w-[40px] rounded-full mx-[8px] mt-[8px]'/>
                    <div className='flex flex-col gap-[10px]'>
                        <h1 className='text-black text-[15px] font-semibold'>Asad Abbas</h1>
                        <p className='flex text-yellow-400'><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                    </div>
                </div>
                <div>
                    <p className='w-[280px]'></p>
                </div>
            </div>
            <div className='w-[250px] h-[250px] bg-[#dedede] px-[10px]'>
                <div className='flex my-[10px]'>
                    <img src="coment1.png" alt="" className='h-[40px] w-[40px] rounded-full mx-[8px] mt-[8px]'/>
                    <div className='flex flex-col gap-[10px]'>
                        <h1 className='text-black text-[15px] font-semibold'>Ahad Murtaza</h1>
                        <p className='flex text-yellow-400'><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                    </div>
                </div>
                <div>
                    <p className='w-[280px]'></p>
                </div>
            </div>
            <div className='w-[250px] h-[250px] bg-[#dedede] px-[10px]'>
                <div className='flex my-[10px]'>
                    <img src="coment1.png" alt="" className='h-[40px] w-[40px] rounded-full mx-[8px] mt-[8px]'/>
                    <div className='flex flex-col gap-[10px]'>
                        <h1 className='text-black text-[15px] font-semibold'>Ayesha Rehman</h1>
                        <p className='flex text-yellow-400'><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                    </div>
                </div>
                <div>
                    <p className='w-[280px]'></p>
                </div>
            </div>
            <div className='w-[250px] h-[250px] bg-[#dedede] px-[10px]'>
                <div className='flex my-[10px]'>
                    <img src="coment1.png" alt="" className='h-[40px] w-[40px] rounded-full mx-[8px] mt-[8px]'/>
                    <div className='flex flex-col gap-[10px]'>
                        <h1 className='text-black text-[15px] font-semibold'>Sarah thompson</h1>
                        <p className='flex text-yellow-400'><FaStar /><FaStar /><FaStar /><FaStar /><FaStar /></p>
                    </div>
                </div>
                <div>
                    <p className='w-[280px]'></p>
                </div>
            </div>
        </div>
    </div>

    </>
  )
}

export default Card3