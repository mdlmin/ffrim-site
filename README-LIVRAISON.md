# Livraison complète du site FFRIM

Cette archive contient le code source du site, ses images et données, l’API d’administration et une configuration Docker pour l’installer sur un serveur Linux.

## Ce qui est inclus

- Site web trilingue et images locales dans `frontend/`.
- API et données initiales dans `backend/` et `donnees/`.
- Dockerfiles, configuration HTTPS et orchestration de la base de données.
- Dépendances JavaScript verrouillées dans `frontend/yarn.lock` et dépendances Python de production dans `backend/requirements-deploy.txt`.

Les dépendances applicatives sont installées automatiquement lors de la construction Docker. Les dossiers de dépendances préinstallées ne sont pas inclus, car ils dépendent du système d’exploitation et de l’architecture du serveur.

## Prérequis du serveur

- Linux avec Docker Engine et Docker Compose v2.
- Un nom de domaine pointant vers l’adresse IP du serveur.
- Ports TCP 80 et 443 ouverts. Le serveur doit avoir accès à Internet pour télécharger les images et dépendances au premier démarrage.

## Installation

Suivre les instructions détaillées dans [DEPLOIEMENT.md](./DEPLOIEMENT.md). En résumé :

1. Décompresser l’archive sur le serveur.
2. Créer `.env` et `backend/.env` à partir des exemples, puis renseigner le domaine et choisir les identifiants administrateur.
3. Exécuter `docker compose up -d --build`.
4. Accéder au site en HTTPS et se connecter à `/admin/login`.

Les fichiers `.env` sont propres au nouveau propriétaire et ne sont pas inclus dans cette livraison. Le serveur, le domaine, les certificats et les accès d’hébergement doivent être fournis séparément.
