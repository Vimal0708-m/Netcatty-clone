import React from 'react'

const Herotext = () => {
  return (
    <>
      <section className="text-5xl md:text-6xl lg:text-7xl font-[750] mt-35">
      <span className="block text-center">SSH workspace</span>
      <span className="block text-emerald-400 text-center">
        with an agent inside
      </span>
      </section>
      <p className="text-sm md:text-xl lg:text-2xl text-center">
        A modern SSH client, SFTP browser, and terminal manager with a built-in AI agent. <br/>Native on macOS, Windows, and Linux. Open source.
      </p>
    </>
  )
}

export default Herotext