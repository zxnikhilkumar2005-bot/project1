import Link from 'next/link'
import React from 'react'

const MainNav = () => {
  return (
    <div className='w-full h-16 bg-gray-800 text-white flex items-center justify-center gap-4'>
      <Link href={'/mainlayout/home'} > Home </Link>
      <Link href={'/mainlayout/about'} > About </Link>
      <Link href={'/mainlayout/contact'} > Contact </Link>
      <Link href={'/mainlayout/products'} > products </Link>
    </div>
  )
}

export default MainNav
