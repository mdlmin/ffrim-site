# Installer et déployer le site

Cette livraison contient le site, son API, les données initiales, les photos et la configuration de déploiement. Docker Compose construit les images et installe les dépendances nécessaires sur le serveur.

## Prérequis

- Un serveur Linux avec Docker Engine et le plugin Docker Compose.
- Un nom de domaine dont les enregistrements DNS pointent vers l’adresse IP du serveur.
- Les ports TCP 80 et 443 accessibles depuis Internet (et UDP 443 pour HTTP/3).

## Installation

1. Décompresser le dossier de livraison sur le serveur.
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

   Garder ces fichiers privés et ne pas les envoyer dans une archive publique.

4. Construire et démarrer les services :

   ```sh
   docker compose up -d --build
   docker compose ps
   ```

   Caddy sert le site en HTTPS. Les données MongoDB restent dans un volume Docker nommé et survivent aux redémarrages des conteneurs.

5. Ouvrir le domaine, puis accéder à `/admin/login` pour se connecter avec l’adresse e-mail et le mot de passe configurés à l’étape 3.

## Mettre à jour le site

Après avoir remplacé les fichiers par une nouvelle livraison :

```sh
docker compose up -d --build
```

Ne pas supprimer les volumes Docker lors d’une mise à jour : le volume `mongo_data` contient les données du site.

## Configuration et sécurité

- Les fichiers `.env` contiennent les secrets d’installation et ne doivent pas être partagés.
- L’archive ne contient aucun identifiant d’administration. Le propriétaire doit définir ses propres identifiants.
- MongoDB n’est pas publié directement sur Internet; seuls les services du projet peuvent y accéder.
- Les sauvegardes de la base doivent être conservées séparément du serveur.
