"use client"

import React from "react"
import { FaInstagram, FaYoutube, FaFacebook, FaLinkedin } from "react-icons/fa"

export default function Contact() {
  return (
    <div className="bg-base-200 py-16 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">

        {/* ================= LEFT SIDE ================= */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Contactez-nous</h2>
          <p className="opacity-70 mb-6">
            Vous avez une question ou une suggestion ? Écrivez-nous !
          </p>

          {/* Social Icons */}
          <div className="flex gap-6 text-3xl mb-8">
            <a href="#" className="text-pink-500 hover:scale-110 transition">
              <FaInstagram />
            </a>
            <a href="#" className="text-red-600 hover:scale-110 transition">
              <FaYoutube />
            </a>
            <a href="#" className="text-blue-600 hover:scale-110 transition">
              <FaFacebook />
            </a>
            <a href="#" className="text-blue-800 hover:scale-110 transition">
              <FaLinkedin />
            </a>
          </div>

          {/* Newsletter */}
          <div className="card bg-base-100 shadow-md p-6">
            <h3 className="font-bold text-lg mb-3">
              📩 Newsletter
            </h3>
            <p className="text-sm opacity-70 mb-4">
              Recevez nos dernières actualités directement par email.
            </p>

            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="input input-bordered w-full"
              />
              <button className="btn btn-primary">
                S'inscrire
              </button>
            </div>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="card bg-base-100 shadow-xl p-8">
          <h3 className="text-xl font-bold mb-6">Envoyer un message</h3>

          <form className="space-y-4">

            <div>
              <label className="label">
                <span className="label-text">Nom</span>
              </label>
              <input
                type="text"
                placeholder="Votre nom"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                placeholder="Votre email"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Message</span>
              </label>
              <textarea
                className="textarea textarea-bordered w-full"
                placeholder="Votre message..."
                rows={4}
              ></textarea>
            </div>

            <button className="btn btn-primary w-full">
              Envoyer
            </button>

          </form>
        </div>

      </div>
    </div>
  )
}