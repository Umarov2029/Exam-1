import React from 'react'
import Button from './../../button/button'
import home from './../../../assets/IMAGE (18).png'

const Section7 = () => {
    return (
        <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 gap-10 bg-white">
            <div className="md:w-1/2 space-y-6">
                <h2 className="text-[32px] font-bold text-[#211F54]">
                    What makes us different?
                </h2>
                <p className="text-[#6E7191]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                </p>
                <p className="text-[#6E7191] text-[12px]">
                    Sed ut perspiciatis unde omnis iste natus error sit atem accusantium doloremque laudantiu sed ut.
                </p>
                <div className='text-[50px] font-bold'>10<span className='text-[#0075FF]'>+</span> 5k <span className='text-[#0075FF]'>+</span> 20k<span className='text-[#0075FF]'>+</span></div>
                <div className='flex gap-17 text-[#6E7191] font-bold'>
                    <div>Years</div>
                    <div>Clients</div>
                    <div>Jobs done</div>
                </div>
                <Button text=" Get a free quote" />
            </div>
            <div>
                <img src={home} alt="" />
            </div>
        </section>
    )
}

export default Section7