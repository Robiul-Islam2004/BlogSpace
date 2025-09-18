import React from 'react'
import { NavLink } from "react-router-dom"

function Navber() {
    const navMenu =[
        {
            name: 'Home',
            link: '/'
        },
        {
            name: 'About',
            link: '/about'
        },
        {
            name: 'Blog',
            link: '/blog'
        },
        {
            name: 'Contact',
            link: '/contact',
        }
    ]
  return (
        <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
                {
                    navMenu.map((item)=>(
                        <NavLink
                            key={item.name}
                            to={item.link}
                            activeStyle={{
                                backgroundColor: 'bg-emerald-50'
                            }}
                                className="text-foreground hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-all duration-200 hover:bg-emerald-50 rounded-lg relative group"
                                >
                                {item.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-200 group-hover:w-full"></span>
                        </NavLink>
                    ))
                }
            </div>
        </nav>
  )
}

export default Navber