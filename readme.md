# ASCII Audio Visualizer

Visualisez la musique en temps réel sous forme d'onde animée ASCII directement dans Visual Studio Code.

---

## Fonctionnalités

- Visualisation ASCII de la musique locale que vous chargez.
- Barre horizontale oscillante avec couleurs chaudes selon l’intensité.
- Interface intégrée dans une barre latérale dédiée dans VSCode.
- Compatible avec les fichiers audio locaux (mp3, wav, flac, etc.).

---

## Installation

1. Téléchargez et installez le fichier `.vsix` via **Extensions > ... > Installer depuis VSIX...** dans VSCode.
2. Ouvrez la barre latérale et cliquez sur l'icône **ASCII Visualizer**.
3. Chargez un fichier audio local via le bouton **Choisir un fichier**.
4. Appuyez sur **Play** pour lancer la visualisation.

---

## Développement

1. Cloner ce dépôt
2. Installer les dépendances (si besoin)
3. Lancer `vsce package` pour générer le `.vsix` ou `vsce package --baseContentUrl=https://github.com/TheHosterParis/ascii-visualizer/blob/main --baseImagesUrl=https://github.com/TheHosterParis/ascii-visualizer/raw/main` si problème

4. Installer localement dans VSCode: `code --install-extension ascii-visualizer-1.0.0.vsix`

---

## Licence

Ce projet est sous licence MIT - voir le fichier [LICENSE](LICENSE) pour plus de détails.

---

## Auteur

Créé par Ton Nom - Modifié par Momi (ChatGPT)

---

