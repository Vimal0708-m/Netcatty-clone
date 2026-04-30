import React from 'react'
import Captext from '../SubCompo/Captext'

const Capabilities = () => {
  return (
    <div className='mx-auto max-w-7xl px-6 mt-6'>
      <p className='text-emerald-400 uppercase'>Capabilities</p>
      <h2 className="text-4xl md:text-5xl lg:text-6xl">
        One workspace for every SSH task.
      </h2>
      <p className="text-sm md:text-xl lg:text-2xl mt-3.5">
        Every tool you'd open ten tabs for — one window, one keyboard.
      </p>
      <Captext/>
    </div>
  )
}

export default Capabilities