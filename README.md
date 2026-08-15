# Ludothèque de Moutier - page d'accueil refondue

Page unique en HTML/CSS/JS natif, sans dépendance ni étape de build.
Il suffit d'ouvrir `index.html`, ou de déposer le dossier tel quel sur
l'hébergement.

## Contenu du dossier

```
index.html              La page complète (sprite d'icônes intégré)
assets/css/styles.css   Toute la mise en forme, thème clair et thème sombre
assets/css/fonts.css    Déclarations @font-face locales
assets/fonts/           Fredoka et Outfit en woff2 (SIL Open Font License)
assets/icons/           Icônes Phosphor d'origine, source du sprite intégré
assets/img/             Photographies (Unsplash, licence libre)
assets/js/script.js     Menu mobile, en-tête compact, apparitions, statut horaire
```

## Ce que fait le script

- **Statut « ouvert / fermé » en direct.** Les horaires sont dans la constante
  `HORAIRES` de `assets/js/script.js` (clé = jour de la semaine, valeurs en
  minutes depuis minuit). C'est le seul endroit à modifier si les horaires
  changent, mais il faut aussi mettre à jour le tableau visible dans
  `index.html` et le bloc `application/ld+json` du `<head>`.
- **Ligne du jour surlignée** dans le tableau des horaires.
- **Menu mobile** sous 900 px, fermeture au clic sur un lien et à la touche
  Échap.
- **En-tête compact** dès que le hero est dépassé, via `IntersectionObserver`
  (aucun écouteur de défilement).
- **Apparitions au défilement** en cascade. Tout est désactivé si le visiteur a
  demandé un mouvement réduit, et rien ne disparaît si JavaScript est coupé.

## Système visuel

- Rouge `#C42E14` : couleur d'action, réservée aux boutons, liens et accents.
- Jaune `#FFC23C` et orange `#F5822B` : surfaces et décor uniquement.
- Rayons : boutons en pilule, cartes 22 px, petits éléments 14 px.
- Thème sombre chaud déclenché par `prefers-color-scheme`. Les contrastes ont
  été vérifiés dans les deux thèmes, tous au-dessus du seuil WCAG AA.

## À confirmer avec le comité avant mise en ligne

1. **Période de validité des tarifs.** Les montants viennent de la page
   « Abonnements » du site actuel (25.-, 40.-, 50.-, 30.- institutions) mais la
   période, probablement annuelle, n'y est pas indiquée. Une mention est à
   ajouter sous la grille.
2. **Durée du prêt** (nombre de semaines) : absente du site actuel, elle
   mériterait une ligne dans la section « Abonnements ».
3. **Adresse e-mail de contact.** Aucune n'apparaît sur le site actuel, la
   section « Passez nous voir » ne propose donc que le téléphone et
   l'itinéraire.
4. **Agenda.** Le tournoi de baby-foot humain géant est daté au
   12 septembre 2026 d'après le site actuel. Les deux autres actualités
   (jeux Switch, recherche d'animateurs) sont reprises telles quelles.

## Prévisualisation locale

Ni Node ni Python sur la machine. Pour servir le dossier :

```bash
powershell -NoProfile -ExecutionPolicy Bypass -File serveur.ps1
```

Le double-clic sur `index.html` fonctionne aussi, seules les polices peuvent
mettre un instant à s'afficher selon le navigateur.

## Crédits des visuels

Photographies Unsplash (licence libre, usage commercial autorisé) :
étagères de jeux et boîtes alignées par Zoshua Colah, scènes de jeu et jouets
par différents auteurs. Icônes : Phosphor Icons (MIT).
