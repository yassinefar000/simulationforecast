# Mini App Actual + Forecast

Mini application statique (HTML/CSS/JS) pour simuler un scenario Actual + Forecast avec des chiffres fictifs.

## Contenu

- `index.html`
- `styles.css`
- `app.js`

## Publication rapide sur GitHub Pages

### 1) Creer un nouveau repo GitHub

Exemple de nom: `epm-actual-forecast-simulator`

### 2) Initialiser et pousser le code

Dans le dossier local `mini-app-actual-forecast`:

```powershell
git init
git add .
git commit -m "Initial version: Actual + Forecast simulator"
git branch -M main
git remote add origin https://github.com/<TON_COMPTE>/<NOM_DU_REPO>.git
git push -u origin main
```

### 3) Activer GitHub Pages

Dans GitHub:

1. Ouvrir `Settings`
2. Aller dans `Pages`
3. Source: `Deploy from a branch`
4. Branch: `main` et dossier `/ (root)`
5. `Save`

### 4) URL de l application

L URL sera de la forme:

`https://<TON_COMPTE>.github.io/<NOM_DU_REPO>/`

Attendre 1 a 3 minutes au premier deploiement.

## Partage avec ton equipe

- Partage simplement l URL GitHub Pages dans Google Sheets, Slack ou email.
- Tout le monde peut ouvrir l app depuis un navigateur, sans installation.

## Mises a jour

Apres modification locale:

```powershell
git add .
git commit -m "Update simulator"
git push
```

GitHub Pages se met a jour automatiquement.
