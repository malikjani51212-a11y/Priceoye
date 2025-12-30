import React from 'react'

const Card2 = () => {
  return (
    <>
    <div className='flex justify-around items-center w-[1100px] mx-auto my-[30px] '>
        <div>
            <div className='flex w-[800px] gap-[15px]'>
                <img src="pic1.png" alt="" className='w-[150px] h-[150px] rounded-[15px]' />
                <img src="pic2.png" alt="" className='w-[150px] h-[150px] rounded-[15px]' />
                <img src="pic3.png" alt="" className='w-[150px] h-[150px] rounded-[15px]' />
                <img src="pic4.png" alt="" className='w-[150px] h-[150px] rounded-[15px]' />
                <img src="pic5.png" alt="" className='w-[150px] h-[150px] rounded-[15px]'/>
            </div>
            <div>
            <p className='text-center font-bold text-[#676767] text-[19px] mt-[30px]'>Brains Behind the Magic</p>
        </div>
        </div>
        
        <div>
            <img src="pic7.png" alt="" className='w-[250px] h-[400px] rounded-[20px]' />
            <h1 className='text-[#676767] font-bold text-center text-[20px] pt-2'>M D K</h1>
            <p className='font-semibold text-[16px] text-center text-[#676767]'>Director</p>
        </div>
    </div>
    </>
  )
}

export default Card2