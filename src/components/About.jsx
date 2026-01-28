import React from 'react'

const About = () => {
  return (
    <div className='h-screen bg-center bg-cover bg-no-repeat' style={{backgroundImage:"url('/images/aboutBanner.jpeg')"}}>
      <div className='w-[100%] flex'>
        <div className='w-[100%] sm:w-[60%] p-12 mt-12'>
          <div className="relative inline-block mb-10">
            <p className="absolute left-1/3 top-7 text-[#BF1E24] bg-white/10 backdrop-blur-sm px-2  rounded-[8px] text-white text-[13px] text-center border border-white/40 -rotate-18">About Us!</p>
            <h2 className="text-[57px] leading-tight font-bold text-left text-[#BF1E24]">WHO WE ARE</h2>
          </div>
         <p className='text-[15px] sm:text-[18px]'>
          Lorem ipsum dolor sit amet consectetur. Purus in in fames sit ac vitae. Curabitur scelerisque nunc mauris blandit. Donec tristique placerat consectetur molestie est ornare. Suspendisse aliquet semper quam volutpat bibendum est mattis. Sed neque etiam morbi a amet lacus phasellus ipsum nec. <br /> <br />
          Lorem ipsum dolor sit amet consectetur. Purus in in fames sit ac vitae. Curabitur scelerisque nunc mauris blandit. Donec tristique placerat consectetur molestie est ornare. Suspendisse aliquet semper quam volutpat bibendum est mattis. Sed neque etiam morbi a amet lacus phasellus ipsum nec.
         </p>
          <button className='bg-white border border-[#BF1E24] text-[#BF1E24] hover:bg-[#BF1E24] hover:text-white px-18 py-3 mt-12 rounded-xl'>View More</button>
        </div>
      </div>
    </div>
  )
}

export default About