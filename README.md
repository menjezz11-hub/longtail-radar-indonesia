# LongTail Radar Indonesia

Dashboard sederhana untuk melihat **token Solana long-tail** dan **protokol tanpa token**, dengan ranking, filter, detail per item, dan penjelasan risiko dalam Bahasa Indonesia yang gampang.

> **Penting:** board token di bagian atas memakai **data live asli dari CoinGecko** (harga, market cap, volume 24 jam, perubahan 24 jam). Board ranking di bawahnya tetap **data contoh yang dilabeli jelas** untuk detail likuiditas/authority dan protokol tanpa token. Skor risiko adalah perkiraan dari data pasar saja, bukan jaminan aman dan bukan nasihat keuangan.

**Live demo:** https://menjezz11-hub.github.io/longtail-radar-indonesia/
**Repo:** https://github.com/menjezz11-hub/longtail-radar-indonesia

![Screenshot board ranking LongTail Radar Indonesia](screenshots/dashboard.png)

*Screenshot board ranking contoh dari video demo. Board live CoinGecko ada di bagian atas halaman demo.*

## Masalah

Token long-tail di Solana jumlahnya ribuan. Pengguna Indonesia yang baru mulai sering hanya lihat harga naik, tanpa cek likuiditas, umur pool, atau mint/freeze authority. Di sisi lain, protokol besar yang belum punya token bisa jadi peluang launch di masa depan, tapi informasinya tersebar dan bahasanya teknis.

LongTail Radar menyatukan dua hal itu dalam satu board yang bisa dibaca orang awam: mana yang menarik, kenapa rankingnya segitu, dan apa risiko yang harus dicek dulu.

## Fitur prototipe

- **Board live CoinGecko:** 24 token ekosistem Solana teratas (stablecoin dikeluarkan) dengan harga, market cap, volume 24 jam, dan perubahan 24 jam asli, label “Data live CoinGecko”, waktu update, dan atribusi CoinGecko. Bila fetch gagal/rate-limit, halaman menampilkan pesan gagal yang jujur dan board contoh tetap bisa dipakai
- Skor radar live 0–100 yang metodenya dijelaskan di halaman: poin ukuran market cap + poin rasio volume/market cap + basis 25 − penalti volatilitas 24 jam
- Board ranking token Solana + protokol tanpa token (data contoh berlabel)
- Filter: cari nama/simbol/kategori, jenis (token/protokol), risiko, urutan (skor / likuiditas / umur pool)
- Detail per item: alasan ranking, likuiditas, umur pool, market cap, volume, mint authority, freeze authority, holder terbesar (contoh)
- Untuk protokol: status tanpa token, TVL contoh, dan langkah farming yang wajar (tanpa sybil)
- Bagian **“Cek sebelum swap”**: likuiditas, umur pool, mint authority, freeze authority, holder terbesar, slippage
- Cek format alamat token Solana (publik saja, base58 32–44 karakter) + link explorer publik
- `main.ts` (Node 22+, tanpa dependensi): ranking contoh, saringan protokol tanpa token & bukan wrapped/staked, dan adapter live CoinGecko + DefiLlama

## How CoinGecko API is used

CoinGecko API adalah **inti data pasar** aplikasi ini:

- Dashboard statis (GitHub Pages) mengambil data langsung dari endpoint publik `GET https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=100&page=1&price_change_percentage=24h` saat halaman dibuka — **tanpa API key di browser**
- Yang ditampilkan live: nama/simbol token, harga, perubahan 24 jam, market cap, volume 24 jam, rank, dan waktu update terakhir dari CoinGecko, dengan atribusi ke [CoinGecko](https://www.coingecko.com)
- Stablecoin (USDT, USDC, dll.) dikeluarkan dari board supaya token long-tail lebih terlihat; maksimal 24 token ditampilkan
- Skor radar live dihitung hanya dari data markets itu: poin ukuran market cap (log10) + poin rasio volume/market cap + basis 25 − penalti |perubahan 24 jam|. Rumusnya ditampilkan di detail tiap token
- Bila fetch gagal (rate-limit/CORS/jaringan), board live menampilkan pesan gagal dan board contoh berlabel tetap tersedia; angka contoh tidak pernah diklaim live
- Untuk pemakaian server-side dengan kuota lebih besar, `main.ts` membaca **API key hanya dari environment variable** `COINGECKO_API_KEY` (lihat `.env.example`). Key tidak di-hardcode dan tidak ditaruh di browser.

Catatan jujur: likuiditas pool, umur pool, holder terbesar, dan mint/freeze authority **tidak** tersedia dari endpoint markets CoinGecko. Skor live karena itu bukan bukti token aman; cek on-chain Solana / DEX tetap wajib sebelum swap.

## How Solana is used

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
cp .env.example .env   # lalu isi COINGECKO_API_KEY di .env (file ini di-gitignore)
export COINGECKO_API_KEY="key-kamu-di-sini"
node main.ts --live
```

Jangan commit API key ke GitHub. Pakai environment variable atau file `.env` yang di-gitignore.

## Batasan jujur

- Harga/market cap/volume/perubahan 24 jam di board atas adalah **data live CoinGecko**; board ranking di bawahnya tetap **data contoh berlabel**, dan skor live hanya perkiraan dari data pasar (bukan cek likuiditas/authority on-chain)
- Endpoint publik CoinGecko punya rate-limit; bila kena limit, board live menampilkan pesan gagal, bukan angka karangan
- Belum ada connect wallet sungguhan, belum ada swap, dan memang sengaja tidak ada transaksi
- Adapter server-side membaca CoinGecko + DefiLlama dan menyaring protokol; ranking protokol live penuh masih butuh snapshot DefiLlama tersegel dan data likuiditas/authority on-chain
- Ini bukan nasihat keuangan. Token long-tail sangat berisiko, termasuk rug dan likuiditas hilang
- Data pasar oleh [CoinGecko](https://www.coingecko.com). Prototipe ini dibuat untuk submission bounty Superteam x CoinGecko Long Tail (Consumer Apps)

## Struktur file

- `index.html` — halaman dashboard
- `styles.css` — tampilan
- `app.js` — fetch live CoinGecko + skor live, data contoh, filter, ranking, detail, cek alamat Solana
- `.env.example` — contoh variabel `COINGECKO_API_KEY` tanpa nilai asli (`.env` asli di-gitignore)
- `screenshots/dashboard.png` — screenshot board ranking
- `main.ts` — program Node 22 di root (ranking, saringan DefiLlama, adapter CoinGecko)
- `SUBMISSION.md` — draf teks submission + naskah video demo
- `package.json` — script jalan lokal
