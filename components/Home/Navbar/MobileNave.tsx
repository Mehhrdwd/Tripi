import { navLinks } from "@/constant/constant"
import Link from "next/link"
import React from 'react'
import { CgClose } from "react-icons/cg"

type props = {
  showNav:boolean;
  closeNav:()=>void
}

const MobileNave = ({closeNav, showNav}:props) => {
  const navOpen = showNav? "translate-x-0" : "translate-x-[100%]";

  return (
    <div>
      {/* Overlay */}
      <div className={`fixed ${navOpen} inset-0 transform transition-all duration-500 z-[1002] bg-black opacity-70 w-full h-screen`}></div>
      {/* Nav Links */}
      <div className={`flex ${navOpen} flex-col justify-center fixed text-white h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] bg-rose-900 space-y-8 z-[1050]`}>
        {navLinks.map((link) => {
          return <Link key={link.id} href={link.url}>
            <p className="text-white w-fit text-[20px] mr-12 border-b-[1.5px] border-white pb-1 sm:text[30px]">
              {link.label}</p>
          </Link>
        })}
        {/* Close Button */}
        <CgClose onClick={closeNav} className="absolute top-[1.7rem] left-[1.8rem] sm:w-8 sm:h-8 w-6 h-6 cursor-pointer" />
      </div>

    </div>
  )
}

export default MobileNave