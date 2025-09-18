import React, { useState } from 'react'

function HeaderButton({searchByInpur, setSBInpur}) {
  const [searchText, setSearchText] = useState('');
  return (
        <div className="flex items-center space-x-4">
            {/* Newsletter Button replaced with search box */}
            <div className="hidden sm:flex items-center relative">
              <form action=""
                onSubmit={(e)=> {
                    e.preventDefault();
                    setSBInpur(searchByInpur)
                  }}>
                <input
                type="text"
                value={searchByInpur}
                onChange={(e)=>{ setSBInpur(e.target.value)}}
                placeholder="Search articles..."
                className="w-64 px-4 py-2 text-sm bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 pr-10"/>
              </form>
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors duration-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </div>

            {/* Login Button */}
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span className="text-white">Login</span>
            </button>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="text-foreground hover:text-emerald-600 p-2 rounded-lg hover:bg-emerald-50 transition-colors duration-200">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
        </div>
  )
}

export default HeaderButton