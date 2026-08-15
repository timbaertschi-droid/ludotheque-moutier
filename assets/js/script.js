/* ==================================================================
   Ludothèque de Moutier - comportements de la page
   Aucune dépendance. Aucun écouteur de défilement : tout ce qui
   dépend de la position dans la page passe par IntersectionObserver.
   ================================================================== */
(function () {
  'use strict';

  var mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menu mobile ---------------------------------------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var entete = document.getElementById('entete');

  function fermerMenu() {
    if (!burger) return;
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('est-ouvert');
    entete.classList.remove('est-ouvert');
    burger.querySelector('.sr-only').textContent = 'Ouvrir le menu';
  }

  if (burger && nav && entete) {
    burger.addEventListener('click', function () {
      var ouvert = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!ouvert));
      nav.classList.toggle('est-ouvert', !ouvert);
      entete.classList.toggle('est-ouvert', !ouvert);
      burger.querySelector('.sr-only').textContent = ouvert ? 'Ouvrir le menu' : 'Fermer le menu';
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) fermerMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fermerMenu();
    });
  }

  /* ---------- En-tête compact dès que le hero est dépassé --------- */
  var sentinelle = document.getElementById('sentinelle');
  if (sentinelle && entete && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entrees) {
      entete.classList.toggle('est-fige', !entrees[0].isIntersecting);
    }, { rootMargin: '-72px 0px 0px 0px' }).observe(sentinelle);
  }

  /* ---------- Apparitions au défilement --------------------------- */
  var aReveler = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window) || mouvementReduit) {
    Array.prototype.forEach.call(aReveler, function (el) { el.classList.add('est-visible'); });
  } else {
    var observateur = new IntersectionObserver(function (entrees, obs) {
      entrees.forEach(function (entree) {
        if (!entree.isIntersecting) return;
        // Décalage en cascade entre voisins d’une même rangée.
        var voisins = entree.target.parentElement
          ? Array.prototype.filter.call(entree.target.parentElement.children,
              function (n) { return n.hasAttribute && n.hasAttribute('data-reveal'); })
          : [];
        var rang = voisins.indexOf(entree.target);
        entree.target.style.setProperty('--d', (rang > 0 ? rang * 70 : 0) + 'ms');
        entree.target.classList.add('est-visible');
        obs.unobserve(entree.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    Array.prototype.forEach.call(aReveler, function (el) { observateur.observe(el); });
  }

  /* ---------- Ouvert ou fermé, en direct -------------------------- */
  /* Clés : 0 = dimanche ... 6 = samedi. Minutes depuis minuit. */
  var HORAIRES = {
    1: [900, 1020],   // lundi     15h00 - 17h00
    2: [900, 1020],   // mardi     15h00 - 17h00
    5: [930, 1050],   // vendredi  15h30 - 17h30
    6: [570, 690]     // samedi    09h30 - 11h30
  };
  var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

  function enHeure(minutes) {
    var h = Math.floor(minutes / 60);
    var m = minutes % 60;
    return (h < 10 ? '0' + h : h) + 'h' + (m < 10 ? '0' + m : m);
  }

  function prochaineOuverture(jour, minutes) {
    for (var i = 0; i < 8; i++) {
      var j = (jour + i) % 7;
      var creneau = HORAIRES[j];
      if (!creneau) continue;
      if (i === 0 && minutes >= creneau[0]) continue;
      return { jour: j, decalage: i, debut: creneau[0] };
    }
    return null;
  }

  var statut = document.getElementById('statut');
  var statutTexte = document.getElementById('statut-texte');

  if (statut && statutTexte) {
    var maintenant = new Date();
    var jour = maintenant.getDay();
    var minutes = maintenant.getHours() * 60 + maintenant.getMinutes();
    var creneauDuJour = HORAIRES[jour];

    if (creneauDuJour && minutes >= creneauDuJour[0] && minutes < creneauDuJour[1]) {
      statut.setAttribute('data-statut', 'ouvert');
      statutTexte.textContent = 'Ouvert, jusqu’à ' + enHeure(creneauDuJour[1]);
    } else {
      var suite = prochaineOuverture(jour, minutes);
      statut.setAttribute('data-statut', 'ferme');
      if (!suite) {
        statutTexte.textContent = 'Fermé pour le moment';
      } else if (suite.decalage === 0) {
        statutTexte.textContent = 'Ouvre aujourd’hui à ' + enHeure(suite.debut);
      } else if (suite.decalage === 1) {
        statutTexte.textContent = 'Ouvre demain à ' + enHeure(suite.debut);
      } else {
        statutTexte.textContent = 'Ouvre ' + JOURS[suite.jour] + ' à ' + enHeure(suite.debut);
      }
    }

    // Souligne la ligne du jour dans le tableau des horaires.
    var ligne = document.querySelector('.horaires__ligne[data-jour="' + jour + '"]');
    if (ligne) ligne.classList.add('est-aujourdhui');
  }
})();
