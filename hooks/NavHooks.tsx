"use client"

import NavBar from "@/components/NavBar"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

function NavHooks({children}:{ children : React.ReactNode}) {
    
    const path = usePathname()

    const pathAuthorisé = ["/about","/contact","/dashboard"]
    const [show,setShow] = useState(false)


    useEffect(()=> {
        const autorise = pathAuthorisé.find(item => item.toLowerCase() === path.toLowerCase())
        if(autorise) {
             setShow(true)
        } else {
            return setShow(false)
        }
    },[path])
  return (
    <div>
      {show && <NavBar/>}
      {children}
    </div>
  )
}

export default NavHooks
