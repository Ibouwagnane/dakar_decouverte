// Ajoute à la liste les lieux proposés via proposer.html (enregistrés dans le navigateur)
(function () {
  const grille = document.querySelector("#places-grid");
  if (!grille) return;

  let lieux = [];
  try {
    lieux = JSON.parse(localStorage.getItem("lieuxProposes") || "[]");
  } catch (e) {
    lieux = [];
  }

  // Classes complètes écrites en toutes lettres pour que Tailwind les détecte
  const couleurs = {
    "Culture": "bg-amber-400",
    "Nature": "bg-emerald-400",
    "Loisirs": "bg-sky-400"
  };

  function creer(balise, classes, texte) {
    const el = document.createElement(balise);
    if (classes) el.className = classes;
    if (texte) el.textContent = texte;
    return el;
  }

  lieux.forEach((lieu) => {
    const carte = creer("article", "place-card flex flex-col overflow-hidden rounded-xl bg-white shadow-md");
    carte.dataset.name = lieu.nom + " " + lieu.adresse + " " + lieu.categorie;
    carte.dataset.category = lieu.categorie.toLowerCase();

    // Image (ou bloc de couleur si aucune image n'est fournie ou si elle ne charge pas)
    const haut = creer("div", "relative h-48 overflow-hidden bg-teal-800");
    if (lieu.image) {
      const img = creer("img", "h-full w-full object-cover");
      img.alt = lieu.nom;
      img.onerror = () => { img.hidden = true; };
      img.src = lieu.image;
      haut.appendChild(img);
    }
    haut.appendChild(creer("span", "absolute bottom-4 left-4 rounded px-2 py-1 text-sm font-semibold text-teal-950 " + (couleurs[lieu.categorie] || "bg-white"), lieu.categorie));
    haut.appendChild(creer("span", "absolute right-4 top-4 rounded bg-teal-950 px-2 py-1 text-xs font-semibold text-white", "Nouveau"));
    carte.appendChild(haut);

    // Texte
    const corps = creer("div", "flex flex-1 flex-col p-5");
    corps.appendChild(creer("h2", "text-xl font-bold", lieu.nom));
    corps.appendChild(creer("p", "text-sm text-slate-500", lieu.adresse));
    corps.appendChild(creer("p", "mt-3 flex-1 leading-relaxed text-slate-600", lieu.description));
    const lien = creer("a", "mt-5 inline-block rounded-lg bg-teal-800 px-4 py-2 text-center font-semibold text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500", "Voir la fiche");
    lien.href = "fiche.html?lieu=" + encodeURIComponent(lieu.cle);
    corps.appendChild(lien);
    carte.appendChild(corps);

    grille.appendChild(carte);
  });

  // Mise à jour du compteur de la page
  const compteur = document.querySelector("#results-count");
  if (compteur) {
    const total = grille.querySelectorAll(".place-card").length;
    compteur.textContent = total + (total > 1 ? " lieux affichés" : " lieu affiché");
  }
})();