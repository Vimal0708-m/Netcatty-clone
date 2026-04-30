import React from 'react'
import Workflocard from '../SubCompo/Workflocard'

const Workflow = () => {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6 py-12 space-y-5">
      <p className="text-emerald-600 uppercase tracking-wide text-sm">
        Workflow
      </p>

      <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
        Connect, ask, execute, verify.
      </h2>

      <p className="text-base md:text-xl lg:text-2xl text-gray-600 max-w-2xl">
        Four moves from a fresh terminal to a solved incident.
      </p>
    </div>
    <Workflocard/>
    </>
  )
}

export default Workflow