import React from 'react'
import Button from '../button/button'
import home from './../../assets/home.svg'

const Section5 = () => {
    return (
        <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10 gap-10 bg-white">
            <div>
                <img src={home} alt="" />
            </div>
            <div className="md:w-1/2 space-y-6">
                <h2 className="text-[32px] font-bold text-[#211F54]">
                    We cover all areas of your home or office
                </h2>
                <p className="text-[#6E7191]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                </p>
                <div className="flex gap-20 text-[#211F54] font-medium">
                    <div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Bathrooms</div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Kitchens</div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Living Rooms</div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Carpets</div>
                    </div>
                    <div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Bedrooms</div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Offices</div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Businesses</div>
                        <br/><div><button className='bg-[#EDF5FF] rounded-3xl text-[#0075FF] px-1.5 text-[20px]'>✓</button> Windows</div>
                    </div>
                </div>
                <Button text=" Get a free quote" />
            </div>
        </section>
    )
}

export default Section5