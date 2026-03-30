export enum WerkstattsteuerungPortalModule {
  fertigungsfreigabe = "Fertigungsfreigabe",
  wssTerminal = "WSS-Terminal",
  aktuelleStempelungen = "Aktuelle Stempelungen",
  agZeiten = "AG-Zeiten",
  mitarbeiter = "Mitarbeiter",
  teams = "Teams",
}

export enum WerkstattsteuerungAPWayModule {
  mitarbeiterplanung = "Mitarbeiterplanung",
  fertigungsfreigabe = "Fertigungsfreigabe",
  meldungen = "Meldungen",
  protokolle = "Protokolle",
  stammdaten = "Stammdaten",
}

export enum WerkstattsteuerungAPWaySubModule {
  // Meldungen submodules
  aktuelleStempelungen = "Aktuelle Stempelungen",
  wssTerminal = "WSS-Terminal",
  agZeiten = "AG-Zeiten",
  // Protokolle submodules
  serverProtokoll = "Server-Protokoll",
  transferAgZeiten = "Transfer AG-Zeiten",
  // Stammdaten submodules
  mitarbeiter = "Mitarbeiter",
  telefonliste = "Telefonliste",
  teams = "Teams",
  kapazitätsstellen = "Kapazitätsstellen",
  maschinengruppen = "Maschinengruppen",
  unterbrechungsgründe = "Unterbrechungsgründe",
}
