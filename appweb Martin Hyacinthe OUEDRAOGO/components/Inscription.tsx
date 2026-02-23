"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Inscription() {

  const router = useRouter()

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    password: "",
    confirmPassword: ""
  })

  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.")
      return
    }

    if (formData.password.length < 6) {
      setError("Le mot de passe doit contenir au minimum 6 caractères.")
      return
    }

    setError("")

    // Ici tu peux connecter ton backend plus tard
    console.log("Utilisateur inscrit :", formData)

    router.push("/connexion")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body space-y-5">

          <h1 className="text-2xl font-bold text-center text-primary">
            Inscription
          </h1>

          {error && (
            <div className="alert alert-error text-sm">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>

            <div>
              <label className="label">Nom</label>
              <input
                type="text"
                name="nom"
                placeholder="Votre nom"
                className="input input-bordered w-full"
                required
                maxLength={50}   // Maximum 50 caractères
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                placeholder="exemple@email.com"
                className="input input-bordered w-full"
                required
                maxLength={100}  // Maximum 100 caractères
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">Mot de passe</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="input input-bordered w-full"
                required
                minLength={6}
                maxLength={30}   // Maximum 30 caractères
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">Confirmer mot de passe</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                className="input input-bordered w-full"
                required
                minLength={6}
                maxLength={30}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              S’inscrire
            </button>

          </form>

          <p className="text-sm text-center">
            Déjà un compte ?
            <Link href="/connexion" className="link link-primary ml-1">
              Se connecter
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}
