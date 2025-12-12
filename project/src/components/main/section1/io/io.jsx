import React from 'react'

const Io = ({ text, img, text1 }) => {
    return (
        <div className='flex items-center gap-2'>
            <div>
                <img className='w-[60px]' src={img} alt="" />
            </div>
            <div>
                <div>{text}</div>
                <div className='font-bold text-[#211F54]'>{text1}</div>
            </div>
        </div>
    )
}

export default Io
