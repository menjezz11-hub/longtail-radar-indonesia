// LongTail Radar Indonesia — prototipe
// Board live: fetch client-side ke endpoint PUBLIK CoinGecko (tanpa API key di browser).
// Board ranking di bawahnya: DATA CONTOH berlabel untuk demo detail/protokol.
// Adapter CoinGecko server-side ada di main.ts (API key dari env var).
// Jangan taruh API key di browser.

const SAMPLE_DATA = [
  { id:"contoh-sol-meme", type:"token", name:"Contoh Meme Solana", symbol:"CMEME", category:"Meme / Consumer", chain:"Solana",
    score:72, risk:"Tinggi", liquidityUsd:85000, poolAgeDays:3, marketCapUsd:420000, volume24hUsd:61000,
    mintAuthority:"Masih aktif (contoh)", freezeAuthority:"Sudah dicabut (contoh)", topHolderPct:18,
    mint:"11111111111111111111111111111111",
    why:"Volume naik tapi pool masih muda dan likuiditas tipis — khas long-tail yang harus dicek ekstra.",
    farming:null },
  { id:"contoh-sol-defi", type:"token", name:"Contoh DeFi Solana", symbol:"CDEFI", category:"DeFi", chain:"Solana",
    score:84, risk:"Sedang", liquidityUsd:1250000, poolAgeDays:210, marketCapUsd:18000000, volume24hUsd:940000,
    mintAuthority:"Sudah dicabut (contoh)", freezeAuthority:"Sudah dicabut (contoh)", topHolderPct:7,
    mint:"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
    why:"Likuiditas lebih dalam, umur pool lama, authority contoh sudah dicabut — risiko contoh lebih rendah dari meme baru.",
    farming:null },
  { id:"contoh-sol-ai", type:"token", name:"Contoh AI Agent Solana", symbol:"CAGENT", category:"AI Agents", chain:"Solana",
    score:78, risk:"Sedang", liquidityUsd:460000, poolAgeDays:64, marketCapUsd:5200000, volume24hUsd:310000,
    mintAuthority:"Sudah dicabut (contoh)", freezeAuthority:"Masih aktif (contoh)", topHolderPct:11,
    mint:"So11111111111111111111111111111111111111112",
    why:"Kategori AI agent sedang ramai di long-tail, tapi freeze authority contoh masih aktif — itu bendera kuning.",
    farming:null },
  { id:"contoh-proto-lending", type:"protocol", name:"Contoh Protokol Lending Tanpa Token", symbol:"—", category:"Lending", chain:"Solana / multi-chain",
    score:88, risk:"Sedang", liquidityUsd:null, poolAgeDays:null, marketCapUsd:null, volume24hUsd:null, tvlUsd:240000000,
    mintAuthority:"Tidak berlaku (belum ada token)", freezeAuthority:"Tidak berlaku (belum ada token)", topHolderPct:null,
    mint:null,
    why:"TVL contoh besar, belum punya token, dan bukan wrapped/staked product — kandidat launch bernilai tinggi bila suatu hari rilis token.",
    farming:["Pakai protokolnya secara wajar (supply/borrow kecil bila paham risikonya).","Ikuti pengumuman resmi soal points / testnet.","Simpan bukti aktivitas wallet publikmu; jangan pakai banyak wallet untuk sybil."] },
  { id:"contoh-proto-perp", type:"protocol", name:"Contoh Protokol Perp Tanpa Token", symbol:"—", category:"Derivatives", chain:"Multi-chain",
    score:81, risk:"Tinggi", liquidityUsd:null, poolAgeDays:null, marketCapUsd:null, volume24hUsd:null, tvlUsd:96000000,
    mintAuthority:"Tidak berlaku (belum ada token)", freezeAuthority:"Tidak berlaku (belum ada token)", topHolderPct:null,
    mint:null,
    why:"Volume contoh tinggi tapi produk derivatif berisiko; nilai launch bisa besar, risiko ikut besar.",
    farming:["Pelajari risiko leverage dulu — jangan trading hanya demi points.","Kalau ikut, pakai nominal yang siap hilang.","Pantau snapshot DefiLlama dan pengumuman resmi."] },
  { id:"contoh-proto-bridge", type:"protocol", name:"Contoh Bridge Tanpa Token", symbol:"—", category:"Bridge", chain:"Multi-chain",
    score:69, risk:"Sedang", liquidityUsd:null, poolAgeDays:null, marketCapUsd:null, volume24hUsd:null, tvlUsd:38000000,
    mintAuthority:"Tidak berlaku (belum ada token)", freezeAuthority:"Tidak berlaku (belum ada token)", topHolderPct:null,
    mint:null,
    why:"TVL contoh sedang, kategori bridge ramai pesaing — skor di bawah lending/perp contoh di atas.",
    farming:["Bridge nominal kecil lewat jalur resmi.","Cek fee dan waktu finality sebelum kirim.","Catat tx hash publik untuk bukti."] },
];

// Struktur adapter CoinGecko (dipakai server-side di main.ts, bukan di browser).
// Di browser kita hanya menampilkan bentuk datanya, tanpa API key.
const CoinGeckoAdapterShape = {
  baseUrl: "https://api.coingecko.com/api/v3",
  // Header key hanya di server: x-cg-demo-api-key / x-cg-pro-api-key dari COINGECKO_API_KEY
  endpoints: {
    markets: "/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc",
    coin: "/coins/{id}",
  },
  mapToRadarItem(coin) {
    return {
      id: coin.id, type: "token", name: coin.name, symbol: (coin.symbol || "").toUpperCase(),
      marketCapUsd: coin.market_cap ?? null, volume24hUsd: coin.total_volume ?? null,
      // Likuiditas, umur pool, mint/freeze authority TIDAK ada di CoinGecko markets:
      // harus dilengkapi dari data on-chain Solana / DEX sebelum ditampilkan sebagai live.
      liquidityUsd: null, poolAgeDays: null, mintAuthority: "Belum dicek", freezeAuthority: "Belum dicek",
    };
  },
};

const fmtUsd = (v) => v == null ? "—" : "US$" + Number(v).toLocaleString("en-US");
const $ = (id) => document.getElementById(id);

function filtered() {
  const q = $("q").value.trim().toLowerCase();
  const type = $("type").value, risk = $("risk").value, sort = $("sort").value;
  let rows = SAMPLE_DATA.filter((r) =>
    (!type || r.type === type) && (!risk || r.risk === risk) &&
    (!q || `${r.name} ${r.symbol} ${r.category}`.toLowerCase().includes(q)));
  const key = { score:"score", liquidity:"liquidityUsd", age:"poolAgeDays" }[sort];
  rows.sort((a,b) => (b[key] ?? -1) - (a[key] ?? -1));
  return rows;
}

function render() {
  const rows = filtered();
  $("count").textContent = `(${rows.length} item contoh)`;
  $("empty").hidden = rows.length > 0;
  $("board").innerHTML = rows.map((r) => `
    <button class="card" data-id="${r.id}" type="button">
      <span class="tag">${r.type === "token" ? "Token Solana" : "Protokol tanpa token"}</span>
      <span class="tag">${r.category}</span>
      <h3>${r.name} ${r.symbol !== "—" ? "(" + r.symbol + ")" : ""}</h3>
      <div class="score">${r.score}<small class="muted">/100 skor contoh</small></div>
      <p>Risiko contoh: <strong class="risk-${r.risk}">${r.risk}</strong><br>
      ${r.type === "token"
        ? `Likuiditas contoh: ${fmtUsd(r.liquidityUsd)} • Umur pool: ${r.poolAgeDays} hari`
        : `TVL contoh: ${fmtUsd(r.tvlUsd)}`}</p>
    </button>`).join("");
  document.querySelectorAll(".card").forEach((el) =>
    el.addEventListener("click", () => showDetail(el.dataset.id)));
}

function showDetail(id) {
  const r = SAMPLE_DATA.find((x) => x.id === id);
  if (!r) return;
  $("detail").innerHTML = `
    <h2>${r.name} ${r.symbol !== "—" ? "(" + r.symbol + ")" : ""}</h2>
    <p><span class="tag">${r.category}</span> <span class="tag">${r.chain}</span>
       <span class="tag">Data contoh</span></p>
    <p><strong>Kenapa ranking segini?</strong> ${r.why}</p>
    <table>
      <tr><th>Skor radar contoh</th><td>${r.score}/100</td></tr>
      <tr><th>Risiko contoh</th><td class="risk-${r.risk}">${r.risk}</td></tr>
      ${r.type === "token" ? `
      <tr><th>Likuiditas contoh</th><td>${fmtUsd(r.liquidityUsd)}</td></tr>
      <tr><th>Umur pool contoh</th><td>${r.poolAgeDays} hari</td></tr>
      <tr><th>Market cap contoh</th><td>${fmtUsd(r.marketCapUsd)}</td></tr>
      <tr><th>Volume 24 jam contoh</th><td>${fmtUsd(r.volume24hUsd)}</td></tr>
      <tr><th>Mint authority</th><td>${r.mintAuthority}</td></tr>
      <tr><th>Freeze authority</th><td>${r.freezeAuthority}</td></tr>
      <tr><th>Holder terbesar contoh</th><td>${r.topHolderPct}%</td></tr>
      <tr><th>Alamat mint contoh</th><td><code>${r.mint}</code></td></tr>`
      : `<tr><th>TVL contoh</th><td>${fmtUsd(r.tvlUsd)}</td></tr>
         <tr><th>Status token</th><td>Belum ada token (contoh) — bukan wrapped/staked product</td></tr>`}
    </table>
    ${r.farming ? `<h3>Langkah farming yang wajar</h3><ol>${r.farming.map((s)=>`<li>${s}</li>`).join("")}</ol>` : ""}
    <p class="muted">Ingat: angka di atas contoh untuk demo. Sebelum keputusan apa pun, hubungkan CoinGecko API + data on-chain Solana dan cek ulang likuiditas, umur pool, serta mint/freeze authority secara live.</p>`;
  $("detail").scrollIntoView({ behavior:"smooth", block:"start" });
}

// Cek format alamat Solana: base58, 32–44 karakter. Hanya format, bukan bukti token aman.
function isSolanaAddressFormat(s) {
  return /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(s.trim());
}
$("addrForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("addr").value.trim();
  $("addrResult").textContent = !v ? "Masukkan alamat dulu."
    : isSolanaAddressFormat(v)
      ? `Format alamat Solana terlihat valid (${v.length} karakter, base58). Ini BUKAN bukti token aman — tetap cek likuiditas, umur pool, dan mint/freeze authority. Lihat publik di explorer: https://solscan.io/token/${v}`
      : "Format tidak terlihat seperti alamat Solana (harus base58, 32–44 karakter, tanpa 0 O I l).";
});

["q","type","risk","sort"].forEach((id) => $(id).addEventListener("input", render));
render();

// ---------- Board live CoinGecko (endpoint publik, TANPA API key) ----------
// Stablecoin dikeluarkan supaya token long-tail terlihat; ini pilihan tampilan,
// bukan klaim bahwa daftar ini lengkap.
const STABLECOIN_IDS = new Set(["tether","usd-coin","usds","dai","first-digital-usd","paypal-usd","ethena-usde","usdt0","ondo-us-dollar-yield"]);
const LIVE_URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=100&page=1&price_change_percentage=24h";
let LIVE_DATA = [];

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const fmtPrice = (v) => v == null ? "—" : "US$" + Number(v).toLocaleString("en-US", { maximumFractionDigits: v < 1 ? 6 : 2 });
const fmtPct = (v) => v == null ? "—" : (v >= 0 ? "+" : "") + Number(v).toFixed(2) + "%";

// Skor radar live 0–100, HANYA dari data markets CoinGecko:
// - ukuran market cap (log10, cap US$10jt→~35 poin, US$1M→~30, US$100jt→~40, maks 45)
// - rasio volume24h/market cap (likuiditas pasar kasar, maks 30 poin)
// - penalti volatilitas: |perubahan 24 jam| besar mengurangi skor (maks −25)
// Ini BUKAN cek likuiditas pool / mint / freeze authority — itu harus on-chain.
function liveScore(coin) {
  const mcap = coin.market_cap ?? 0, vol = coin.total_volume ?? 0;
  const change = Math.abs(coin.price_change_percentage_24h ?? 0);
  const sizePts = mcap > 0 ? Math.min(45, Math.max(0, (Math.log10(mcap) - 5) * 7.5)) : 0;
  const ratio = mcap > 0 ? vol / mcap : 0;
  const volPts = Math.min(30, ratio * 60);
  const volPenalty = Math.min(25, change * 0.8);
  const score = Math.round(Math.max(0, Math.min(100, sizePts + volPts + 25 - volPenalty)));
  const risk = score >= 65 ? "Rendah" : score >= 45 ? "Sedang" : "Tinggi";
  return { score, risk, sizePts, volPts, volPenalty, ratio };
}

function renderLive() {
  $("liveCount").textContent = LIVE_DATA.length ? `(${LIVE_DATA.length} token live)` : "";
  $("liveBoard").innerHTML = LIVE_DATA.map((c) => {
    const s = liveScore(c);
    return `
    <button class="card" data-live-id="${esc(c.id)}" type="button">
      <span class="tag live-tag">Data live CoinGecko</span>
      <span class="tag">Rank #${c.market_cap_rank ?? "—"}</span>
      <h3>${esc(c.name)} (${esc((c.symbol || "").toUpperCase())})</h3>
      <div class="score">${s.score}<small class="muted">/100 skor radar live</small></div>
      <p>Risiko perkiraan: <strong class="risk-${s.risk}">${s.risk}</strong><br>
      Harga: ${fmtPrice(c.current_price)} (<span class="${(c.price_change_percentage_24h ?? 0) >= 0 ? "up" : "down"}">${fmtPct(c.price_change_percentage_24h)} 24 jam</span>)<br>
      Market cap: ${fmtUsd(c.market_cap)} • Volume 24 jam: ${fmtUsd(c.total_volume)}</p>
    </button>`;
  }).join("");
  document.querySelectorAll("[data-live-id]").forEach((el) =>
    el.addEventListener("click", () => showLiveDetail(el.dataset.liveId)));
}

function showLiveDetail(id) {
  const c = LIVE_DATA.find((x) => x.id === id);
  if (!c) return;
  const s = liveScore(c);
  $("detail").innerHTML = `
    <h2>${esc(c.name)} (${esc((c.symbol || "").toUpperCase())})</h2>
    <p><span class="tag live-tag">Data live CoinGecko</span> <span class="tag">Ekosistem Solana</span>
       <span class="tag">Update terakhir: ${esc(c.last_updated || "—")}</span></p>
    <table>
      <tr><th>Harga live</th><td>${fmtPrice(c.current_price)}</td></tr>
      <tr><th>Perubahan 24 jam</th><td>${fmtPct(c.price_change_percentage_24h)}</td></tr>
      <tr><th>Market cap live</th><td>${fmtUsd(c.market_cap)} (rank #${c.market_cap_rank ?? "—"})</td></tr>
      <tr><th>Volume 24 jam live</th><td>${fmtUsd(c.total_volume)}</td></tr>
      <tr><th>Skor radar live</th><td>${s.score}/100 — risiko perkiraan <strong class="risk-${s.risk}">${s.risk}</strong></td></tr>
    </table>
    <p><strong>Cara skor dihitung:</strong> poin ukuran market cap ${s.sizePts.toFixed(1)} + poin rasio volume/market cap ${s.volPts.toFixed(1)} (rasio ${(s.ratio * 100).toFixed(1)}%) + basis 25 − penalti volatilitas 24 jam ${s.volPenalty.toFixed(1)}.</p>
    <p class="muted">Yang <strong>belum</strong> dicek di sini: likuiditas pool, umur pool, mint authority, freeze authority, dan holder terbesar. Data itu tidak ada di endpoint markets CoinGecko, jadi jangan anggap skor ini bukti token aman. Cek dulu di explorer on-chain dan baca checklist “Cek sebelum swap” di bawah. Detail token di <a href="https://www.coingecko.com/en/coins/${esc(c.id)}" target="_blank" rel="noopener">CoinGecko</a>.</p>`;
  $("detail").scrollIntoView({ behavior:"smooth", block:"start" });
}

async function loadLive() {
  const status = $("liveStatus");
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch(LIVE_URL, { headers: { accept: "application/json" }, signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const coins = await res.json();
    if (!Array.isArray(coins) || coins.length === 0) throw new Error("respons kosong");
    LIVE_DATA = coins.filter((c) => !STABLECOIN_IDS.has(c.id)).slice(0, 24);
    const updated = LIVE_DATA[0]?.last_updated;
    status.innerHTML = `✅ <strong>Data live CoinGecko</strong> — ${LIVE_DATA.length} token ekosistem Solana (stablecoin dikeluarkan), update terakhir dari CoinGecko: ${esc(updated || "tidak dinyatakan")}. Data oleh <a href="https://www.coingecko.com" target="_blank" rel="noopener">CoinGecko</a>.`;
    renderLive();
  } catch (err) {
    LIVE_DATA = [];
    status.innerHTML = `⚠️ Data live CoinGecko gagal diambil (${esc(err.message || err)}; bisa karena rate-limit/CORS/jaringan). Board contoh berlabel di bawah tetap bisa dipakai — angka contoh <strong>bukan</strong> data live. Coba muat ulang halaman beberapa menit lagi.`;
    renderLive();
  }
}
if (typeof document !== "undefined" && $("liveBoard")) loadLive();

// Ekspor kecil untuk pengujian lokal di Node (tidak berpengaruh di browser).
if (typeof module !== "undefined") module.exports = { SAMPLE_DATA, isSolanaAddressFormat, CoinGeckoAdapterShape, liveScore, STABLECOIN_IDS, LIVE_URL };
