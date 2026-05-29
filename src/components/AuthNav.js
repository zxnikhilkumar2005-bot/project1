import Link from "next/link";
import React from 'react'

const AuthNav = () => {
  return (
    <div>
      <div className='w-full h-16 bg-gray-800 text-white flex items-center justify-center gap-4'>
        <Link href="/authlayout/login">Login</Link>
        <Link href="/authlayout/register">Register</Link>
         </div>
    </div>
  )
}

export default AuthNav
