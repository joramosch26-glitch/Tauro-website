export const SNAPSHOT_LABEL = "31 dic 2026";

export const company = {
  name: "Tauro Painting",
  tagline: "Crafted with precision",
  owner: "Jose",
  phone: "(801) 928-9520",
  phoneHref: "tel:8019289520",
  email: "office@tauropainting.com",
  site: "https://www.tauropainting.com",
  instagram: "https://www.instagram.com/tauropainting",
  facebook: "https://www.facebook.com/tauropainting",
  handle: "@tauropainting",
};

export const instagramSnapshot = {
  followers: 3046,
  posts: 145,
  netFollowers30d: -20,
  asOf: SNAPSHOT_LABEL,
};

export const operationsSnapshot = {
  paintApplicants: 15,
  pendingDecisions: 4,
  knownDecisions: [
    "Piloto de contenido Día 1: aprobar, ajustar o descartar.",
    "Kids Village $599: elegir canal para preguntar.",
  ],
  asOf: SNAPSHOT_LABEL,
};

export const services = [
  {
    title: "Pintura interior",
    detail: "Paredes, techos, molduras y puertas, de la imprimación al detalle final.",
  },
  {
    title: "Pintura exterior",
    detail: "Siding, estuco, madera exterior y detalles de puertas y ventanas.",
  },
  {
    title: "Gabinetes y madera",
    detail: "Esmalte, tinte y acabados claros en gabinetes, puertas y carpintería.",
  },
  {
    title: "Casas a medida",
    detail: "Coordinación con constructores, diseñadores y propietarios, del recorrido al punch final.",
  },
];

export const serviceAreas = [
  "Orem",
  "Provo",
  "Lehi",
  "American Fork",
  "Pleasant Grove",
  "Alpine",
  "Highland",
  "Saratoga Springs",
  "Eagle Mountain",
  "Mapleton",
  "Springville",
  "Midway",
  "Park City",
];

export const weatherPlaces = [
  { name: "Midway", latitude: 40.5122, longitude: -111.4744 },
  { name: "Park City", latitude: 40.6461, longitude: -111.498 },
  { name: "Orem", latitude: 40.2969, longitude: -111.6946 },
] as const;

export type WeatherReading = {
  name: string;
  temperatureF: number | null;
  summary: string;
};

const WEATHER_LABELS: Record<number, string> = {
  0: "Despejado",
  1: "Mayormente despejado",
  2: "Parcialmente nublado",
  3: "Nublado",
  45: "Niebla",
  48: "Niebla",
  51: "Llovizna",
  53: "Llovizna",
  55: "Llovizna",
  61: "Lluvia",
  63: "Lluvia",
  65: "Lluvia fuerte",
  71: "Nieve",
  73: "Nieve",
  75: "Nieve fuerte",
  80: "Chubascos",
  81: "Chubascos",
  82: "Chubascos fuertes",
  85: "Chubascos de nieve",
  86: "Chubascos de nieve",
  95: "Tormenta",
};

export function weatherLabel(code: number | null): string {
  if (code === null) return "Sin dato";
  return WEATHER_LABELS[code] ?? "Condición variable";
}

export async function fetchWeather(): Promise<WeatherReading[]> {
  const latitude = weatherPlaces.map((place) => place.latitude).join(",");
  const longitude = weatherPlaces.map((place) => place.longitude).join(",");
  const url =
    "https://api.open-meteo.com/v1/forecast" +
    `?latitude=${latitude}&longitude=${longitude}` +
    "&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=America%2FDenver";

  const response = await fetch(url);
  if (!response.ok) throw new Error("weather");
  const payload = (await response.json()) as
    | { current?: { temperature_2m?: number; weather_code?: number } }
    | Array<{ current?: { temperature_2m?: number; weather_code?: number } }>;
  const rows = Array.isArray(payload) ? payload : [payload];

  return weatherPlaces.map((place, index) => {
    const current = rows[index]?.current;
    const temperature = current?.temperature_2m;
    const code = current?.weather_code;
    return {
      name: place.name,
      temperatureF: typeof temperature === "number" ? Math.round(temperature) : null,
      summary: weatherLabel(typeof code === "number" ? code : null),
    };
  });
}

export function formatFollowers(value: number): string {
  return value.toLocaleString("es-US");
}
