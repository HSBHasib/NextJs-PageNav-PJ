import React from 'react'

const PostCard = ({postData}) => {
console.log("i am form postData = ",postData);
  return (
    <div>
            <li>{postData.title}</li>
    </div>
  )
}

export default PostCard
