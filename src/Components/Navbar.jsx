import React from 'react'
import { NavLink } from 'react-router-dom'
const Navbar = () => {
  return (
     <nav className='flex justify-between bg-gray-600 text-white py-2 h-14 '>
        <div className="logo">
          <span className='font-bold text-xl mx-8'>Todo App</span>
        </div>
<ul className='flex gap-8 mx-9 cursor-pointer hover:font-bold transition all'>
  <NavLink to='/' >Home</NavLink>
  <NavLink to='/about'>About</NavLink>
  <NavLink to='/contact' >Contact us</NavLink>
  
</ul>
      </nav>
  )
}

export default Navbar
