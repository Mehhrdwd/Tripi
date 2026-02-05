'use client';
import React, { useState } from 'react'
import Nav from "./Nav"
import MobileNave from "./MobileNave"

const ResponsiveNav = () => {
  const [showNav,setShowNav] = useState(false);
  const handleNavShow = () => setShowNav(true);
  const handleCloseNav = () => setShowNav(false);
  return (
    <div>
        <Nav openNav={handleNavShow} />
        <MobileNave showNav={showNav} closeNav={handleCloseNav} />
    </div>
  )
}

export default ResponsiveNav