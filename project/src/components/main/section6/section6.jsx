import React from 'react'
import Button from '../../button/button'
import imgPolisos from './../../../assets/Frame (7).png'
import imgPolshakak from './../../../assets/Frame (8).png'

const Section6 = () => {
  return (
    <div className="px-4 md:px-20 py-10 overflow-x-hidden">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
        <div className="max-w-xl">
          <h2 className="text-[#211F54] text-3xl font-bold mb-4">
            Articles & resources
          </h2>
          <p className="text-[#6E7191]">
            Lobortis mattis odio leo eget mauris met aliquet semper molestie sollicitudin congue massa mauris lectus.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button text="Get a free quote" />
          <Button text="Browse articles" outline />
        </div>
      </div>

      <div className="grid grid-cols-1 md:flex gap-10">
        <div className="relative">
          <img src={imgPolisos} alt="Vacuum cleaner" className="w-[95%] h-auto rounded-lg" />
          <div className="bg-white rounded-lg p-4 shadow-md w-full max-w-[440px] mx-auto -mt-16 relative z-10">
            <h3 className="text-[#211F54] text-xl font-bold mb-2">
              8 best vacuum cleaners to clean any mess for your home in 2022
            </h3>
            <p className="text-[#6E7191] mb-3">
              Lorem ipsum dolor sit amet conse ctetur adip iscing elit justo quis odio sit sit ac port titor sit males.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#6E7191]">Jan 28, 2022</span>
              <button className="bg-[#0075FF] w-10 h-10 "></button>
            </div>
          </div>
        </div>

        <div className="relative">
          <img src={imgPolshakak} alt="Disinfecting phone" className="w-[95%] h-auto rounded-lg" />
          <div className="bg-white rounded-lg p-5 shadow-md w-full max-w-[440px] mx-auto -mt-16 relative z-10">
            <h3 className="text-[#211F54] text-xl font-bold mb-2">
              How to properly disinfect your phone and other electronics
            </h3>
            <p className="text-[#6E7191] mb-3">
              Lorem ipsum dolor sit amet conse ctetur adip iscing elit justo quis odio sit sit ac port titor sit males.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#6E7191]">Feb 1, 2022</span>
              <button className="bg-[#0075FF] w-10 h-10"></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Section6