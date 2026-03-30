export enum AutomotivePortalModule {
  lieferabrufe = "Lieferabrufe",
  feinabrufe = "Feinabrufe",
  edlMeldungen = "EDL-Meldungen",
  transporte = "Transporte",
  gutschriftanzeigen = "Gutschriftanzeigen",
  rechnungsversand = "Rechnungsversand",
}

export enum AutomotiveAPWayModule {
  portale = "Portale",
  eingehendeAbrufe = "Eingehende Abrufe",
  ausgehendeAbrufe = "Ausgehende Abrufe",
  wareneingänge = "Wareneingänge",
  warenausgänge = "Warenausgänge",
  rechnungen = "Rechnungen",
  gutschriftanzeigen = "Gutschriftanzeigen",
  protokolle = "Protokolle",
  auswertungen = "Auswertungen",
  schnittstellen = "Schnittstellen",
  stammdaten = "Stammdaten",
}

export enum AutomotiveAPWaySubModule {
  // Portale submodules
  ediPartnerInfo = "EDI-Partner Info",
  // Eingehende Abrufe submodules
  lieferabrufBearbeiten = "Lieferabruf bearbeiten",
  feinabrufBearbeiten = "Feinabruf bearbeiten",
  produktionssynchronerAbruf = "Produktionssynchroner Abruf",
  rahmenvertragBearbeiten = "Rahmenvertrag bearbeiten",
  statistikDifferenzenliste = "Statistik Differenzenliste",
  statistikHistorieLieferabrufe = "Statistik Historie Lieferabrufe",
  // Ausgehende Abrufe submodules
  wareneingangBearbeiten = "Wareneingang bearbeiten",
  // Warenausgänge submodules
  transportBearbeitenAusgang = "Transport bearbeiten",
  speditionsauftragsdatenBearbeiten = "Speditionsauftragsdaten(Quittierung) bearbeiten",
  warenausgangBearbeiten = "Warenausgang bearbeiten",
  edlMeldungBearbeiten = "EDL-Meldung bearbeiten",
  edlBestandstransferBuchen = "EDL-Bestandstransfer buchen",
  // Rechnungen submodules
  rechnungAusgangBearbeiten = "Rechnung Ausgang bearbeiten",
  rechnungBearbeiten = "Rechnung bearbeiten",
  rechnungStapelverarbeitung = "Rechnung Stapelverarbeitung",
  // Gutschriftanzeigen submodules
  gutschriftanzeigeBearbeiten = "Gutschriftanzeige bearbeiten",
  rechnungenErstellen = "Rechnungen erstellen",
  // Protokolle submodules
  datenEinlesenUnspezifisch = "Daten einlesen (unspezifisch)",
  versionierteNachrichtenEingang = "Versionierte Nachrichten (Eingang)",
  lieferabrufeEinlesen = "Lieferabrufe einlesen",
  feinabrufeEinlesen = "Feinabrufe einlesen",
  produktionssynchroneAEinlesen = "Produktionssynchrone A. einlesen",
  edlMeldungenXmlPrüfung = "EDL-Meldungen XML-Prüfung",
  edlMeldungenEinlesen = "EDL-Meldungen einlesen",
  edlMeldungVerbuchen = "EDL-Meldung verbuchen",
  gaXmlPrüfung = "GA XML-Prüfung",
  gaEinlesen = "GA einlesen",
  gaZuordnen = "GA zuordnen",
  gaRechnungenErstellen = "GA-Rechnungen erstellen",
  transporteEinlesen = "Transporte einlesen",
  versionierteNachrichtenAusgang = "Versionierte Nachrichten (Ausgang)",
  transporteVersenden = "Transporte versenden",
  speditionsauftragVersendenQuittierungEinlesen = "Speditionsauftrag versenden/Quittierung einlesen",
  lieferabrufeVersenden = "Lieferabrufe versenden",
  warenanhängerErstellen = "Warenanhänger erstellen",
  warenausgang = "Warenausgang",
  // Auswertungen submodules
  zahlungsrückständeAlleAutomotiveWarenausgangsdokumente = "Zahlungsrückstände aller Automotive-Warenausgangspositionen",
  gaZahlungsrückstände = "GA-Zahlungsrückstände (Gutschriftanzeigen)",
  überfakturierteGa = "Überfakturierte GA (Gutschriftanzeigen)",
  edlLagerbestände = "EDL-Lagerbestände",
  artikelLagerBestände = "Artikel-Lager-Bestände",
  ladungsträgerKontoauszug = "Ladungsträger Kontoauszug",
  // Schnittstellen submodules
  schnittstelleKonfigurieren = "Schnittstelle konfigurieren",
  // Stammdaten submodules
  firma = "Firma",
  adresse = "Adresse",
  ediPartner = "EDI-Partner",
  artikel = "Artikel",
  artikelKundenBeziehungen = "Artikel-Kunden-Beziehungen",
  kundengruppe = "Kundengruppe",
  lager = "Lager",
  artikelLagerZuordnungen = "Artikel-Lager-Zuordnungen",
  artikelverpackungen = "Artikelverpackungen",
}
