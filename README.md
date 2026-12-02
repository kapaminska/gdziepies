# GdziePies

Responsywna aplikacja webowa do zgłaszania i poszukiwania zaginionych oraz znalezionych psów i kotów. GdziePies zbiera ogłoszenia w jednym miejscu — z filtrami, komentarzami i możliwością oznaczenia zwierzęcia jako odnalezione — zamiast rozpraszać je po grupach w mediach społecznościowych.

![Strona główna GdziePies](docs/screenshots/home.png)

Szczegółowy opis produktu i wymagań MVP: [`.ai/PRD.md`](.ai/PRD.md).

## Funkcjonalności (MVP)

- Rejestracja i logowanie (e-mail / hasło)
- Dodawanie, edycja i usuwanie ogłoszeń (zaginiony / znaleziony)
- Lista ogłoszeń, siatka najnowszych na stronie głównej, strona szczegółów
- Wyszukiwanie i filtrowanie (gatunek, lokalizacja, wielkość, kolor, wiek, data)
- Komentarze z opcją „Widziałem/am to zwierzę”
- Udostępnianie linku do ogłoszenia, zgłaszanie nadużyć
- Dane kontaktowe widoczne tylko dla zalogowanych użytkowników

## Stack technologiczny

- [Astro](https://astro.build/) 5 — strony i API
- [React](https://react.dev/) 19 — interaktywne komponenty
- [TypeScript](https://www.typescriptlang.org/) 5
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Shadcn/ui](https://ui.shadcn.com/) (Radix UI)
- [Supabase](https://supabase.com/) — baza danych i uwierzytelnianie

### Testy

- [Vitest](https://vitest.dev/) — testy jednostkowe
- [React Testing Library](https://testing-library.com/react)
- [Playwright](https://playwright.dev/) — testy E2E

### Hosting (docelowo)

- [Cloudflare Pages](https://pages.cloudflare.com/)

## Wymagania

- Node.js v22.14.0 (patrz `.nvmrc`)
- npm
- Projekt Supabase (URL i klucz anon)

## Uruchomienie lokalne

1. Sklonuj repozytorium i przejdź do katalogu projektu.

2. Zainstaluj zależności:

```bash
npm install
```

3. Skopiuj zmienne środowiskowe i uzupełnij wartości:

```bash
cp .env.example .env
```

W pliku `.env` ustaw m.in. `SUPABASE_URL` i `SUPABASE_KEY` (oraz `PUBLIC_SUPABASE_*`, jeśli są używane w projekcie).

4. Uruchom serwer deweloperski:

```bash
npm run dev
```

5. Build produkcyjny:

```bash
npm run build
```

## Przydatne skrypty

| Skrypt | Opis |
|--------|------|
| `npm run dev` | Serwer deweloperski |
| `npm run build` | Build produkcyjny |
| `npm run preview` | Podgląd builda |
| `npm run lint` / `lint:fix` | ESLint |
| `npm run test` | Vitest |
| `npm run test:e2e` | Playwright |
| `npm run check:supabase` | Weryfikacja konfiguracji Supabase |

Pełna lista: `package.json`.

## Struktura projektu

```text
.
├── src/
│   ├── layouts/       # Layouty Astro
│   ├── pages/         # Strony i routing
│   │   └── api/       # Endpointy API
│   ├── middleware/    # Middleware Astro
│   ├── db/            # Klient i typy Supabase
│   ├── types.ts       # Wspólne typy
│   ├── components/    # Komponenty Astro i React
│   │   └── ui/        # Shadcn/ui
│   ├── lib/           # Serwisy i helpery
│   └── assets/        # Zasoby wewnętrzne
├── public/            # Pliki publiczne
├── docs/screenshots/  # Zrzuty ekranu (README, portfolio)
├── scripts/           # Skrypty pomocnicze (seed, użytkownicy, API)
└── .ai/               # Dokumentacja produktu i specyfikacje
```

## Rozwój z AI

Reguły dla Cursor znajdują się w `.cursor/rules/`. Instrukcje dla GitHub Copilot: `.github/copilot-instructions.md`.

## Licencja

MIT