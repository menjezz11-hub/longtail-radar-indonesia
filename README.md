# LongTail Radar Indonesia

Dashboard sederhana untuk melihat **token Solana long-tail** dan **protokol tanpa token**, dengan ranking, filter, detail per item, dan penjelasan risiko dalam Bahasa Indonesia yang gampang.

> **Penting:** versi prototipe ini memakai **data contoh yang dilabeli jelas**, bukan data live. Jangan pakai angka contoh untuk keputusan uang.

## Masalah

Token long-tail di Solana jumlahnya ribuan. Pengguna Indonesia yang baru mulai sering hanya lihat harga naik, tanpa cek likuiditas, umur pool, atau mint/freeze authority. Di sisi lain, protokol besar yang belum punya token bisa jadi peluang launch di masa depan, tapi informasinya tersebar dan bahasanya teknis.

LongTail Radar menyatukan dua hal itu dalam satu board yang bisa dibaca orang awam: mana yang menarik, kenapa rankingnya segitu, dan apa risiko yang harus dicek dulu.

## Fitur prototipe

- Board ranking token Solana + protokol tanpa token (data contoh)
- Filter: cari nama/simbol/kategori, jenis (token/protokol), risiko, urutan (skor / likuiditas / umur pool)
- Detail per item: alasan ranking, likuiditas, umur pool, market cap, volume, mint authority, freeze authority, holder terbesar (contoh)
- Untuk protokol: status tanpa token, TVL contoh, dan langkah farming yang wajar (tanpa sybil)
- Bagian **“Cek sebelum swap”**: likuiditas, umur pool, mint authority, freeze authority, holder terbesar, slippage
- Cek format alamat token Solana (publik saja, base58 32–44 karakter) + link explorer publik
- `main.ts` (Node 22+, tanpa dependensi): ranking contoh, saringan protokol tanpa token & bukan wrapped/staked, dan adapter live CoinGecko + DefiLlama

## Cara CoinGecko API dipakai

CoinGecko API adalah **inti data pasar** untuk versi live:

- Endpoint markets kategori ekosistem Solana untuk daftar token, harga, market cap, dan volume 24 jam
- Data itu dipetakan ke item radar di `main.ts` / struktur adapter di `app.js`
- **API key hanya dari environment variable** `COINGECKO_API_KEY`, dibaca server-side di `main.ts`. Key tidak di-hardcode dan tidak ditaruh di browser.

Catatan jujur: likuiditas pool, umur pool, dan mint/freeze authority **tidak** tersedia dari endpoint markets CoinGecko saja. Untuk versi live yang aman, data CoinGecko harus dilengkapi data on-chain Solana / DEX sebelum label “live” dipakai.

## Cara Solana dipakai

- Alamat mint token Solana ditampilkan dan bisa dicek formatnya
- Link explorer publik (Solscan) untuk verifikasi alamat mint
- Rencana versi live: connect wallet **publik** untuk membaca saldo/aktivitas, dan cek mint/freeze authority on-chain
- **Tidak pernah meminta private key atau seed phrase.** Siapa pun yang meminta itu adalah penipuan.

## Cara menjalankan lokal

Butuh Node 22+ (untuk `main.ts`) dan Python 3 (server statis sederhana), atau server statis apa pun.

```bash
cd bounty_long_tail_token_radar

# 1) Dashboard web
python3 -m http.server 4173
# buka http://localhost:4173

# 2) Ranking contoh di terminal
node main.ts

# 3) Mode live (opsional, butuh API key kamu sendiri)
export COINGECKO_API_KEY="key-kamu-di-sini"
node main.ts --live
```

Jangan commit API key ke GitHub. Pakai environment variable atau file `.env` yang di-gitignore.

## Batasan jujur

- Data di dashboard saat ini **contoh**, bukan live, dan skor/risiko adalah ilustrasi cara ranking bekerja
- Belum ada connect wallet sungguhan, belum ada swap, dan memang sengaja tidak ada transaksi
- Adapter live baru membaca CoinGecko + DefiLlama dan menyaring protokol; ranking live penuh masih butuh data likuiditas/authority on-chain
- Ini bukan nasihat keuangan. Token long-tail sangat berisiko, termasuk rug dan likuiditas hilang
- Prototipe ini dibuat untuk submission bounty; belum disubmit ke mana pun

## Struktur file

- `index.html` — halaman dashboard
- `styles.css` — tampilan
- `app.js` — data contoh, filter, ranking, detail, cek alamat Solana
- `main.ts` — program Node 22 di root (ranking, saringan DefiLlama, adapter CoinGecko)
- `SUBMISSION.md` — draf teks submission + naskah video demo
- `package.json` — script jalan lokal
