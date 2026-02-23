"use client"

import React from "react"
import ListeEtudiant from "@/components/ListeEtudiant"
import { Image } from "@/components/Image"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-100 space-y-8">
      
      {/* Image centrée */}
      <div className="w-full flex justify-center">
        <Image />
      </div>

      {/* Liste */}
      <div className="w-full max-w-4xl">
        <ListeEtudiant />
      </div>

    </div>
  )
}