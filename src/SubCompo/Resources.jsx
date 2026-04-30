import React from 'react'
import { Link } from 'react-router-dom'

const Resources = () => {
  const Resources=[
  {name:'GitHub',path:'/'},
  {name:'Docs' ,path:'/docs'},

]
  return (
    <ul className="flex flex-col justify-between gap-1 text-white">
                  <h2 className="text-sm ">
                    Resources
                  </h2>
                  {Resources.map((menu) => (
                    <li key={menu.name}>
                      <Link to={menu.path}>{menu.name}</Link>
                    </li>
                  ))}
        </ul>
  )
}

export default Resources