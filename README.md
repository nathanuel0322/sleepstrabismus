# Sleep on Strabismus

An interactive simulator that shows how being tired makes strabismus worse. I built it for the course *While You Were Sleeping*.

**Try it live: https://sleep-on-strabismus.netlify.app**

![The right eye drifting further outward as the sleepiness slider goes from 0% to 100%](docs/demo.gif)

Strabismus is a condition in which the two eyes don't line up: one eye turns in, out, up or down while the other looks straight ahead. Too little sleep can make it worse, through things like eye strain, dry eyes and nearsightedness.

## What it does

- **A pair of eyes.** With no weaker eye picked, both eyes follow your cursor. Pick a weaker eye and a type of strabismus (esotropia, exotropia, hypertropia or hypotropia), and that eye drifts in that direction.
- **A sleepiness slider.** Drag it up and the weaker eye drifts further. With no weaker eye picked, both eyes follow the cursor more slowly instead.
- **Persistent or intermittent.** Choose whether the eye stays misaligned all the time or drifts out and back.
- **A guided tour** that walks through the simulator the first time you open it.
- **Learn More** and **Improvements** pages on what causes strabismus, how sleep makes it worse, and the sleep habits that help.

## Built with

React 18, React Router, react-spring (eye movement animations), react-hook-mighty-mouse (eyes following the cursor), Reactour (the guided tour), Tailwind CSS and styled-components (the glitch title).

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000.

## Deploy

The live site is on Netlify. To publish a new version:

```bash
npm run build
netlify deploy --prod --dir build
```
