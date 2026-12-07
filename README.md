# vardaan.dev 🔭

fluted-glass portfolio. one screen, five project landings, drawers for the deep stuff.

```bash
npm install
npm run build
npm start        # http://localhost:4173
```

`npm run dev` for hot reload while editing.

## editing content

everything lives in `src/data/`

- `profile.js` – name, status line, socials
- `projects.js` – the 5 dock projects (copy, theme colours, HUD cards, drawers)
- `scenes.js` – overview / projects / lab / socials views

TradeRadar + Real Estate Web are marked `placeholder: true` with temp copy, swap in real details when ready. add a `drawer` to any card to make it expandable.

each scene has a `theme` – `base1`/`base2` are the background, `a1`/`a2` the aura glow, `accent` the dots + highlights, `orb` moves the glow `[x%, y%]`.

## deep links

`/#lumio` `/#signspeak` `/#phishtrack` `/#traderadar` `/#realestate` `/#lab` `/#socials` `/#projects`

keys: `1`–`5` jump to a project, `←` `→` cycle, `esc` closes the drawer

## deploy

vercel / netlify → framework: vite, build `npm run build`, output `dist`
