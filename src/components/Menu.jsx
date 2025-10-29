import React from 'react'
import { Link } from 'react-router-dom'

const Menu = () => {
  return (
    <div className="bg-blue-600 py-2 px-2 md:px-24">
        <div className='flex justify-between items-center bg-white p-5 rounded-lg'>
            <h3 className='text-[#ce7a0c] text-lg'><b>Billeterie App</b></h3>
            <div className='flex gap-5'>
                <Link to={'/signin'}><small>Connexion</small></Link>
                <Link to={'/signup'}><small>Inscription</small></Link>                
            </div>
        </div>
    </div>
  )
}

export default Menu
