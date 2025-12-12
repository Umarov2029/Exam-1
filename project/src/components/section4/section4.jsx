import React from 'react'
import Button from '../button/button'
import Section1 from '../main/section/section1'

const Section4 = () => {
    return (
        <section className="flex flex-col md:flex-row justify-between items-start px-6 md:px-20 py-10 bg-white gap-10">
            
            <div className="md:w-1/2 space-y-6">
                <h2 className="text-[32px] font-bold text-[#211F54]">
                    Request a free cleaning quote today
                </h2>
                <p className="text-[#6E7191]">
                    In dignissim euismod pretium amet enim a eu nam ut urna accumsan pellentesque lacus duis pharetra eutortor.
                </p>
                <div className="text-[#211F54] font-semibold">
                    CALL US NOW
                </div>
                <div className="text-[20px] font-bold text-[#0075FF]">
                    (414) 567 - 2109
                </div>
                <h3 className="text-[#211F54] font-bold text-[20px] mt-6">
                    Not convinced yet?
                </h3>
                <p className="text-[#6E7191]">
                    Massa bibendum consectetur maurisid gravida purus, dolor dui amet morbi non nunc urna purus diam.
                </p>
                <Button text="Browse our packages"/>
            </div>

            <div className="md:w-1/2 space-y-4 bg-[#F7F9FC] p-6 rounded-lg shadow-md">
                <input type="text" placeholder="Full name" className="w-full p-3 border rounded-md" />
                <input type="tel" placeholder="Phone number" className="w-full p-3 border rounded-md" />
                <input type="text" placeholder="Address" className="w-full p-3 border rounded-md" />
                <input type="email" placeholder="Email" className="w-full p-3 border rounded-md" />
                <input type="text" placeholder="Requested service" className="w-full p-3 border rounded-md" />
                <input type="date" placeholder="Day of service" className="w-full p-3 border rounded-md" />
                <textarea placeholder="Add a note" className="w-full p-3 border rounded-md h-24 resize-none" />
                <Button text="Submit message"/>
            </div>

        </section>
    )
}

export default Section4