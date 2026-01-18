"use client"
import { useRouter } from "next/navigation"

function Logout() {
  
  const router = useRouter()

  const handleLogout = () => {
    try {
      localStorage.removeItem("user")
      router.push("/")
    } catch (error: any) {
      console.error("Erreur lors de la déconnexion :", error.message)
    } 
  }

  return (
    <div>
      <button onClick={handleLogout}>
        Déconnexion
      </button>
    </div>
  )
}

export default Logout