import React from 'react'
import Nav from './components/header/nav/nav'
import SectionHeader from './components/header/section/sectionHeader'
import './App.css'
import Section1 from './components/main/section/section1'
import Section2 from './components/main/section1/section2';
import Section3 from './components/main/secton3/section3'
import Section4 from './components/section4/section4';
import Section5 from './components/section5/section5';
import Section6 from './components/main/section6/section6';
import Section7 from './components/main/section7/section7'
import Footer from './components/footer/footer';

const App = () => {
  return (
    <div className='container'>
      <div>
        <Nav />
        <SectionHeader />
        <Section1/>
        <Section2/>
        <Section3/>
        <Section5/>
        <Section7/>
        <Section6/>
        <Section4/>
        <Footer/>
      </div>
    </div>
  )
}

export default App
