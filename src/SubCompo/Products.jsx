import React from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
  const Product=[
  {name:'Features',path:'/'},
  {name:'Agents' ,path:'/agents'},
  {name:'Release Notes' ,path:'/Release_notes'}

]
  return (
    <ul className="flex flex-col justify-between gap-1 text-white">
                  <h2 className="text-sm ">
                    Products
                  </h2>
                  {Product.map((menu) => (
                    <li key={menu.name}>
                      <Link to={menu.path}>{menu.name}</Link>
                    </li>
                  ))}
        </ul>
  )
}

export default Products