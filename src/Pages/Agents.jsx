import React from 'react'
import Agenticon from '../SubCompo/Agenticon'

const Agents  = () => {
  return (
    <div className='mx-auto max-w-7xl px-6 mt-6'>
      <p className='text-emerald-400 uppercase'>Agents</p>
      <h2 className="text-4xl md:text-5xl lg:text-6xl">
        Any agent. One terminal.
      </h2>
      <p className="text-sm md:text-xl lg:text-2xl mt-3.5">
        Netcatty is agent-agnostic. Drive your sessions with Catty, Claude Code, or Codex CLI — switch at any time.
      </p>
      <Agenticon/>
    </div>
    
  )
}

export default Agents 