import React from 'react'

const AboutCard = ({aboutData}) => {
    console.log("aboutData = ", aboutData)
  return (
    <div className=' border-2 rounded-xl border-gray-400 px-4 py-1'>
      <h1>My id: {aboutData.userId}</h1>
      <p>Title: {aboutData.title}</p>
    </div>
  )
}

export default AboutCard
