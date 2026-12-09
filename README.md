# FFRIM — Fédération de Football de la Mauritanie

Site web multilingue dédié à l’actualité du football mauritanien, aux Mourabitounes et aux compétitions nationales.

**Site en ligne :** https://mdlmin.github.io/ffrim-site/

## Fonctionnalités

- Interface en français, arabe et anglais
- Actualités, médiathèque et projets de la FFRIM
- Résultats de l’équipe nationale et de la Super D1 présentés séparément
- Classement complet de la Super D1
- Page Mourabitounes U-23 avec saisons, calendrier, résultats et groupe CAN
- Accès presse FFRIM et liens vers le Ministère, la FIFA et la CAF
- Interface d’administration reliée à une API

## Technologies

- Frontend : React, Tailwind CSS et Framer Motion
- Backend : FastAPI et MongoDB

## Démarrage du frontend

Prérequis : Node.js 18+ et Yarn.

```bash
cd frontend
cp .env.example .env
yarn install
yarn start
```

Le site s’ouvre sur [http://localhost:3000](http://localhost:3000). Les données de démonstration sont intégrées pour visualiser le site sans backend.

## Démarrage du backend

Prérequis : Python 3.11+ et MongoDB.

```bash
cd backend
cp .env.example .env
# Configurez les valeurs de connexion et le compte admin dans .env.
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn server:app --host 0.0.0.0 --port 8001 --reload
```

Ne publiez jamais les fichiers `.env` ou les identifiants d’administration.

## Déploiement chez un hébergeur

Pour déployer le site complet (frontend, API, MongoDB et HTTPS) sur un serveur avec Docker Compose, suivez le guide [DEPLOIEMENT.md](./DEPLOIEMENT.md). La publication GitHub Pages reste indépendante.
