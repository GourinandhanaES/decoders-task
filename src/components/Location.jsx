import Image from 'next/image'
import React from 'react'
import image1 from '../../public/images/location.png'
import image2 from '../../public/images/spain.png'
import { Clock, MapPin } from 'lucide-react'

const Location = () => {
  return (
    <div className='p-12 bg-[#BF1E24]/6'>
      <div className="relative inline-block">
          <p className="absolute left-1/2 top-7 text-[#BF1E24] bg-white/30 backdrop-blur-sm px-2  rounded-[8px] text-white text-[13px] text-center border border-white/40 -rotate-18">Find Now!</p>
          <h2 className="text-[57px] font-bold text-left text-[#BF1E24]">FIND US NEAR YOU</h2>
      </div>
      <p className='mb-8 mt-8 text-[20px] max-w-5xl'>Visit any of our scoop shops and enjoy your favorite flavors fresh, creamy, and straight from the churn. We’re growing fast — and there’s always a sweet spot close to you!</p>
      <div className='max-w-7xl mx-auto'>
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
           <div className='bg-white shadow-xl px-8 py-8 h-[345px] rounded-[20px]'>
            <div className='border border-red-400 rounded-2xl w-12 h-12 flex justify-center items-center'>
              <Image src={image2} className='rounded-2xl w-10 h-10'/>
            </div>
              <h2 className='text-[#BF1E24] font-semibold mt-3'>Gofres i Crepes</h2>
              <p className='leading-tight mt-2'>Carrer de la <br />Boqueria, 16, Ciutat Vella, 08002 <br />Barcelona</p>
              <button className='bg-gray-200 text-black mt-3 p-1 w-40 flex rounded-xl gap-2'><Clock className='w-4 mt-1 h-4'/> 11:00 to 00:00</button>
              <div>
                <button className='border border-[#BF1E24] gap-3 text-[#BF1E24] mt-8 w-full rounded-md flex p-2'><MapPin/> View Google Map</button>
              </div>
           </div>
           <div className='bg-white shadow-xl px-8 py-8 h-[345px] rounded-[20px]'>
              <div className='border border-red-400 rounded-2xl w-12 h-12 flex justify-center items-center'>
              <Image src={image2} className='rounded-2xl w-10 h-10'/>
            </div>
              <h2 className='text-[#BF1E24] font-semibold mt-3'>Gofres i Crepes</h2>
              <p className='leading-tight mt-2'>Carrer de la <br />Boqueria, 16, Ciutat Vella, 08002 <br />Barcelona</p>
              <button className='bg-gray-200 text-black mt-3 p-1 w-40 flex rounded-xl gap-2'><Clock className='w-4 mt-1 h-4'/> 11:00 to 00:00</button>
              <div>
                <button className='border border-[#BF1E24] text-[#BF1E24] gap-3 mt-8 w-full rounded-md flex p-2'><MapPin/> View Google Map</button>
              </div>
           </div>
           <div className='bg-white shadow-xl px-8 py-8 h-[345px] rounded-[20px]'>
              <div className='border border-red-400 rounded-2xl w-12 h-12 flex justify-center items-center'>
              <Image src={image2} className='rounded-2xl w-10 h-10'/>
            </div>
              <h2 className='text-[#BF1E24] font-semibold mt-3'>Gofres i Crepes</h2>
              <p className='leading-tight mt-2'>Carrer de la <br />Boqueria, 16, Ciutat Vella, 08002 <br />Barcelona</p>
              <button className='bg-gray-200 text-black mt-3 p-1 w-40 flex rounded-xl gap-2'><Clock className='w-4 mt-1 h-4'/> 11:00 to 00:00</button>
              <div>
                <button className='border border-[#BF1E24] text-[#BF1E24] gap-3 mt-8 w-full rounded-md flex p-2'><MapPin/> View Google Map</button>
              </div>
           </div>
           <div className='bg-white shadow-xl px-8 py-8 h-[345px] rounded-[20px]'>
              <div className='border border-red-400 rounded-2xl w-12 h-12 flex justify-center items-center'>
              <Image src={image2} className='rounded-2xl w-10 h-10'/>
            </div>
              <h2 className='text-[#BF1E24] font-semibold mt-3'>Gofres i Crepes</h2>
              <p className='leading-tight mt-2'>Carrer de la <br />Boqueria, 16, Ciutat Vella, 08002 <br />Barcelona</p>
              <button className='bg-gray-200 text-black mt-3 p-1 w-40 flex rounded-xl gap-2'><Clock className='w-4 mt-1 h-4'/> 11:00 to 00:00</button>
              <div>
                <button className='border border-[#BF1E24] gap-3 text-[#BF1E24] mt-8 w-full rounded-md flex p-2'><MapPin/> View Google Map</button>
              </div>
           </div>
        </div>
        <div className=''>
          <Image src={image1} width={500} height={500} className='rounded-[20px] w-full'/>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Location