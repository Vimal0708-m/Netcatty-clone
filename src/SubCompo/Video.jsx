import React from 'react'

const Video = () => {
  return (
    <div>
        <video
          src="src/assets/videos/hdv.mp4"  
          autoPlay
          muted
          loop
          className="max-w-6xl w-full rounded-xl shadow-md mx-auto"
        />
      </div>
  )
}

export default Video