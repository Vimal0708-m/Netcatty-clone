import React from 'react'
import Logo from '../Components/Logo'
import Product from '../SubCompo/Products'
import Resources from '../SubCompo/Resources'
import Support from '../SubCompo/Support'


const Footter = () => {
  return (
    <>
      {/*Fotter*/}
      <div className=" flex flex-col flex-start-left md:flex-row gap-10 justify-between  px-4 py-4 ">
        {/*logo*/}
        <div className="flex flex-col gap-0.5">
          <Logo/>
          <p className="text-sm">
            Modern SSH workspace for DevOps engineers.
          </p>
        </div>
        {/*product*/}
        <Product/>

        {/*Resources */}
        <Resources/>

        {/*Support */}
        <Support/>


      </div>
    </>
  )
}

export default Footter