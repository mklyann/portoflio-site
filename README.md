# Portfolio

Mon site personnel : mes projets, mon parcours, mes compétences et mes coordonnées. Je cherche une alternance pour l'année 2027-2028.

Le site est en ligne ici : https://portoflio-site-phi.vercel.app

## Contenu

- Les projets que j'ai menés seul, avec un lien vers le code de chacun et une démo en ligne pour le suivi des candidatures.
- Mes projets d'école.
- Mon parcours, de mes stages à SUPINFO.
- Mes compétences, et un lien pour me contacter ou télécharger mon CV.

## Structure

```
index.html               le contenu de la page
style.css                la mise en forme (thème sombre)
script.js                les animations et le bouton pour copier l'adresse mail
photo.jpg                ma photo
CV_Yann_MOUKOULOU.pdf    mon CV
img/                     les captures des projets
```

## Lancer le site en local

Le site est fait en HTML, CSS et JavaScript, sans framework ni étape de build. Il suffit d'ouvrir `index.html` dans un navigateur, ou de lancer un petit serveur depuis le dossier :

```
python -m http.server 8000
```

puis d'aller sur http://localhost:8000.

## Mise en ligne

Le site est hébergé sur Vercel. Chaque push sur la branche `main` le met à jour automatiquement.
