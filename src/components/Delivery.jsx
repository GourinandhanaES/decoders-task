import React from 'react'

const Delivery = () => {
  return (
    <div className="bg-center bg-cover h-[500px] lg:h-screen" style={{ backgroundImage: "linear-gradient(to right, rgba(255,255,255,0) 60%, rgba(235, 114, 134, 0.75) 100%), url('/images/delivery.jpg')", }}>
      <div className='grid grid-cols-1 sm:grid-cols-[40%_60%]'>
        <div></div>
        <div className='p-12'>
          <div className="relative inline-block">
            <p className="absolute left-1/2 top-7 text-white bg-white/30 px-2  rounded-[8px] text-white text-[15px] text-center border border-white/40 backdrop-blur-sm -rotate-18">Fast & Efficient!</p>
            <h2 className='heading text-left lg:text-right leading-tight text-transparent bg-gradient-to-r from-[#BF1E24] to-[#590E11] bg-clip-text'>HOME DELIVERY AVAILABLE</h2>
             <p className='text-left lg:text-right mt-1 lg:mt-10 text-[12px] lg:text-[22px]  '>Craving something sweet? Get your favourite ice-cream flavours delivered Right to your home — fresh, chilled, and melt-proof. We pack every order with care so you enjoy the same creamy taste as our store.</p>
          </div>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 mt-5 lg:mt-20'>
            <div className='flex justify-between w-70 py-2 px-4 bg-white/20 backdrop-blur-sm border-1 border-[#BF1E24]/40 rounded-md'>
              <h2 className='text-[20px] leadind-tight'>Uber <br /><span className='text-[#5FB709]'>Eats</span></h2>
              <div className='p-3'>
                <button className='bg-[#BF1E24] border border-[#BF1E24] text-white hover:bg-white hover:text-[#BF1E24] px-5 py-1 rounded-sm'>ORDER NOW!</button>
              </div>           
            </div>
            <div className='flex justify-between w-70 py-2 px-4 bg-white/20 backdrop-blur-sm border border-[#BF1E24]/40 rounded-md'>
            <div className='w-20 h-10 flex items-center justify-center'>
              <img src="/images/glovo.png" alt="" />
            </div>
              <div className='p-3'>
                <button className='bg-[#BF1E24] border border-[#BF1E24]/40 text-white hover:bg-white hover:text-[#BF1E24] px-5 py-1 rounded-sm'>ORDER NOW!</button>
              </div>           
            </div>
          </div>
        </div>
      </div>
      <div className='flex gap-10 text-center'>
        <p className='ml-10 text-white text-[30px] hidden lg:block'>Yummy Scoops at Your Doorstep</p>
        <p className='ml-10 mt-4 text-white text-[14px] hidden lg:block'>Fast. Convenient. Freshly delivered every time.</p>
      </div>

    </div>
  )
}

export default Delivery