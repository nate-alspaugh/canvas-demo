export interface CompanyData {
  symbol: string
  name: string
  sector: string
  price: number
  changePct: number
  description: string
  metrics: Array<{ label: string; value: string }>
  accent: string
}

export const COMPANIES: Record<string, CompanyData> = {
  AAPL: {
    symbol: "AAPL",
    name: "Apple Inc.",
    sector: "Technology · Consumer Electronics",
    price: 234.51,
    changePct: 1.24,
    description: "Designs, manufactures, and markets smartphones, personal computers, and wearables.",
    metrics: [
      { label: "Market Cap", value: "$3.52T" },
      { label: "P/E", value: "35.8" },
      { label: "Revenue (TTM)", value: "$391B" },
      { label: "Dividend", value: "0.43%" },
    ],
    accent: "#a3a3a3",
  },
  NVDA: {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    sector: "Technology · Semiconductors",
    price: 142.73,
    changePct: 3.41,
    description: "Designs graphics processors and AI accelerators for data centers, gaming, and professional visualization.",
    metrics: [
      { label: "Market Cap", value: "$3.48T" },
      { label: "P/E", value: "65.2" },
      { label: "Revenue (TTM)", value: "$113B" },
      { label: "Gross Margin", value: "75%" },
    ],
    accent: "#76b900",
  },
  MSFT: {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    sector: "Technology · Software Infrastructure",
    price: 418.92,
    changePct: 0.62,
    description: "Cloud, productivity, and AI platforms spanning Azure, Microsoft 365, and GitHub.",
    metrics: [
      { label: "Market Cap", value: "$3.11T" },
      { label: "P/E", value: "34.1" },
      { label: "Revenue (TTM)", value: "$245B" },
      { label: "Dividend", value: "0.72%" },
    ],
    accent: "#00a4ef",
  },
  GOOGL: {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    sector: "Communication Services · Internet",
    price: 172.18,
    changePct: -0.48,
    description: "Search, advertising, cloud, YouTube, Android, and moonshot bets.",
    metrics: [
      { label: "Market Cap", value: "$2.13T" },
      { label: "P/E", value: "24.3" },
      { label: "Revenue (TTM)", value: "$328B" },
      { label: "Gross Margin", value: "57%" },
    ],
    accent: "#4285f4",
  },
  TSLA: {
    symbol: "TSLA",
    name: "Tesla, Inc.",
    sector: "Consumer Cyclical · Auto Manufacturers",
    price: 241.05,
    changePct: -2.17,
    description: "Electric vehicles, energy storage, solar, and autonomous driving software.",
    metrics: [
      { label: "Market Cap", value: "$770B" },
      { label: "P/E", value: "68.4" },
      { label: "Revenue (TTM)", value: "$97B" },
      { label: "Gross Margin", value: "18%" },
    ],
    accent: "#e31937",
  },
}

export function getCompany(symbol: string): CompanyData | undefined {
  return COMPANIES[symbol.toUpperCase()]
}

export const PRESET_SYMBOLS = ["AAPL", "NVDA", "MSFT", "GOOGL", "TSLA"]
