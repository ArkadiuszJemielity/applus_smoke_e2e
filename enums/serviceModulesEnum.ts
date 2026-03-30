export enum ServicePortalModule {
  anlagenverwaltung = "Anlagenverwaltung",
  seriennummernkarten = "Seriennummernkarten",
  servicevorgänge = "Servicevorgänge",
  serviceangebote = "Serviceangebote",
  serviceaufträge = "Serviceaufträge",
  wartungsverträge = "Wartungsverträge",
}

export enum ServiceAPWayModule {
  anlagenverwaltung = "Anlagenverwaltung",
  servicevorgänge = "Servicevorgänge",
  serviceangebote = "Serviceangebote",
  serviceaufträge = "Serviceaufträge",
  warenausgänge = "Warenausgänge",
  wartungsverträge = "Wartungsverträge",
  servicerechnungen = "Servicerechnungen",
  kalkulation = "Kalkulation",
  wissensdatenbank = "Wissensdatenbank",
  stammdaten = "Stammdaten",
}

export enum ServiceAPWaySubModule {
  // Anlagenverwaltung submodules
  anlageBearbeiten = "Anlage bearbeiten",
  anlagepositionenBearbeiten = "Anlagepositionen bearbeiten",
  zugewieseneVoraussetzungenBearbeiten = "Zugewiesene Voraussetzungen bearbeiten",
  chargenkarten = "Chargenkarten",
  seriennummernkarten = "Seriennummernkarten",
  anlagenhistorieErstellen = "Anlagenhistorie erstellen",
  // Servicevorgänge submodules
  servicevorgangBearbeiten = "Servicevorgang bearbeiten",
  serviceanfrageBearbeiten = "Serviceanfrage bearbeiten",
  serviceanfragenstatistikErstellen = "Serviceanfragenstatistik erstellen",
  aufgabenlisteBisHeute = "Aufgabenliste bis heute",
  aufgabenlisteHeute = "Aufgabenliste heute",
  // Serviceangebote submodules
  angebotBearbeiten = "Angebot bearbeiten",
  ressourcenzuordnungenAngebot = "Ressourcenzuordnungen",
  angebotsstatistikErstellen = "Angebotsstatistik erstellen",
  // Serviceaufträge submodules
  serviceauftragBearbeiten = "Serviceauftrag bearbeiten",
  serviceauftragstatistikErstellen = "Serviceauftragstatistik erstellen",
  // Warenausgänge submodules
  warenausgangBearbeiten = "Warenausgang bearbeiten",
  warenausgangsstatistikErstellen = "Warenausgangsstatistik erstellen",
  rücksendungBearbeiten = "Rücksendung bearbeiten",
  rücksendungsstatistikErstellen = "Rücksendungsstatistik erstellen",
  // Wartungsverträge submodules
  wartungsvertragBearbeiten = "Wartungsvertrag bearbeiten",
  wartungsstatistikErstellen = "Wartungsstatistik erstellen",
  wartungsrechnungenErstellen = "Wartungsrechnungen erstellen",
  // Servicerechnungen submodules
  rechnungenRückvergütungenBearbeiten = "Rechnungen/Rückvergütungen bearbeiten",
  rechnungsstatistikErstellen = "Rechnungsstatistik erstellen",
  // Kalkulation submodules
  wartungsvertragKalkulieren = "Wartungsvertrag kalkulieren",
  serviceauftragKalkulieren = "Serviceauftrag kalkulieren",
  protokollKalkulation = "Protokoll Kalkulation",
  zwischenergebnisseKalk = "Zwischenergebnisse Kalk.",
  // Wissensdatenbank submodules
  wdbBearbeiten = "WDB bearbeiten",
  sucheInDerWissensdatenbank = "Suche in der Wissensdatenbank",
  // Stammdaten submodules
  firmen = "Firmen",
  adressen = "Adressen",
  artikel = "Artikel",
  wartungsgruppen = "Wartungsgruppen",
  servicecodes = "Servicecodes",
  ursachencodes = "Ursachencodes",
  voraussetzungen = "Voraussetzungen",
  ressourcen = "Ressourcen",
  snkPrüfungen = "SNK-Prüfungen",
  serviceDienstpläne = "Service-Dienstpläne",
  checklisten = "Checklisten",
  reisekonditionen = "Reisekonditionen",
  ressourcenLagerZuordnung = "Ressourcen Lager Zuordnung",
}
