import React from 'react'


const Banner = () => {
  return (
    <div className='h-screen bg-center bg-cover bg-no-repeat' style={{backgroundImage:"url('/images/heroBanner.jpeg')"}}>
        <div className='absolute w-[80%] p-12 mt-20'>
            <h1 className='heading letter-shadow leading-tight text-white'>SCOOPS OF HAPPINESS, SERVED FRESH</h1>
            <p className='text-[20px] text-white letter-shadow '>Taste the finest handcrafted ice creams made with love and real ingredients.</p>
            <button className='bg-white p-4 text-[#BF1E24] font-semibold mt-8 rounded-[10px] hover:bg-[#BF1E24] hover:text-white'>EXPLORE PRODUCTS</button>
        </div>
    </div>
  )
}

export default Banner