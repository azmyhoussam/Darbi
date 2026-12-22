# Darbi – Tableau de bord météo et qualité de l’air

## Présentation

**Darbi** est une application web développée avec React permettant de consulter les informations météorologiques et la qualité de l’air de plusieurs villes marocaines.

L’objectif du projet est de regrouper les données météo dans une interface simple, interactive et facile à utiliser.

## Fonctionnalités

- Sélection d'une ville marocaine.
- Consultation de la météo actuelle.
- Affichage des villes sur une carte interactive.
- Consultation de la qualité de l’air : PM10, PM2.5 et indice européen de qualité de l’air (European AQI).
- Prévisions météorologiques sur 7 jours.
- Graphique des températures horaires.
- Gestion des états de chargement et des erreurs.
- Possibilité de relancer une requête en cas d'erreur.

## Technologies utilisées

- **React 19** : création de l'interface utilisateur.
- **Vite 8** : environnement de développement et de build.
- **JavaScript** : logique de l'application.
- **Leaflet** : affichage de la carte interactive.
- **React-Leaflet** : intégration de Leaflet dans React.
- **Recharts** : création des graphiques.
- **Open-Meteo API** : récupération des données météorologiques et de la qualité de l'air.
- **Oxlint** : vérification du code.

## Installation et lancement

### 1. Cloner le projet

```bash
git clone https://github.com/azmyhoussam/Darbi.git
```

### 2. Accéder au dossier

```bash
cd Darbi
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

## Autres commandes

```bash
npm run build
```
Créer une version de production.

```bash
npm run preview
```
Prévisualiser la version de production.

```bash
npm run lint
```
Vérifier le code avec Oxlint.

## API utilisées

Les données sont récupérées depuis les services Open-Meteo :

- Weather API : données météorologiques.
- Air Quality API : données relatives à la qualité de l'air.

Aucune clé API n'est nécessaire.

## Structure du projet

```text
src/
├── main.jsx
├── app/
│   └── app.jsx
├── components/
├── data/
├── hooks/
├── services/
├── style/
└── utils/
```

## Auteur

Projet réalisé dans le cadre de la formation Développement Digital – Full Stack.