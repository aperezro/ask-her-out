<p align="right">
    <img src="assets/img/logo.png" alt="But.. I have a crush on you Logo" width="50px" height="50px">
</p>

<h1 align="center">
    But... <br>I have a crush on you ❣️
</h1>


<h3 align ="center">"Are you facing a relentless rejection from the one you adore?" 🥺 <br>Just send this to her! 💓</h3>

https://github.com/RS-labhub/ask-her-out/assets/117426013/ed08488c-2096-4f21-b77b-d72781d80537

## But... I have a crush on you
"But... I have a crush on you 💓" is a fun interactive "ask her out" web application designed to help you propose to your crush in a creative and personalized way. Inspired by the fear of rejection and the difficulty of expressing our feelings, the project turns a simple proposal into an engaging experience that gives you a unique chance to express your love and, hopefully, win their heart. 🤗

**Song**: [Ello Ji Sanam Hum Aa Gaye](https://www.youtube.com/watch?v=8AmQ99-ZN2Y) | Andaz Apna Apna | Aamir Khan, Raveena Tandon | Vicky Mehta, Behroze

https://github.com/RS-labhub/ask-her-out/assets/117426013/6f1f4923-50d1-4b85-96bd-99a1b84c78ee

<p align="center">Video Demonstration</p>

## Screenshots
<p align="center">
  <img src="media/screenshots/hello.png"  />
  <img src="media/screenshots/shower.png"  />
  <img src="media/screenshots/ask.png"  />
  <img src="media/screenshots/romantic.png"  />
  <img src="media/screenshots/hate.png"  />
  <img src="media/screenshots/lost.png"  />
  <img src="media/screenshots/unclickableYes.png"  />
</p>

https://github.com/RS-labhub/ask-her-out/assets/117426013/59831c53-631f-4c14-b8fc-10a4a534eb0a


## Tech & Dependencies

1. <a href="https://app.flagsmith.com/">Flagsmith</a></h2>
2. Bootstrap 5
3. HTML5, CSS3, JavaScript

## Run locally

The customized [Valentines game](https://github.com/visibait/valentines) is included in `valentines/`. Use Node.js 20.9 or newer and Python 3. From the repository root, run

```sh
npm ci --prefix valentines
npm run build
npm start
```

Open [the home page](http://127.0.0.1:5500/). After the compliments, **Click at Your Own Risk** opens [the memory game](http://127.0.0.1:5500/valentines/game/) on the same server.

### Personalize the photos

Replace `1.avif` through `6.avif` in `valentines/public/game-photos/` with six square photos. The twelve cards and the proposal background use the same photos. Run `npm run build` from the outer directory after editing the game or its photos, then reload the page. The build generates `valentines/game/`.

## GitHub Pages

The editable files live on `main`. The static site on `codex/pages` is built for [aperezro.github.io/ask-her-out/](https://aperezro.github.io/ask-her-out/). In [Pages settings](https://github.com/aperezro/ask-her-out/settings/pages), choose **Deploy from a branch**, select **codex/pages** and **/(root)**, then save.

### Update the published files

After editing the source or replacing photos, run the following from `main` with rsync installed. This creates the static site without changing the local version on port 5500.

```sh
npm run build:pages
python3 -m http.server 5501 --bind 127.0.0.1 --directory dist
```

Preview [the Pages build](http://127.0.0.1:5501/ask-her-out/), then stop the preview with Ctrl+C. Commit your source changes on `main`. To update the publishing branch in a clean worktree, run

```sh
git fetch origin
git worktree add --detach dist/publish origin/codex/pages
rsync -a --delete --exclude=.git dist/ask-her-out/ dist/publish/
git -C dist/publish add -A
git -C dist/publish commit -m "Update the Pages site"
git -C dist/publish push origin HEAD:refs/heads/codex/pages
git worktree remove dist/publish
```

### Meet the Author

<img  src="assets/img/author.jpg" alt="Author">

<div align="center">
  <a href="mailto:rohansrma3@gmail.com">Email</a> · <a href="https://www.linkedin.com/in/rohan-sharma-9386rs/">LinkedIn</a> · <a href="https://x.com/rrs00179">X/Twitter</a>
</div>


<p align="right">Note: The site is FINALLY responsive</p>

<p align="right" >
  <img height="40px" width="40px" src="assets/img/rs-logo.png" />
</p>
