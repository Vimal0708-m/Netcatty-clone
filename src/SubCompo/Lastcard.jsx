import React from 'react'
import { items } from './Deviceco';

const Lastcard = () => {
  return (
      <div className="flex justify-center text-sm md:text-xl lg:text-xl space-x-5 my-6">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            {item.icon}
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    );
}

export default Lastcard