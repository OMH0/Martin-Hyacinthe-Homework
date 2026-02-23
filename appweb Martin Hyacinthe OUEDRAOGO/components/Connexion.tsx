"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function Connexion() {

  const router = useRouter()

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  // const [error, setError] = useState("")

  // const handleChange = (e) => {
  //   const { name, value } = e.target
  //   setFormData({ ...formData, [name]: value })
  // }

  // const handleSubmit = (e) => {
  //   e.preventDefault()

  //   if (!formData.email || !formData.password) {
  //     setError("Tous les champs sont obligatoires.")
  //     return
  //   }

  //   if (formData.password.length < 6) {
  //     setError("Mot de passe incorrect.")
  //     return
  //   }

  //   setError("")

  //   // 👉 Ici tu connecteras ton backend plus tard
  //   console.log("Connexion :", formData)

  //   router.push("/HomePage")
 // }
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    
    sessionStorage.setItem("isAuthenticated", "true");
    router.push("/HomePage");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body space-y-5">

          <h1 className="text-2xl font-bold text-center text-primary">
            Connexion
          </h1>

          {/* {error && (
            <div className="alert alert-error text-sm">
              {error} */}
            {/* </div>
          )} */}

          <form className="space-y-4" onSubmit={handleSubmit}>

            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="exemple@email.com"
                className="input input-bordered w-full"
                required
                maxLength={100}
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Mot de passe</span>
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input input-bordered w-full"
                required
                minLength={6}
                maxLength={30}
              />
            </div>

            <button type="submit" className="btn btn-primary w-full">
              Se connecter
            </button>

          </form>

          <p className="text-sm text-center">
            Pas encore de compte ?
            <Link href="/inscription" className="link link-primary ml-1">
              S’inscrire
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}
