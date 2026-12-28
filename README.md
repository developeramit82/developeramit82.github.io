# My Portfollio

[Amit Sharma · Full Stack Developer](https://developeramit82.github.io/)

A responsive portfolio featuring CineMirror, Entwyne and CodeSaathi. The site runs on GitHub Pages without a build step or a third-party analytics service.

## Preview

Run `python -m http.server 8080 --bind 127.0.0.1` from the project directory and visit [localhost:8080](http://localhost:8080).

## 3D scene

The prebuilt Three.js module is checked in, so GitHub Pages can serve the site directly. After changing `scene.js`, run `npm ci` and `npm run build`, then commit both the source and `assets/scene.min.js`. The canvas pauses when the hero leaves the viewport, the tab is hidden or the visitor prefers reduced motion. The portrait and project links also work without WebGL.

## Updates

- Edit the project cards, intro, work history and contact links in `index.html`.
- Update the ratings out of ten, tech strip and project details in `portfolio.js`.
- Edit the palette, animation and responsive layout in `style.css`.
- Replace the public résumé at `assets/Amit-Sharma-Resume.pdf` when it changes.
- Push to `main` to publish the root directory with GitHub Pages.

The site follows the visitor’s reduced motion preference. Three.js, Manrope and Simple Icons are self-hosted. Their licenses are included under `assets`. Brand marks belong to their respective owners. The illustrated profile and app icon come from [Entwyne](https://github.com/Amit8964/Entwyne).
