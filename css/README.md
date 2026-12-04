# MedTime: medicine reminder app

A mobile app layout for people who take more than one medicine. Tick off each dose, add your own medicines, and see what is running low.

**Live demo:** https://parth-dabhade73.github.io/medtime-app/

![MedTime preview](preview.png)

## Features

- **Today screen** with a progress ring that fills as you tick off doses
- **Add medicine** form with validation and a morning or evening choice
- **Supply screen** with stock bars that turn red when a medicine is running low
- Smooth sliding transitions between screens, plus a toast message after each action
- Your list is saved in the browser with `localStorage`, so it is still there after a refresh
- Responsive layout that works on phones and desktops
- Respects the "reduce motion" setting for accessibility

## Built with

- HTML5
- CSS3 (custom properties, transitions, keyframe animations)
- JavaScript and jQuery 3.7
- Bootstrap 5.3 (loaded from a CDN)

## Run it locally

1. Clone the repo:
   ```bash
   git clone https://github.com/parth-dabhade73/medtime-app.git
   ```
2. Open the folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**, or double-click the file. You need an internet connection for Bootstrap and jQuery to load.

## Project structure

```
medtime-app/
  index.html    page, styles and script
  preview.png   screenshot used in this README
  README.md
```

## What I would add next

- Browser notifications at dose time
- Edit and delete medicines
- A weekly history view

## Author

**Parth Dabhade**,
[LinkedIn](https://linkedin.com/in/parthdabhade) · [GitHub](https://github.com/parth-dabhade73)
