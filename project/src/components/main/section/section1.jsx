import React from 'react'
import Article from './article/article'
import img1 from './../../../assets/imgCard.svg'
import img2 from './../../../assets/imgCard1.svg'
import img3 from './../../../assets/imgCard2.svg'

const Section1 = () => {
    return (
        <div>
            <div className='text-[30px] text-[#211F54] font-bold text-center'>
                How our service works?
            </div>

            <div className='text-[#6E7191] text-center px-4 md:px-96'>
                Sagittis nibh scelerisque vitae eget vulputate sem elementum sed neque nisi felis non ultrices massa id egestas quam velit pretium nu.
            </div>

            <div className='flex flex-col md:flex-row items-center justify-center gap-[40px] md:gap-[100px] px-4 md:px-20 mt-10'>
                <Article
                    text='1. Schedule online'
                    text1='Sagittis nibh scelerisque vitae egetolment vulputate sem elementum sed n.'
                    img={img1}
                />
                <Article
                    text='2. Pay online easily'
                    text1='Vitae ut accumsan blandit ullamcorperolm suscipit dui gravida amet at nunc.'
                    img={img2}
                />
                <Article
                    text='3. Get your house cleaned'
                    text1='Nunc maecenas sollicitudin metus tellus mattis sed porttitor cursus eleifend.'
                    img={img3}
                />
            </div>
        </div>
    )
}

export default Section1