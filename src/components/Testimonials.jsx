import { CircleChevronLeft, CircleChevronRight, Quote, Star, StarsIcon } from 'lucide-react'
import React from 'react'

const Testimonials = () => {
  return (
    <div className='h-[500px] lg:h-[950px] w-full bg-center bg-contain bg-no-repeat p-12' style={{backgroundImage:"url('/images/testimonials.jpeg')"}}>
      <div className="relative inline-block">
          <p className="absolute left-1/3 top-7 text-[#BF1E24] bg-white/30 backdrop-blur-sm px-3  rounded-[8px] text-white text-[13px] text-center border border-white/40 -rotate-18">Ice-Cream Lovers!</p>
          <h2 className="text-[30px] lg:text-[57px] font-bold text-left text-[#BF1E24] uppercase max-w-2xl leading-tight">Why Everyone Keeps Coming Back for More</h2>
      </div>
      <div className=' w-full max-w-3xl mx-auto'>
        <div className='mt-[10rem] sm:mt-[13rem] lg:mt-[25rem]'>
            <p className='text-center flex text-[10px] sm:text-[15px] lg:text-[20px]'><Quote className='scale-x-[-1] text-[#BF1E24]'/>Lorem ipsum dolor sit amet consectetur. Purus in in fames sit ac vitae. Curabitur scelerisque nunc mauris blandit. Donec tristique placerat consectetur molestie est ornare. Suspendisse aliquet semper quam volutpat bibendum est mattis. Sed neque etiam morbi a amet lacus phasellus ipsum nec.<Quote className='text-[#BF1E24]'/></p>
          <div className='max-w-2xl mx-auto mt-1 lg:mt-10 grid grid-cols-3'>
            <div className=''><CircleChevronLeft className='text-[#BF1E24]'/></div>
            <div className=''>
              <p className='text-[#BF1E24] text:[10px] lg:text-[28px] font-semibold text-center'>Bruce Wayne</p>
              <p className='text-[#979797] text-[9px] lg:text-[20px] text-center'>brucewayne@gmail.com</p>
              <div className='flex gap-2 justify-center text-[#BF1E24] mt-2'><Star/><Star/><Star/><Star/><Star/></div>
            </div>
            <div className='flex justify-end'><CircleChevronRight className='text-[#BF1E24]'/></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Testimonials