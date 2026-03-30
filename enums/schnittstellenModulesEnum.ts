export enum SchnittstellenPortalModule {
  fiBu = "FiBu",
  intrastat = "Intrastat",
  ediWebservices = "EDI Webservices",
  myOpenFactory = "MyOpenFactory",
  ekPreislistenImport = "EK-Preislisten-Import",
}

export enum SchnittstellenAPWayModule {
  ediDatenEinlesen = "EDI Daten einlesen",
  ediDatenVersenden = "EDI Daten versenden",
  businessIntegration = "Business Integration",
  applusMobile = "APplus Mobile",
  gaebBauwesen = "GAEB / Bauwesen",
  avalara = "Avalara",
}

export enum SchnittstellenAPWaySubModule {
  // EDI Daten einlesen submodules
  auftragsdatenEingehend = "Auftragsdaten eingehend",
  protokollDatenEinlesen = "Protokoll Daten einlesen",
  protokollAuftragEmpfangen = "Protokoll Auftrag empfangen",
  versNachrichtenEingang = "Vers. Nachrichten (Eingang)",
  ediwareneingang = "Ediwareneingang",
  ediliefrechnung = "Ediliefrechnung",
  // EDI Daten versenden submodules
  ecomDefinitionen = "ECom Definitionen",
  protokollAuftragAntwortSenden = "Protokoll AuftragAntwort senden",
  versNachrichtenAusgang = "Vers. Nachrichten (Ausgang)",
  // Business Integration submodules
  mappinginstanz = "Mappinginstanz",
  schemaabbildung = "Schemaabbildung",
  nachrichtenelement = "Nachrichtenelement",
  nachrichtenklasse = "Nachrichtenklasse",
  prüfreferenz = "Prüfreferenz",
  objektdeklarationen = "Objektdeklarationen",
  werkzeuge = "Werkzeuge",
  nachricht = "Nachricht",
  nachrichtenjournal = "Nachrichtenjournal",
  datentagebuch = "Datentagebuch",
  protokollAusgangsnachrichten = "Protokoll Ausgangsnachrichten",
  // APplus Mobile submodules
  datenübertragung = "Datenübertragung",
  dokumentenimport = "Dokumentenimport",
  exportierteDokumente = "Exportierte Dokumente",
  zuLöschendeDaten = "Zu löschende Daten",
  emailTemplates = "E-Mail Templates",
  // GAEB / Bauwesen submodules
  bauangebot = "Bauangebot",
  bauanfrage = "Bauanfrage",
  bauteilprojekt = "Bauteilprojekt",
  bauprojekt = "Bauprojekt",
  gewerk = "Gewerk",
  // Avalara submodules
  entityCodes = "Entity Codes",
  taxCodes = "Tax Codes",
  auditTrailProtokoll = "Audit Trail Protokoll",
  errorMessages = "Error Messages",
  healthCheck = "Health Check",
}
