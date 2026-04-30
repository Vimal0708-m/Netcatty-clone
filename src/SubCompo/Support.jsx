import React from 'react'
import { Link } from 'react-router-dom'

const Support = () => {
  const Support=[
  {name:'Issues',path:'/'},
  {name:'Ko-fi' ,path:'/Ko-fi'}
  ]
  return (
    <ul className="flex flex-col justify-between gap-1 text-white">
                  <h2 className="text-sm ">
                    Support
                  </h2>
                  {Support.map((menu) => (
                    <li key={menu.name}>
                      <Link to={menu.path}>{menu.name}</Link>
                    </li>
                  ))}
        </ul>
  )
}

export default Support