import React from 'react'
import logo from '../../public/images/logo.png'
import footer from '../../public/images/footer.png'
import Image from 'next/image'
import { Instagram, Locate, Mail, Music, Phone, Youtube } from 'lucide-react'
import { Style_Script } from 'next/font/google'

const style_script = Style_Script({
  subsets: ['latin'],
  weight: ['400'],
})

const Footer = () => {
  return (
    <div className='bg-[#F3F3F3]'>
        <div className='p-9'>
            <h2 className="style-script text-[47px] text-[#BF1E24] text-center mb-8">Tastes like a bright summer morning!</h2>
            <div className='bg-white p-8 rounded-[20px] shadow-2xl'>
                <div>
                    <Image src={logo} height={71} width={122} alt='logo'/>
                </div>
                <div className='grid grid-cols-3 w-full'>
                  <div className='w-[100%] '>
                    <p className='text-[17px] mt-5'>Lorem ipsum dolor sit amet consectetur. Purus in in fames sit ac vitae. Curabitur scelerisque nunc mauris blandit.</p>
                    <div className='mt-10'>
                        <p className='flex gap-3'><Locate className='w-4 h-4 mt-1 text-[#BF1E24]'/><span><span className='font-semibold'>Topping Circus</span> <br />Carrer de la <br />Princesa, 12, Ciutat Vella, 08003 <br />Barcelona</span></p>
                        <p className='flex gap-3 mt-4'><Mail className='w-4 h-4 mt-1 text-[#BF1E24]'/>info@toppincircus.com</p>
                        <p className='flex gap-3 mt-4'><Phone className='w-4 h-4 mt-1 text-[#BF1E24]'/>9898989898</p>
                    </div>
                  </div>
                  <div className='w-[70%] mx-auto text-center'>
                    <div className='w-[40%] text-left mx-auto'>
                       <h2 className='text-[#BF1E24] font-semibold mb-5'>Quick Links</h2>
                        <ul className='[&>li]:mb-3'>
                            <li>Home</li>
                            <li>About us</li>
                            <li>Products</li>
                            <li>Blogs</li>
                            <li>Gallery</li>
                            <li>Contact us</li>
                        </ul>
                    </div>
                    <ul className='flex justify-start mt-[3rem] ml-4 gap-5'>
                        <Instagram className='w-8 h-8 text-[#BF1E24]'/>
                        <Music className='w-8 h-8 text-[#BF1E24]'/>
                        <Phone className='w-8 h-8 text-[#BF1E24]'/>
                        <Youtube className='w-8 h-8 text-[#BF1E24]'/>
                    </ul>
                  </div>
                  <div className='w-[100%]'>
                    <h2 className='text-[#BF1E24] font-semibold mb-5'>Company</h2>
                    <ul className='[&>li]:mb-3'>
                        <li>Terms & Conditions</li>
                        <li>Privacy Policy</li>
                        <li>Cookie Notice</li>
                    </ul>
                    <div className=' bg-white'>
                        <Image src={footer} width={452} height={250} className='mt-3 mb-[-30]'/>
                    </div>
                  </div>
                </div>
            </div>
        </div>
        <div className='bg-[#BF1E24] text-white text-center py-5'>
            <p>© 2025 Bias Radar. All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer