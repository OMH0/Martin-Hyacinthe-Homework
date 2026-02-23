"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const pathname = usePathname()

  if (pathname === "/") return null

  return (
    <div className="navbar bg-primary text-white px-6">
      <div className="flex-1">
        <Link href="/main" className="btn btn-ghost text-white text-xl">
          2iE
        </Link>
      </div>

      <div className="flex gap-4">
        <Link href="/HomePage" className="btn btn-ghost text-white">Home</Link>
        <Link href="/Connexion" className="btn btn-ghost text-white">Connexion</Link>
        <Link href="/Inscription" className="btn btn-ghost text-white">Inscription</Link>
        <Link href="/Contacts" className="btn btn-ghost text-white">Contacts</Link>
        <Link href="/Apropos" className="btn btn-ghost text-white">A propos</Link>
      </div>
    </div>
  )
}
