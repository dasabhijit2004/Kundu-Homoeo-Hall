import React from 'react'

const Footer = () => {
  return (
    <div className='w-full text-red-500'>
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* LEFT */}
        <p className="text-sm text-center sm:text-left">
          © {new Date().getFullYear()} Kundu Homoeo Hall. All rights reserved.
        </p>

        {/* RIGHT */}
        <p className="text-sm text-center sm:text-right">
          Designed with care for better health
        </p>
      </div>
    </div>
  )
}

export default Footer