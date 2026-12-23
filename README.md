# Studio Aino

Premium scrollytelling site for Studio Aino.

## Pokretanje

Potreban je **Node.js 22** (Vite ne radi na starijem Nodeu). Provjera:

```bash
node -v
```

Ako naredba ne postoji, instaliraj Node s [https://nodejs.org](https://nodejs.org) (verzija 22 LTS) i otvori novi terminal.

```bash
git clone https://github.com/igorvucko/studio-aino.git
cd studio-aino
npm install
npm run dev
```

Otvori [http://localhost:8080](http://localhost:8080).

Zaustavi server s `Ctrl+C`.

`npm run dev` pokreće Vite preko Nodea, tako da radi i na Windowsu (naredba `vite` sama po sebi nije u PATH-u).

Produkcijski build:

```bash
npm run build
npm run preview
```
