import React from 'react'

const Article = ({img,text,text1}) => {
  return (
    <div>
      <div className='w-[300px] text-center'>
        <img className='ml-[30px]' src={img} alt="" />
        <div className='text-[#211F54] text-[20px] font-bold '>{text}</div>
        <div className='text-[#6E7191]'>{text1}</div>
      </div>
    </div>
  )
}

export default Article
