"use client"

import React from "react"

const etudiants = [
  {
    id: 1,
    nom: "Martin Ouédraogo",
    filiere: "Informatique",
    ecole: "Université Joseph Ki-Zerbo",
    note: 16,
    orientation: "Génie Logiciel",
    photo: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    nom: "Awa Traoré",
    filiere: "Mathématiques",
    ecole: "Université Nazi Boni",
    note: 14,
    orientation: "Data Science",
    photo: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    id: 3,
    nom: "Issa Diallo",
    filiere: "Réseaux & Télécom",
    ecole: "ESTPO",
    note: 12,
    orientation: "Cybersécurité",
    photo: "https://randomuser.me/api/portraits/men/75.jpg"
  }
]

export default function ListeEtudiant() {
  return (
    <div className="max-w-4xl mx-auto mt-6">
      <ul className="list bg-base-100 rounded-box shadow-lg">

        <li className="p-4 pb-2 text-lg font-bold tracking-wide">
          Liste des Étudiants
        </li>

        {etudiants.map((etudiant, index) => (
          <li key={etudiant.id} className="list-row items-center">

            {/* Numéro */}
            <div className="text-2xl font-bold opacity-40 tabular-nums">
              {index + 1}
            </div>

            {/* Photo */}
            <div>
              <img
                src={etudiant.photo}
                alt={etudiant.nom}
                className="w-14 h-14 rounded-full object-cover border-2 border-primary shadow-md"
              />
            </div>

            {/* Infos */}
            <div className="list-col-grow ml-4">
              <div className="font-bold text-lg">
                {etudiant.nom}
              </div>

              <div className="text-sm opacity-70">
                Filière : {etudiant.filiere}
              </div>

              <div className="text-sm opacity-70">
                École : {etudiant.ecole}
              </div>

              <div className="text-sm opacity-70">
                Orientation : {etudiant.orientation}
              </div>
            </div>

            {/* Note */}
            <div className="badge badge-primary text-white text-sm px-3 py-2">
              {etudiant.note}/20
            </div>

          </li>
        ))}

      </ul>
    </div>
  )
}