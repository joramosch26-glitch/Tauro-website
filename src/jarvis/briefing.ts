import {
  company,
  formatFollowers,
  instagramSnapshot,
  operationsSnapshot,
  serviceAreas,
  services,
  type WeatherReading,
} from "./data";

export type BriefingStep = {
  panel: string;
  text: string;
};

export function buildBriefing(weather: WeatherReading[]): BriefingStep[] {
  const weatherLine = weather.length
    ? weather
        .map((reading) =>
          reading.temperatureF === null
            ? `${reading.name}: ${reading.summary}`
            : `${reading.name}, ${reading.temperatureF} grados, ${reading.summary.toLowerCase()}`,
        )
        .join(". ")
    : "Todavía no tengo el clima de Midway, Park City y Orem.";

  const decisions = operationsSnapshot.knownDecisions.join(" ");

  return [
    {
      panel: "core",
      text: `Bienvenido, ${company.owner}.`,
    },
    {
      panel: "core",
      text: `${company.name} está en línea. Te cuento el estado de la compañía.`,
    },
    {
      panel: "instagram",
      text: `En Instagram, ${company.handle} tiene ${formatFollowers(instagramSnapshot.followers)} seguidores y ${instagramSnapshot.posts} publicaciones, con datos al ${instagramSnapshot.asOf}. En los últimos 30 días el cambio neto fue de ${instagramSnapshot.netFollowers30d} seguidores.`,
    },
    {
      panel: "operations",
      text: `Hay ${operationsSnapshot.paintApplicants} aplicantes de pintura. Las finanzas todavía no tienen cifras cargadas.`,
    },
    {
      panel: "weather",
      text: `El clima ahora: ${weatherLine}.`,
    },
    {
      panel: "decisions",
      text: `Tienes ${operationsSnapshot.pendingDecisions} decisiones pendientes. Dos de ellas: ${decisions}`,
    },
    {
      panel: "services",
      text: `El trabajo de Tauro cubre ${services.map((service) => service.title.toLowerCase()).join(", ")}. Las zonas incluyen ${serviceAreas.slice(0, 6).join(", ")} y el resto de Utah County, además de Midway y Park City.`,
    },
    {
      panel: "contact",
      text: `La oficina atiende en el ${company.phone}, y el correo es ${company.email}.`,
    },
    {
      panel: "core",
      text: "¿En qué puedo ayudarte?",
    },
  ];
}

export function answerQuestion(question: string, weather: WeatherReading[]): string {
  const text = question.trim().toLowerCase();
  if (!text) return "Dime qué quieres revisar de Tauro Painting.";

  if (/instagram|seguidor|redes|publicacion/.test(text)) {
    return `Instagram ${company.handle} tiene ${formatFollowers(instagramSnapshot.followers)} seguidores y ${instagramSnapshot.posts} publicaciones al ${instagramSnapshot.asOf}. El cambio neto de 30 días fue ${instagramSnapshot.netFollowers30d}.`;
  }
  if (/aplicante|pintor|contrat/.test(text)) {
    return `Hay ${operationsSnapshot.paintApplicants} aplicantes de pintura, con el corte del ${operationsSnapshot.asOf}.`;
  }
  if (/clima|tiempo|temperatura|lluvia|nieve/.test(text)) {
    if (!weather.length) return "Todavía no pude leer el clima.";
    return weather
      .map((reading) =>
        reading.temperatureF === null
          ? `${reading.name}: ${reading.summary}.`
          : `${reading.name}: ${reading.temperatureF} grados, ${reading.summary.toLowerCase()}.`,
      )
      .join(" ");
  }
  if (/servicio|pintura|gabinete|exterior|interior/.test(text)) {
    return services.map((service) => `${service.title}: ${service.detail}`).join(" ");
  }
  if (/zona|ciudad|donde|dónde|utah|park city|orem/.test(text)) {
    return `Tauro trabaja en ${serviceAreas.join(", ")}.`;
  }
  if (/contacto|telefono|teléfono|correo|email|oficina/.test(text)) {
    return `La oficina está en el ${company.phone} y el correo es ${company.email}.`;
  }
  if (/decision|decisión|pendiente/.test(text)) {
    return `Hay ${operationsSnapshot.pendingDecisions} decisiones pendientes. Las que quedaron registradas: ${operationsSnapshot.knownDecisions.join(" ")}`;
  }
  if (/finanz|dinero|ingreso|revenue|cifra/.test(text)) {
    return "Las finanzas todavía no tienen cifras cargadas. Cuando las registres, el briefing puede leerlas.";
  }
  if (/marketplace|cuenta|contenido/.test(text)) {
    return "Esas secciones estaban en el prototipo anterior, pero no tengo el detalle de Marketplace, cuentas pendientes ni el paquete de contenido en este corte.";
  }
  return "Puedo contarte de Instagram, aplicantes, clima, servicios, zonas, contacto, decisiones o finanzas.";
}
