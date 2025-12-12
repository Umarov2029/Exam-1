import React, { useState } from 'react'
import Button from '../../button/button'
import imglogo from './../../../assets/Logo.svg'

const Nav = () => {
    return (
        <div className="shadow-sm">
            <nav className='flex items-center justify-between px-5 md:px-10 py-5'>

                <div className='flex items-center gap-30'>
                    <img src={imglogo} alt="logo" />

                    <button className='md:hidden text-3xl'>☰</button>
                </div>

                <div className='hidden md:flex items-center gap-10'>
                    <div className='text-gray-600 flex items-center gap-7'>
                        <div>Home</div>
                        <div>About</div>
                        <div>Services</div>
                        <div>Pages</div>
                        <div>Contact</div>
                    </div>

                    <div className='flex items-center gap-10'>
                        <div>Cart ( 0 )</div>
                        <Button text="Get a free quote" />
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Nav