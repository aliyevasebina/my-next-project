import LoginRegister from '@/Components/loginRegister/auth'
import React from 'react'
import "@/app/pages/menu/menu.css"

const page = () => {
  return (
    <div>
    <div className="page-heading">
      <h1>Register</h1>
    </div>


      <LoginRegister name = {"Register"}/>
    </div>
  )
}

export default page
