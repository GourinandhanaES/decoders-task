import React from 'react'
import logo from '../../public/images/logo.png'
import Image from 'next/image'

const Navbar = () => {
  return (
    <div className='bg-white p-10'>
        <div className='bg-[#BF1E24] h-[80px] rounded-[12px]'>
          <div className='flex justify-center'>
            <ul className='flex justify-center gap-12 mx-auto text-white text-[18px] [&>li]:py-6'>
                <li className='font-semibold hidden lg:block'>HOME</li>
                <li className='hidden lg:block'>ABOUT US</li>
                <li className='hidden lg:block'>PRODUCTS</li>
                <Image src={logo} alt='logo' width={204} height={118} className='mt-[-1rem]'/>
                <li className='hidden lg:block'>GALLERY</li>
                <li className='hidden lg:block'>CONTACT</li>
                <li className='hidden lg:block'>BLOGS</li>
            </ul>
            <div className='p-4 flex justify-center text-center'><p className='bg-white text-[#BF1E24] rounded-[6px] p-2 w-[44px] h-[44px]'>A</p></div>
          </div>
        </div>
    </div>
  )
}

export default Navbar