import React from 'react'
import Headers from '../UI/Headers'
import { Outlet } from 'react-router-dom'
import Footers from '../UI/Footers'

function AppLayout() {
  return (
    <div>
      <Headers/>
      <Outlet/>
      <Footers/>
    </div>
  )
}

export default AppLayout
