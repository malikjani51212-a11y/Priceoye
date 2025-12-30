import React from 'react'

const Card1 = () => {
  return (
    <>
    <div className='flex gap-4 items-center py-[30px] mx-[110px] justify-between rounded-[20px]'>
        <div>
            <img src="sd.png" alt="" className='w-[300px] h-[400px] rounded-[20px] ' />
        </div>
        <div className='w-[800px] h-[430px] bg-[#0b3650] p-[40px] flex flex-col gap-5 rounded-[20px]'>
            <h1 className='text-[40px] font-bold text-white'><span className='text-[#cc16ae]'>code</span><span className='text-[#08c4c7]'>Vista</span>Vision</h1>
            <p className='text-white  font-normal text-[15px] leading-[35px]'><span className='text-[#337ab7] hover:underline hover:text-black'>At CodesVista</span>, our goal is straightforward: to build impactful <span className='text-[#337ab7] hover:underline hover:text-black'>IT solution services</span> that transform lives. We believe that true innovation in business IT services should not only solve problems but also empower people and communities to reach their full potential. Through expert-driven technology consulting, we design smart, intuitive solutions that make a real difference. Our team is dedicated to delivering services that are not just functional but transformative.</p>
            <p className='text-white text-[19px] pl-3 font-bold '>Raja Danish</p>
            <p className='text-white text-[10px] text-center'>(CEO & Founder)</p>
        </div>
    </div>
    </>
  )
}

export default Card1