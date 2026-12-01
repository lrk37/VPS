export type GameSlug = "cs16" | "cs2";

export interface GamePlan {
  id: string;
  game: GameSlug;
  gameName: string;
  name: string;
  slots: number;
  memoryGb: number;
  storageGb: number;
  monthlyPriceEur: number;
  summary: string;
}

export const PLANS: GamePlan[] = [
  { id: "cs16-12", game: "cs16", gameName: "Counter-Strike 1.6", name: "Tactical", slots: 12, memoryGb: 1, storageGb: 10, monthlyPriceEur: 4.99, summary: "For private matches and small groups." },
  { id: "cs16-24", game: "cs16", gameName: "Counter-Strike 1.6", name: "Community", slots: 24, memoryGb: 2, storageGb: 20, monthlyPriceEur: 8.99, summary: "For active public and clan communities." },
  { id: "cs16-32", game: "cs16", gameName: "Counter-Strike 1.6", name: "Megaserver", slots: 32, memoryGb: 3, storageGb: 30, monthlyPriceEur: 11.99, summary: "For full 32-player community servers." },
  { id: "cs2-12", game: "cs2", gameName: "Counter-Strike 2", name: "Competitive", slots: 12, memoryGb: 4, storageGb: 35, monthlyPriceEur: 9.99, summary: "For scrims, practice and private matches." },
  { id: "cs2-16", game: "cs2", gameName: "Counter-Strike 2", name: "Squad", slots: 16, memoryGb: 6, storageGb: 45, monthlyPriceEur: 14.99, summary: "For growing communities and regular play." },
  { id: "cs2-24", game: "cs2", gameName: "Counter-Strike 2", name: "Community Hub", slots: 24, memoryGb: 8, storageGb: 60, monthlyPriceEur: 21.99, summary: "For larger public servers and events." }
];

export const formatEuro = (amount: number): string =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(amount);