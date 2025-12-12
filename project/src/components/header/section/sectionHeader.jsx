import React from 'react'
import Button from '../../button/button'
import img1 from './../../../assets/img1.svg'
import img2 from './../../../assets/imgPhone.svg'

const SectionHeader = () => {
  return (
    <div className='flex flex-col md:items-center md:flex-row items-center'>
      
      <div className='px-5 md:px-10 py-2 md:pr-0 text-center md:text-left'>
        <div className='text-[#211F54] text-[32px] md:text-[50px] font-bold leading-tight'>
          Quality cleaning<br/>for your home
        </div>

        <div className='text-[#6E7191] mt-4'>
          Condimentum mauris sit cursus amet id non neque pharetra nulla ornare sed facilisis senectus dapibus nibh ultrices eget suscipit aliquet et nulla magna lacus penatibus.
        </div>

        <div className='flex justify-center text-center md:justify-start items-center mt-6 gap-3'>
          <Button text="Get a free quote" />
          <img className='w-40 md:w-60' src={img2} alt="" />
        </div>
      </div>

      <div className='mt-8 md:mt-0 flex justify-center md:justify-end w-full'>
        <img className='w-[300px] md:w-[600px]' src={img1} alt="" />
      </div>

    </div>
  )
}

export default SectionHeader