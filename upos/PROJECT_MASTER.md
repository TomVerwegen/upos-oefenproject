# PROJECT_MASTER — upos-oefenproject

> Het "paspoort" van het project. Wat hier staat is goedgekeurd door Tom.
> Wijzigen alleen via een besluit in [DECISIONS.md](DECISIONS.md).
> UPOS-versie: 1.0 · Projectgrootte: klein · Laatst bijgewerkt: 2026-12-20

## 1. Doel

Een oefenproject om de hele UPOS-route één keer echt te doorlopen (fase F van de UPOS-inrichting). Geen echte gebruikers.

## 2. Productvisie

Een enkele webpagina met een versienummer. Elke test verandert het versienummer, zodat je in één oogopslag ziet welke versie live staat.

## 3. Scope

**Wel:**
- Eén pagina, een automatische test, een bouwstap.
- De hele route testen: tak → controles → preview → goedkeuren → mergen → live → terugdraaien.

**Niet (bewust):**
- Database, inloggen, betaalde diensten.

## 4. Kernfuncties

| Functie | Prioriteit (MoSCoW) |
|---|---|
| Pagina met versienummer | Must |

## 5. Techniek

| Onderdeel | Keuze | Waarom |
|---|---|---|
| Voorkant | Gewone HTML-pagina | Simpelst mogelijk, niets dat stuk kan |
| Bouwen en testen | Node.js (ingebouwde testrunner) | Werkt met het standaard UPOS-controlebestand |
| Opslag / database | Geen | Niet nodig |
| Hosting | Vercel | Standaard binnen UPOS |

## 6. Kosten

Geen. GitHub (openbaar) en Vercel (Hobby) zijn gratis.

## 7. Testaanpak

- `npm test`: controleert dat de pagina Nederlands is, een titel heeft en een versienummer toont.
- GitHub draait bij elk pull request: bouwen, testen en geheimen-scan.

## 8. Projectspecifieke afspraken

- Dit project mag weg na fase F, als Tom dat wil.

## 9. Belangrijke afhankelijkheden

- De UPOS-repository: https://github.com/TomVerwegen/upos
