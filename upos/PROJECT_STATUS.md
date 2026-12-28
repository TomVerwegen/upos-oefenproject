# PROJECT_STATUS — upos-oefenproject

> Waar staan we nu? Claude werkt dit bij na elke belangrijke werksessie.
> Laatst bijgewerkt: 2026-12-25 door Claude (na T003)

## Nu

| | |
|---|---|
| **Fase** | 5 Testen — afronding |
| **Bezig met** | T004 — slot op `main` en gedrag na terugdraaien testen |
| **Algemene stand** | Op schema |

## Wacht op Tom

- [ ] Pull request T004 bekijken en mergen; daarna kijken of de live-site op "Versie 1" blijft.
- [x] Project gekoppeld aan Vercel (2026-12-25).

## Taken

| Nr | Taak | Status |
|---|---|---|
| T001 | Projectstart: pagina "Versie 1", UPOS-documenten, controles | RELEASED (2026-12-25, PR #1) |
| T002 | Wijziging testen: pagina naar "Versie 2", via preview en merge live | RELEASED (2026-12-25, PR #2) |
| T003 | Terugdraaien testen: live-versie terug naar "Versie 1" in Vercel | Geslaagd (2026-12-25): live toont weer "Versie 1" |
| T004 | Slot op `main` testen | READY FOR REVIEW — directe upload naar `main` geweigerd door GitHub (geslaagd) |
| T005 | Testen of Claude Code in VS Code een pull request kan openen en een versielabel kan zetten | READY FOR REVIEW — pull request openen (PR #4) en versielabel zetten: beide geslaagd (2026-12-28) |

## Goedkeuringen

| Datum | Wat | Hoe vastgelegd |
|---|---|---|
| 2026-12-11 | Oefenproject aanmaken om UPOS te testen (fase F) | Chat |
| 2026-12-25 | T001 inhoudelijk akkoord ("staat goed") na bekijken preview | Chat; daarna door Tom gemerged (PR #1) |
| 2026-12-25 | T002 inhoudelijk akkoord na bekijken preview | Chat; daarna door Tom gemerged (PR #2) |
| 2026-12-25 | T003 terugdraaien, uitgevoerd door Tom in Vercel | Chat |

## Problemen en blokkades

- Versielabel (tag) zetten lukt Claude niet vanuit de chat-app: GitHub weigert het (403). Tom kan het via GitHub Releases doen.

## Risico's

| Risico | Kans | Gevolg | Wat doen we eraan |
|---|---|---|---|
| Geen echte risico's: oefenproject zonder gebruikers of data | – | – | – |

## Volgende stap

Na merge van T004: controleren of Vercel na de terugdraai niets automatisch live zet; daarna live-zettingen weer aanzetten en fase F afronden.
