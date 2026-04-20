import AboutCard from '@/components/About/AboutCard';
import React from 'react'

const AboutPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/albums');
    const data = await res.json();
    console.log('AboutPage Data = ',data)

    return (
    <div>
      <h1 className='text-3xl font-semibold text-center mb-5'>About-Us</h1>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-5 px-20'>
        {
          data.slice(0, 20).map((aboutData, idx) => <AboutCard key={idx} aboutData={aboutData} />)
        }
      </div>
    </div>
  )
}

export default AboutPage
