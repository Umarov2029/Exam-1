import React from 'react'
import Io from './io/io'
import icon from './../../../assets/icon.svg'
import icon1 from './../../../assets/icon1.svg'
import icon2 from './../../../assets/icon2.svg'
import videoImg from './../../../assets/videoImg.svg'

const Section2 = () => {
  return (
    <div>
      <section className="mt-20 text-center">
        <h2 className="font-bold text-2xl text-[#211F54]">
          Our cleaning services have<br />no comparison
        </h2>

        <p className="px-5 md:px-[30%] mt-4">
          Lobortis mattis odio leo eget mauris met aliquet semper molestie sollicitudin
          congue massa mauris lectus vitae cras viverra gravida sapien.
        </p>

        <div className="flex flex-col md:flex-row gap-5 items-center justify-center mt-10">
          <Io text1="3,480+" text="Clients" img={icon1} />
          <Io text1="12,540+" text="Jobs done" img={icon2} />
          <Io text1="100+" text="Employees" img={icon} />
        </div>

        <div className="flex justify-center mt-10 mx-2">
          <img src={videoImg} alt="Video preview" className="max-w-full" />
        </div>
      </section>
    </div>
  )
}

export default Section2