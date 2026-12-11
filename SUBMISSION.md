# Draf Submission — LongTail Radar Indonesia

> Draf saja. Belum disubmit. Isi bagian `[…]` dengan data Broo sendiri sebelum submit.

## Pilihan track Superteam x CoinGecko Long Tail

**Pilih: Consumer Apps.**

Alasan: produk ini dashboard untuk pengguna biasa (khususnya pemula Indonesia), bukan alat trading profesional dan bukan agent otonom. Nilai utamanya adalah membuat data long-tail yang rumit jadi gampang dibaca dan dicek risikonya sebelum swap. Track AI Agents kurang cocok karena prototipe ini belum menjalankan agent yang bertindak sendiri; mengklaim itu akan tidak jujur.

Deadline yang dipakai di draf ini: submission tutup **15 Des 2026 23:59 UTC**, hasil **22 Des 2026**, pool **US$25.000 USDC + API plans**.

---

## Draf submission Superteam (Bahasa Inggris sederhana)

**Project name:** LongTail Radar Indonesia

**Track:** Consumer Apps

**One-liner:** A simple Indonesian-language radar for Solana long-tail tokens and tokenless protocols, with ranking, risk checks before you swap, and plain-language explanations for beginners.

**Problem:** Thousands of Solana long-tail tokens launch, but beginners often only see price going up. They miss thin liquidity, brand-new pools, and mint/freeze authority risk. Information about large tokenless protocols is also scattered and technical.

**What we built:** A working web dashboard with a ranked board of Solana tokens and tokenless protocols, filters (search, type, risk, sort), a detail view per item explaining why it ranks there, a “check before you swap” checklist (liquidity, pool age, mint authority, freeze authority, top holder), and a public Solana mint-address format checker with explorer link. The prototype clearly labels sample data and includes a server-side CoinGecko adapter ready for live data.

**Role of CoinGecko API:** CoinGecko API is the core market-data source for the live version: Solana-ecosystem token list, price, market cap, and 24h volume from the markets endpoint, mapped into radar items in `main.ts`. The API key is read only from the `COINGECKO_API_KEY` environment variable, server-side, never hardcoded and never exposed in the browser. We honestly note that pool liquidity, pool age, and mint/freeze authority need on-chain Solana/DEX data on top of CoinGecko before live labels are used.

**How it uses Solana:** Solana mint addresses are shown and format-checked, with public explorer links for verification. The live roadmap adds public wallet connect (read-only) and on-chain mint/freeze authority checks. The app never asks for a private key or seed phrase.

**Repo:** [URL repo GitHub publik]
**Demo video (max 3 min):** [URL video demo]
**Team X:** [@namaXtim]
**Wallet (public Solana address only):** [alamat wallet Solana publik]

**Honest limits:** Prototype data is sample data, clearly labelled. No wallet connect or swaps yet. Not financial advice.

---

## Draf submission make.fun — Build the best token launch radar

Deadline yang dipakai di draf ini: tutup **14 Des 2026 10:00 UTC**, pool **US$1.325**, 10 tempat dibayar (1st US$1.000, 2nd–5th US$50, 6th–10th US$25).

**Project:** LongTail Radar Indonesia — Token Launch Radar

**What it does:** Reads a DefiLlama protocol snapshot (adapter in `main.ts`, Node 22, repo root), filters for protocols with **no token** that are **not wrapped/staked products**, ranks them by launch value signals (TVL size, category demand, and risk), and presents a web dashboard board with per-protocol detail and sensible farming steps in simple Indonesian.

**Deliverable:** Public repo / source bundle with `main.ts` (Node 22, no heavy dependencies) at the root, plus `index.html` / `app.js` / `styles.css` dashboard. Run `node main.ts` for the sample ranking, or `node main.ts --live` to fetch DefiLlama protocols and apply the tokenless filter (CoinGecko live mode also needs `COINGECKO_API_KEY` in the environment).

**Repo:** [URL repo GitHub publik]
**Demo:** [URL demo / video bila diminta]

**Honest limits:** Dashboard numbers are labelled sample data in the prototype; the DefiLlama filter and ranking structure are real and runnable. Farming steps are educational, anti-sybil, and not financial advice.

---

## Naskah video demo 2–3 menit — Bahasa Indonesia

**[0:00–0:20] Pembuka**
“Halo, ini LongTail Radar Indonesia. Masalahnya sederhana: token Solana long-tail itu ribuan, dan pemula sering cuma lihat harga naik, tanpa cek likuiditas dan risiko authority. Dashboard ini membuat cek itu jadi gampang, dalam Bahasa Indonesia.”

**[0:20–0:55] Board & filter**
“Ini board ranking-nya. Ada token Solana dan protokol tanpa token. Saya bisa cari nama, filter jenis dan risiko, lalu urutkan berdasarkan skor, likuiditas, atau umur pool. Catatan penting: angka di prototipe ini data contoh dan dilabeli jelas, bukan data live.”

**[0:55–1:35] Detail & risiko**
“Klik satu kartu, detailnya terbuka: kenapa rankingnya segini, likuiditas, umur pool, market cap, volume, mint authority, freeze authority, dan holder terbesar. Untuk protokol tanpa token, ada TVL dan langkah farming yang wajar, tanpa sybil.”

**[1:35–2:10] Cek sebelum swap & Solana**
“Bagian terpenting buat pemula: cek sebelum swap. Likuiditas cukup? Pool sudah cukup umur? Mint dan freeze authority sudah dicabut? Di sini juga bisa cek format alamat mint Solana dan buka explorer publik. Aplikasi ini tidak pernah meminta private key atau seed phrase.”

**[2:10–2:45] CoinGecko & penutup**
“Untuk versi live, CoinGecko API jadi inti data pasarnya — daftar token ekosistem Solana, harga, market cap, volume — dengan API key dari environment variable di server, tidak di-hardcode. Data itu dilengkapi cek on-chain Solana untuk likuiditas dan authority. LongTail Radar Indonesia: lihat peluang long-tail, tapi cek risikonya dulu. Terima kasih.”

## Demo video script 2–3 minutes — Simple English

**[0:00–0:20] Opening**
“Hi, this is LongTail Radar Indonesia. The problem is simple: there are thousands of Solana long-tail tokens, and beginners often only see price going up, without checking liquidity or authority risk. This dashboard makes that check easy, in Indonesian.”

**[0:20–0:55] Board & filters**
“This is the ranking board: Solana tokens and tokenless protocols. I can search, filter by type and risk, and sort by score, liquidity, or pool age. Important: prototype numbers are clearly labelled sample data, not live data.”

**[0:55–1:35] Detail & risk**
“Click a card for detail: why it ranks there, liquidity, pool age, market cap, volume, mint authority, freeze authority, and top holder. For tokenless protocols, there is TVL and sensible, anti-sybil farming steps.”

**[1:35–2:10] Check before swap & Solana**
“The most important part for beginners: check before you swap. Is liquidity enough? Is the pool old enough? Are mint and freeze authority revoked? You can also check a Solana mint address format and open a public explorer. This app never asks for a private key or seed phrase.”

**[2:10–2:45] CoinGecko & closing**
“For the live version, CoinGecko API is the core market data — Solana ecosystem tokens, price, market cap, volume — with the API key from a server environment variable, never hardcoded. That is completed with on-chain Solana checks for liquidity and authority. LongTail Radar Indonesia: see long-tail opportunities, but check the risk first. Thank you.”
