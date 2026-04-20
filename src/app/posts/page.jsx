import PostCard from '@/components/Post/PostCard';
import React from 'react'

const PostPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/photos');
    const data = await res.json();
    console.log('Page data = ', data);
  return (
    <div className='space-y-8'>
      <h1 className='text-center text-3xl font-semibold '>Hi i am page section</h1>
      <div className='px-20 space-y-4'>
        <ol className='list-decimal'>
          {

              data.slice(1,11).map((postData, idx) => <PostCard key={idx} postData={postData} />)
          }
        </ol>
      </div>
    </div>
  )
}

export default PostPage
