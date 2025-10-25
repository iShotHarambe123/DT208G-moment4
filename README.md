# 📚 Ramschema - Kurstabell

En Angular-app som visar kurser från Mittuniversitetet i en snygg tabell med sök- och sorteringsfunktioner.

## 🎯 Vad gör appen?

- 📋 Visar alla kurser i en tabell
- 🔍 Sök efter kurser (kurskod eller namn)
- 🔄 Sortera kurser efter kod, namn eller progression
- 📱 Fungerar på mobil och dator
- ⚡ Laddar data från en webbtjänst

## 🏗️ Projektstruktur

```
Uppgift 4/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── course-table/     # Huvudkomponenten för kurstabellen
│   │   ├── models/
│   │   │   └── course.interface.ts  # Definierar hur kursdata ser ut
│   │   ├── services/
│   │   │   └── course.service.ts    # Hämtar data från webbtjänsten
│   │   └── app.ts               # Huvudkomponenten
│   ├── main.ts                  # Startar Angular-appen
│   ├── index.html               # HTML-sidan
│   └── styles.scss              # Global styling
├── package.json                 # Projektinställningar
└── README.md                    # Den här filen
```

## 🧠 Hur koden fungerar

### 📊 Course Interface

Definierar hur varje kurs ska se ut:

```typescript
export interface Course {
  code: string; // Kurskod som "dt208g"
  coursename: string; // Kursnamn
  progression: 'A' | 'B'; // Progression A eller B
  syllabus: string; // Länk till kursplan
}
```

### 🔧 CourseService

Hämtar kursdata från webbtjänsten:

- Använder Angular's HttpClient
- Returnerar en Observable med alla kurser
- Hanterar fel om något går snett

### 📋 CourseTableComponent

Huvudkomponenten som visar kurstabellen:

**Vad den gör:**

- Laddar kurser när appen startar
- Filtrerar kurser baserat på sökterm
- Sorterar kurser efter valt fält
- Visar laddningsindikator
- Hanterar felmeddelanden

**Angular Signals:**

- `courses` - Alla kurser från API:et
- `searchTerm` - Vad användaren söker efter
- `sortField` - Vilket fält som sorteras på
- `loading` - Om data laddas just nu
- `error` - Felmeddelande om något går fel

## ✨ Funktioner

✅ Visa alla kurser i en tabell  
✅ Sök efter kurskod eller kursnamn  
✅ Sortera efter kod, namn eller progression  
✅ Responsiv design för mobil  
✅ Laddningsindikator  
✅ Felhantering

## 🎓 Vad jag lärde mig

- Angular komponenter och services
- TypeScript interfaces för datastruktur
- Angular Signals för reaktiv data
- HTTP-anrop med Observable
- Felhantering i Angular

## 💡 Tekniska val

**Angular istället för vanilla JavaScript:**

- Bättre struktur för större appar
- Inbyggd HTTP-klient
- Reaktiva uppdateringar med Signals
- TypeScript-stöd från början

**Signals istället för vanliga variabler:**

- Automatiska uppdateringar när data ändras
- Bättre prestanda
- Enklare att följa dataflödet

**Standalone komponenter:**

- Modernare Angular-approach
- Mindre boilerplate-kod
- Enklare att förstå

---
