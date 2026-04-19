import React from 'react'

const PostPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/photos');
    const data = res.json();
    console.log('Page data = ', data);
  return (
    <div>
      <h1>hi i am page section</h1>
    </div>
  )
}

export default PostPage
