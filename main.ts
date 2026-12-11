// LongTail Radar Indonesia — main.ts (Node 22+, tanpa dependensi)
// Jalankan: node main.ts            -> tampilkan ranking contoh
//           node main.ts --live     -> coba ambil CoinGecko (butuh COINGECKO_API_KEY) + DefiLlama
// API key HANYA dari environment variable. Jangan hardcode key di file ini.

type RadarItem = {
  id: string;
  type: "token" | "protocol";
  name: string;
  symbol: string;
  category: string;
  score: number;
  risk: "Rendah" | "Sedang" | "Tinggi";
  note: string;
};

const SAMPLE: RadarItem[] = [
  { id: "contoh-proto-lending", type: "protocol", name: "Contoh Protokol Lending Tanpa Token", symbol: "-", category: "Lending", score: 88, risk: "Sedang", note: "TVL contoh besar, bukan wrapped/staked" },
  { id: "contoh-sol-defi", type: "token", name: "Contoh DeFi Solana", symbol: "CDEFI", category: "DeFi", score: 84, risk: "Sedang", note: "Likuiditas contoh dalam, pool lama" },
  { id: "contoh-proto-perp", type: "protocol", name: "Contoh Protokol Perp Tanpa Token", symbol: "-", category: "Derivatives", score: 81, risk: "Tinggi", note: "Volume contoh tinggi, risiko leverage" },
  { id: "contoh-sol-ai", type: "token", name: "Contoh AI Agent Solana", symbol: "CAGENT", category: "AI Agents", score: 78, risk: "Sedang", note: "Freeze authority contoh masih aktif" },
  { id: "contoh-sol-meme", type: "token", name: "Contoh Meme Solana", symbol: "CMEME", category: "Meme", score: 72, risk: "Tinggi", note: "Pool muda, likuiditas tipis" },
];

export function rank(items: RadarItem[]): RadarItem[] {
  return [...items].sort((a, b) => b.score - a.score);
}

export function isTokenlessProtocol(p: Record<string, unknown>): boolean {
  // Aturan make.fun: tanpa token, dan bukan wrapped/staked product.
  const name = String(p.name ?? "").toLowerCase();
  const category = String(p.category ?? "").toLowerCase();
  const symbol = p.symbol;
  const hasToken = typeof symbol === "string" && symbol.trim() !== "" && symbol.trim() !== "-";
  const wrappedOrStaked = /wrapped|staked|liquid staking/.test(name + " " + category);
  return !hasToken && !wrappedOrStaked;
}

async function fetchCoinGeckoSolana(): Promise<unknown> {
  const key = process.env.COINGECKO_API_KEY;
  if (!key) throw new Error("COINGECKO_API_KEY belum diset di environment. Klaim Analyst API key lalu export COINGECKO_API_KEY=... (jangan tulis key di kode).");
  const url = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&category=solana-ecosystem&order=market_cap_desc&per_page=50&page=1";
  const res = await fetch(url, { headers: { "x-cg-demo-api-key": key, accept: "application/json" } });
  if (!res.ok) throw new Error(`CoinGecko HTTP ${res.status}`);
  return res.json();
}

async function fetchDefiLlamaProtocols(): Promise<unknown> {
  const res = await fetch("https://api.llama.fi/protocols", { headers: { accept: "application/json" } });
  if (!res.ok) throw new Error(`DefiLlama HTTP ${res.status}`);
  return res.json();
}

async function main(): Promise<void> {
  const live = process.argv.includes("--live");
  console.log("LongTail Radar Indonesia");
  if (!live) {
    console.log("Mode contoh (bukan data live). Ranking contoh:");
    for (const [i, r] of rank(SAMPLE).entries()) {
      console.log(`${i + 1}. [${r.type}] ${r.name} (${r.symbol}) — skor ${r.score}, risiko ${r.risk} — ${r.note}`);
    }
    console.log("\nUntuk data live: COINGECKO_API_KEY=... node main.ts --live");
    return;
  }
  const [coins, protocols] = await Promise.all([fetchCoinGeckoSolana(), fetchDefiLlamaProtocols()]);
  const coinCount = Array.isArray(coins) ? coins.length : 0;
  const protoList = Array.isArray(protocols) ? protocols : [];
  const tokenless = protoList.filter((p) => isTokenlessProtocol(p as Record<string, unknown>));
  console.log(`CoinGecko: ${coinCount} token ekosistem Solana terbaca.`);
  console.log(`DefiLlama: ${protoList.length} protokol, ${tokenless.length} lolos saringan awal tanpa-token & bukan wrapped/staked.`);
  console.log("Langkah berikutnya: ranking tokenless berdasarkan TVL/umur/aktivitas, lalu lengkapi likuiditas + mint/freeze authority dari data on-chain Solana sebelum ditampilkan sebagai live.");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => { console.error(String(err?.message ?? err)); process.exitCode = 1; });
}
