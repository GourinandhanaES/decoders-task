import React from 'react'

const Warning = () => {
  return (
    <div className='h-screen w-full bg-center bg-cover bg-no-repeat' style={{backgroundImage:"url('/images/warningg.jpeg')"}}>
      <div className='max-w-6xl p-12'>
        <h2 className='heading letter-shadow leading-tight text-white mt-10'>WARNING: EXTREMELY YUMMY</h2>
        <p className='text-[26px] text-white w-[70%] mt-8'>One bite and you’re officially hooked on our flavour magic.</p>
        <p className='text-[16px] text-white w-[72%] mt-8'>Lorem ipsum dolor sit amet consectetur. Purus in in fames sit ac vitae. Curabitur scelerisque nunc mauris blandit. Donec tristique placerat consectetur molestie est ornare. Suspendisse aliquet semper quam volutpat bibendum est mattis. Sed neque etiam morbi a amet lacus phasellus ipsum nec.</p>
        <button className='bg-white text-[#BF1E24] hover:bg-[#BF1E24] hover:text-white p-3 font-semibold rounded-md mt-8'>EXPLORE PRODUCTS</button>
      </div>
    </div>
  )
}

export default Warning