# Déployer le site chez un autre hébergeur

Cette configuration permet de faire tourner le site, son API et sa base de données sur un serveur Linux avec Docker Compose. GitHub Pages reste indépendant et peut continuer à servir de vitrine.

## Prérequis

- Un serveur Linux avec Docker Engine et le plugin Docker Compose.
- Un nom de domaine dont les enregistrements DNS pointent vers l’adresse IP du serveur.
- Les ports TCP 80 et 443 accessibles depuis Internet (et UDP 443 pour HTTP/3).

## Installation

1. Copier le projet sur le serveur, ou le cloner depuis le dépôt Git.
2. À la racine du projet, créer la configuration du domaine :

   ```sh
   cp .env.example .env
   ```

   Remplacer `site.example.com` dans `.env` par le domaine utilisé. Le DNS de ce domaine doit déjà pointer vers le serveur pour que Caddy puisse obtenir le certificat HTTPS.

3. Créer la configuration privée du backend :

   ```sh
   cp backend/.env.docker.example backend/.env
   ```

   Dans `backend/.env`, définir une adresse e-mail d’administration, un mot de passe unique et fort, et une longue clé JWT aléatoire. Générer cette dernière avec :

   ```sh
   openssl rand -hex 32
   ```

   Ne jamais publier ces fichiers `.env` dans Git ni les envoyer dans une archive publique.

4. Construire et démarrer les services :

   ```sh
   docker compose up -d --build
   docker compose ps
   ```

   Caddy sert le site en HTTPS. Les données MongoDB restent dans un volume Docker nommé et survivent aux redémarrages des conteneurs.

5. Ouvrir le domaine, puis accéder à `/admin/login` pour se connecter avec l’adresse e-mail et le mot de passe configurés à l’étape 3.

## Mise à jour

Après avoir récupéré les changements du dépôt :

```sh
docker compose up -d --build
```

Ne pas supprimer les volumes Docker lors d’une mise à jour : le volume `mongo_data` contient les données du site.

## Configuration et sécurité

- `backend/.env` et `.env` sont ignorés par Git; seuls leurs exemples sont versionnés.
- Les identifiants d’administration ne sont pas inclus dans le dépôt ou l’archive de remise. Le nouveau propriétaire doit définir ses propres identifiants.
- MongoDB n’est pas publié directement sur Internet; seuls les services du projet peuvent y accéder.
- Les sauvegardes de la base doivent être conservées séparément du serveur.
- Le site GitHub Pages existant n’est pas remplacé par cette configuration. Le propriétaire peut continuer à l’utiliser comme aperçu pendant la migration.
