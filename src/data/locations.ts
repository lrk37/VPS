export interface PlannedLocation {
  city: string;
  country: string;
  code: string;
  note: string;
}

export const LOCATIONS: PlannedLocation[] = [
  { city: "Frankfurt", country: "Germany", code: "FRA", note: "Candidate first region, subject to provider, network and latency validation." },
  { city: "Vienna", country: "Austria", code: "VIE", note: "Potential second region after the first location is stable." }
];