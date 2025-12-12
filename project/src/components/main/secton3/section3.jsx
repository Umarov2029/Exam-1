import React from 'react'
import Article from './../section/article/article'
import img1 from './../../../assets/cardImg.svg'
import img2 from './../../../assets/cardImg2.svg'
import img3 from './../../../assets/cardImg3.svg'
import Button from '../../button/button'

const Section3 = () => {
    return (
        <section className="mt-10 px-4 md:px-20">
            <div className='flex flex-col text-center md:flex md:justify-between md:px-10 py-2'>
                <div className='flex flex-col text-[25px] text-[#211F54] font-bold'>
                    Take a look at our professional services
                </div>
                <Button text="Explore services" />
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-[40px] md:gap-[100px]">

                <div className="border border-black p-4 rounded-md">
                    <Article
                        text="House cleaning"
                        text1="Lorem ipsum dolor sit amet consecte tur adipiscing elit semper dalaracc lacus vel facilisis volutpat est."
                        img={img1}
                    />
                </div>

                <div className="border border-black p-4 rounded-md">
                    <Article
                        text="Office cleaning"
                        text1="Lorem ipsum dolor sit amet consecte tur adipiscing elit semper dalaracc lacus vel facilisis volutpat est."
                        img={img2}
                    />
                </div>

                <div className="border border-black p-4 rounded-md">
                    <Article
                        text="Industrial cleaning"
                        text1="Lorem ipsum dolor sit amet consecte tur adipiscing elit semper dalaracc lacus vel facilisis volutpat est."
                        img={img3}
                    />
                </div>

            </div>
            
        </section>
    )
}

export default Section3