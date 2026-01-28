import React from 'react'
import bar1 from '../../public/images/chocobar.png'
import bar2 from '../../public/images/mangobar.png'
import bar3 from '../../public/images/fruiticle.png'
import Image from 'next/image'

const Featured = () => {
  return (
    <div className='p-12'>
        <div className="relative inline-block   ">
            <p className="absolute left-1/2 top-7 text-[#BF1E24] bg-white/30 backdrop-blur-sm px-2  rounded-[8px] text-white text-[13px] text-center border border-white/40 -rotate-18">Yummy!</p>
            <h2 className="text-[57px] font-bold text-left text-[#BF1E24] leading-tight">FEATURED PRODUCTS</h2>
        </div>

        <div className='mt-10 hidden sm:block'>
            <ul className='flex gap-5 w-[70%] p-3 border-2 border-gray-200 rounded-xl'>
                <li className='bg-[#BF1E24] p-2 text-white rounded-md'>ICE CREAMS</li>
                <li className='p-2 hover:bg-[#BF1E24] hover:text-white rounded-md hover:cursor-pointer'>WAFFLES</li>
                <li className='p-2 hover:bg-[#BF1E24] hover:text-white rounded-md hover:cursor-pointer'>CREPES</li>
                <li className='p-2 hover:bg-[#BF1E24] hover:text-white rounded-md hover:cursor-pointer'>COOKIES</li>
                <li className='p-2 hover:bg-[#BF1E24] hover:text-white rounded-md hover:cursor-pointer'>COFFEES</li>
                <li className='p-2 hover:bg-[#BF1E24] hover:text-white rounded-md hover:cursor-pointer'>SMOOTHIES</li>
                <li className='p-2 hover:bg-[#BF1E24] hover:text-white rounded-md hover:cursor-pointer'>MILK SHAKES</li>
            </ul>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-10 gap-10 '>
            <div className=''>
                <div className='bg-gradient-to-b from-rose-100 to-rose-300 h-[375px] w-[80%] rounded-xl  flex justify-center mx-auto'>
                    <Image width={260} height={375} src={bar1} className='p-10'/>
                </div>
                <h2 className='text-[30px] text-center font-semibold text-[#BF1E24]'>CHOCO BAR</h2>
                <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid numquam iusto temporibus aut.</p>
            </div>
            <div>
                <div className='bg-gradient-to-b from-rose-100 to-rose-300 h-[375px] w-[80%] rounded-xl  flex justify-center mx-auto'>
                    <Image width={260} height={375} src={bar2} className='p-10'/>
                </div>
                <h2 className='text-[30px] text-center font-semibold text-[#BF1E24]'>MANGO BAR</h2>
                <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid numquam iusto temporibus aut.</p>
            </div>
            <div>
                <div className='bg-gradient-to-b from-rose-100 to-rose-300 h-[375px] w-[80%] rounded-xl  flex justify-center mx-auto'>
                    <Image width={260} height={375} src={bar3} className='p-10'/>
                </div>
                <h2 className='text-[30px] text-center font-semibold text-[#BF1E24]'>STRAWBERRY</h2>
                <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid numquam iusto temporibus aut.</p>
            </div>
        </div>
        <div className='flex justify-center'>
            <button className='bg-white border border-[#BF1E24] text-[#BF1E24] hover:bg-[#BF1E24] hover:text-white px-18 py-3 mt-12 rounded-xl'>View More</button>
        </div>
    </div>
  )
}

export default Featured