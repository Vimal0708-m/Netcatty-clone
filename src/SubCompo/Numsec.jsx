import React from 'react'


const Numsec = () => {
  const items = [
    { num: 3, text: "Agents Support" },
    { num: 50, text: "Themes" },
    { num: 3, text: "Platform" },
    { num: 0, text: "Telementry" },
  ]

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {items.map((item, index) => (
          <div key={index} className=" text-center border border-gray-300 rounded-lg p-6">
            <h2 className="text-2xl font-bold">{item.num}+</h2>
            <p className="text-gray-600">{item.text}</p>
          </div>
        ))}
      </div>
    
    </div>
  )
}

export default Numsec