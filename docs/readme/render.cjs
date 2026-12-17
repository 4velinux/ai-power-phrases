// From the repo root, with Node and Chromium installed:
// dir=$(mktemp -d)
// npm install --prefix "$dir" playwright-core@1.66.0 @fontsource-variable/inter@5.3.2 simple-icons@11.15.0
// NODE_PATH="$dir/node_modules" node docs/readme/render.cjs
const { chromium } = require('playwright-core')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')

// Social marks from Simple Icons (CC0). Only the rendered badges ship with the README.
const { siLinkedin, siGithub, siKofi } = require('simple-icons')
const badges = [
  ['linkedin', 'Pedro Avelino', '#0A66C2', siLinkedin],
  ['github', '4velinux', '#24292F', siGithub],
  ['ko-fi', 'Ko-fi', '#C63842', siKofi],
  ['prompts', '6', '#6325D9', 'Prompts'],
  ['pdf', '7 slides', '#167447', 'PDF'],
  ['png', '4:5', '#3654AD', 'PNG']
]

function badge([name, label, color, mark]) {
  const icon = typeof mark === 'string'
    ? `<small>${mark}</small>`
    : `<svg viewBox="0 0 24 24"><path fill="white" d="${mark.path}"/></svg>`
  return `<span id="${name}" style="background:${color}">${icon}${label}</span>`
}

const data = file => readFileSync(file).toString('base64')
const font = data(require.resolve('@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'))
const cards = [3, 2, 1].map(i =>
  `<img src="data:image/png;base64,${data(join(__dirname, '../../final', `0${i}_card${i}.png`))}">`
)

async function render() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium' })
  try {
    const page = await browser.newPage({ deviceScaleFactor: 2 })
    await page.setContent(`<!doctype html><style>
      @font-face {font-family:Inter;src:url(data:font/woff2;base64,${font});font-weight:100 900}
      body {margin:0; font-family:Inter; color:#0b0a0e}
      main {box-sizing:border-box; position:relative; width:1000px; height:450px;
        border:14px solid #111; border-radius:32px; background:white; padding:45px 50px}
      strong {font-size:25px; color:#6325D9; letter-spacing:-1px; font-weight:760}
      h1 {margin:16px 0 17px; font-size:78px; font-weight:800; line-height:1.08; letter-spacing:-4.7px}
      mark {background:#D7FF38; color:inherit; padding:0 10px; margin-left:-10px; border-radius:10px}
      footer {font-size:19px; letter-spacing:1.8px; color:#6325D9; font-weight:760}
      img {position:absolute; width:280px; top:36px; right:117px; clip-path:inset(0 10%)}
      section {position:absolute; inset:0; filter:drop-shadow(0 8px 10px #18073338)}
      section:first-child img {transform:translateX(85px) rotate(13deg)}
      section:nth-child(2) img {transform:translateX(-85px) rotate(-13deg)}
      aside {position:absolute; inset:0}
      b {display:inline-block; border-radius:8px; padding:4px 10px; background:#6325D9;
        color:white; margin-right:8px; font-size:21px}
      span {display:inline-flex; align-items:center; font-size:12px; line-height:23px;
        font-weight:600; color:white; padding-right:8px; border-radius:4px; overflow:hidden}
      small {font-size:12px; background:#424750; padding:0 7px; margin-right:7px}
      svg {width:14px; height:14px; margin:0 6px 0 8px}
    </style><main>
      <strong><b>01 / 06</b> AI Power Phrases</strong>
      <h1>Ask me one<br><mark>question</mark><br>at a time.</h1>
      <footer>HARNESS ENGINEERING</footer>
      <aside>${cards.map(card => '<section>' + card + '</section>').join('')}</aside>
    </main>
    <nav>${badges.map(badge).join(' ')}</nav>`)
    await page.evaluate(() => document.fonts.ready)
    for (const name of ['hero', ...badges.map(([name]) => name)]) {
      await page.locator(name === 'hero' ? 'main' : '#' + name).screenshot({
        path: join(__dirname, name + '.png'), omitBackground: true
      })
    }
  } finally {
    await browser.close()
  }
}
render()
