# Kennisbestand – Zinotti

Bijgewerkt: 2026-12-23. Bron: publieke site https://www.zinotti.be/ (Wix).

## 1. Wie / wat

- **Pat Zinotti** (geboren 10 juni 1962, Gent/Merelbeke), geboortenaam Patrick Coppejans. Jazz/lounge/funk-pianist, producer, componist.
- Begon piano op 8 jaar, professioneel muzikant, veel ervaring met bekende Vlamingen.
- Label/merk: **Zinotti Productions** ("Composer – Producer – Pianist"), vroeger "zinotti lounge productions".
- Huidige focus: composities en nummers maken voor artiesten (arrangementen voor zangers en instrumentalisten; distributie, registratie, fysieke productie).
- Albums: *Forever You* (14/01/2011), *Sweet Inspiration* (14/09/2011), beide als Patrick Coppejans; *Late Again* (02/2013) als Zinotti, geproduceerd met Luigi Bongiovanni (band: Adrien Verderame, Luigi Bongiovanni, Xavier Puertas, Frank De Ruytter, Nico Schepers, Carlo Mertens).
- Duo-concept "Perle Italiane" (Hermano & Zinotti).

## 2. Contact en kanalen (van de huidige site)

- Management: zinottiproductions@gmail.com
- Booking: patzinotti@hotmail.com
- Tel: +32 475 76 53 65
- Adres: Hundelgemsesteenweg 304/4, 9820 Merelbeke
- YouTube @zinotti, Instagram patzinotti, Facebook PianistZinotti, Pinterest zinotti, Twitter pianistje
- Nieuwsbrief-inschrijving op de contactpagina.

## 3. Inventaris huidige site

| Pagina | URL | Opmerking |
|---|---|---|
| Home | `/` | Landing "Zinotti Productions" + knop naar `/kopie-van-home` |
| Zinotti | `/kopie-van-home` | Hoofdinhoud |
| Bio | `/bio` | NL-versie op `/blank-1` |
| Music | `/muziek` | Albums, singles, kerstmuziek; losse tracks en albums te koop via PayPal; iTunes-link |
| Foto's | `/pics` | Galerij |
| Contact | `/contact` | Zie sectie 2 |
| Italian Duo | `/home`, `/hermano` | Perle Italiane |
| Cursus B.P. | `/boek-bp` | Webshop + downloadflow |
| Downloadpagina's | `/download-bp1`, `/cursus-bp-new` (BP2), `/download-bp2-bis`, `/download-bp-3`, `/download-bp123` | Beveiligd met code |
| Forum | `/forum/meespeel-tracks/...` | Gratis meespeeltracks |
| GDPR | `/disclaimer` | Cookiebanner |

### Cursus Begeleidingspraktijk (BP) – moet blijven werken

Voor DKO-leerkrachten (begeleidingspraktijk, jazz/lichte muziek); improviseren en becijferde akkoorden in alle stijlen.

| Product | Prijs | Huidige downloadpagina | Inhoud download |
|---|---|---|---|
| BP1 | 22 EUR | `/download-bp1` | boek (PDF) + audio |
| BP2 (boek 53 p. + 55 audiotracks) | 25 EUR | `/cursus-bp-new` | boek (PDF) + 55 tracks |
| BP2 bis | 25 EUR | `/download-bp2-bis` | boek (PDF) + audio |
| BP3 | 22 EUR | `/download-bp-3` | boek (PDF) + audio |
| **Bundel BP1+2+2bis+3** | 72 EUR (i.p.v. 94 EUR) | `/download-bp123` | **alle 4 cursussen** |

Huidige flow: betaling via PayPal (ook creditcard als gast) -> mail met downloadcode -> code invoeren op downloadpagina -> download. Dit moet functioneel gelijkwaardig of beter worden overgenomen.

**Vereisten downloads (alle 5 producten, inclusief bundel):**
- Elk product, ook de bundel, is na betaling downloadbaar.
- Bundel geeft toegang tot alle 4 cursussen: per cursus een eigen zip (of één grote zip als extra optie), zodat een afgebroken download niet alles opnieuw vraagt.
- Downloadlink of code is persoonlijk, beperkt geldig (bv. 7 dagen / max. aantal downloads) en opnieuw aan te vragen via mail.
- Bestanden staan buiten de publieke webroot; enkel via de downloadservice bereikbaar.
- Oude Wix-URL's (`/download-bp1`, `/download-bp123`, ...) redirecten naar de nieuwe downloadpagina.
- Bestaande klanten met een Wix-code moeten nog kunnen downloaden (codes migreren of manueel nieuwe link sturen).

## 4. Kostenanalyse

### Huidig
- Wix: ca. 350 EUR/jaar (ca. 29 EUR/maand). Inclusief hosting, domein-/shopfuncties en eventueel apps.

### Nieuw op bestaande Hetzner CPX22 (Helsinki)
Prijzen zijn indicatief en wijzigen; controleer op https://www.hetzner.com/cloud en in de console.

| Post | Schatting |
|---|---|
| Server CPX22 | Staat er al: **marginale kost ca. 0 EUR** zolang de belasting past (statische site + kleine backend is verwaarloosbaar) |
| Floating IPv4 | ca. 3-4 EUR/maand (ca. 40-50 EUR/jaar). **Niet nodig**: één IP volstaat met hostname-routing in een reverse proxy |
| Backups Hetzner (+20%) | optioneel, ca. 1,5-2 EUR/maand |
| Domein zinotti.be | ca. 10-15 EUR/jaar (bij huidige registrar; kan los van Wix lopen) |
| Cloudflare DNS/CDN | gratis |
| TLS | Let's Encrypt, gratis |
| Betalingen | Mollie (Bancontact, iDEAL, kaart) of Stripe/PayPal: transactiekosten per verkoop, geen vast bedrag |
| E-mail | bestaande Gmail/Hotmail blijft; eventueel transactiemail via Brevo/Resend (gratis tier) |
| Media-opslag | cursus-zips en audiotracks op de server (paar GB) of Hetzner Object Storage (ca. 5 EUR/maand, enkel indien nodig) |

**Raming minimaal**: ca. 10-15 EUR/jaar (domein) + transactiekosten. **Raming comfortabel** (backups + floating IP): ca. 80-100 EUR/jaar.
**Besparing t.o.v. Wix**: ca. 250-340 EUR/jaar, tegen eigen onderhoudstijd (updates, back-ups, beveiliging).

### Belangrijk om te weten
- Server heeft 2 GB RAM: lichtgewicht stack (Caddy + statische site + kleine Node/Python-service of Docker). Geen WordPress tenzij RAM-ruimte gecontroleerd is.
- Controleer eerst wat er al op de server draait (`docker ps`, `free -h`, `ss -tlnp`).
- Floating IP toevoegen kan via CLI (zie sectie 6) maar is enkel zinvol voor failover/IP-migratie.

## 5. Technische aanpak (voorstel)

- **Frontend**: statische site (Astro of Hugo), snel en bijna onderhoudsvrij. Meertalig NL/EN.
- **Webshop cursus**: eigen kleine service: betaling (Mollie/Stripe/PayPal) -> webhook -> genereert downloadcode of tijdelijk getekende downloadlink -> mail naar klant. Bestaande codes/klanten migreren indien mogelijk.
- **Alternatief voor minder onderhoud**: Lemon Squeezy / Gumroad / Payhip voor digitale producten (commissie 5-10%, maar geen eigen betaallogica en btw-afhandeling inbegrepen). Afwegen tegen eigen oplossing.
- **Reverse proxy**: Caddy (automatische HTTPS), virtuele hosts per site.
- **Back-ups**: Hetzner snapshots of restic naar externe opslag.

### Zelf aanpassen door de eigenaar (CMS)

Vereiste: de eigenaar moet zonder technische kennis teksten, foto's, video's (YouTube-links), nieuws, portfolio-items en cursusinfo/prijzen kunnen toevoegen of wijzigen, via de browser, ook op gsm/tablet.

| Optie | Hoe werkt het | + | - |
|---|---|---|---|
| **Astro + Sveltia/Decap CMS** (aanbevolen) | Beheerpagina op `/admin`, eigenaar logt in en vult formulieren in; wijziging wordt opgeslagen in Git en de site herbouwt automatisch (GitHub Actions -> server) | Gratis, geen database, quasi geen serverbelasting, volledige historiek en terugdraaien mogelijk, veilig (statische site) | Wijziging staat pas na 1-2 min online; GitHub-account nodig voor de eigenaar |
| Grav (flat-file PHP-CMS) | Klassiek admin-paneel op de server | Direct online, geen Git | PHP + plugins onderhouden, meer aanvalsoppervlak |
| WordPress | Bekend admin-paneel | Zeer gebruiksvriendelijk, veel plugins | Database, veel updates, gevoelig voor hacks, zwaar voor 2 GB RAM |
| Headless CMS (Directus/Strapi) | Aparte CMS-app + database | Krachtig | Overkill, te zwaar voor deze server |

Keuze-afspraken:
- Content-types die de eigenaar zelf beheert: pagina's (bio, contact), **projecten/portfolio** (artiest, rol, YouTube/Spotify-link, foto), **video's**, nieuws/agenda, **cursussen** (titel, beschrijving, prijs, trailer).
- Media: foto's via het CMS uploaden (automatisch verkleind bij build); video's altijd via YouTube-link, niet uploaden.
- Cursusbestanden (zips) wijzigen zelden: beheer via een aparte upload in het admin van de downloadservice of door de beheerder, niet in Git.
- Korte handleiding (1 A4 met screenshots) voor de eigenaar voorzien bij oplevering.
- **Privacy**: GDPR/cookiepagina overnemen, geen onnodige trackers; nieuwsbrief via dubbele opt-in.

## 6. Hetzner CLI (hcloud)

`hcloud` is op deze machine **nog niet geïnstalleerd**. Installatie: `winget install Hetzner.hcloud` (of scoop/choco), daarna een context aanmaken met een API-token (nooit in de repo opslaan).

```powershell
hcloud context create zinotti
hcloud server describe 172564857
hcloud floating-ip create --type ipv4 --home-location hel1 --name zinotti-fip
hcloud floating-ip assign zinotti-fip 172564857
```

Op de server moet het floating IP nog als extra adres op de interface staan (netplan).

## 7. DNS en parallelle test (Cloudflare)

1. A-record (en AAAA) voor een testhostname -> 37.27.85.64 / IPv6. Eerst op "DNS only" voor certificaatuitgifte, later eventueel proxied.
2. Wix blijft op `www.zinotti.be` tot de test geslaagd is. Het hoofd-domein blijft dus ongewijzigd.
3. Cutover: A/AAAA van `zinotti.be` en `www` naar de server; lage TTL (300 s) enkele dagen vooraf.
4. Controleer waar het domein geregistreerd is. Staat het bij Wix, dan eerst transfer naar een andere registrar (bv. DNS Belgium-geaccrediteerd) **vóór** het Wix-abonnement stopt.
5. Redirects van oude Wix-URL's behouden (`/boek-bp`, `/muziek`, `/bio`, enz.) voor SEO en bestaande links.

## 8. Strategie: focus op componeren voor artiesten

Zeker aanpassen aan de site: de huidige homepage is al in lijn met "Zinotti Productions", maar de muziekshop (losse nummers per stuk) is achterhaald.

Ideeën:
- **Nummerverkoop stoppen** op eigen site; muziek verdelen via Spotify/Apple Music/Bandcamp (distributeur zoals DistroKid of Amuse) en tonen via embeds.
- **YouTube als etalage**: korte video's van composities, making-of, arrangementen, "piano-cover van jouw song"-demo's. Dit trekt ook artiesten aan die een nummer willen.
- **Aanbod voor artiesten**: pakketten (compositie, arrangement, producer, demo, volledige productie) met richtprijzen, portfolio van geluidsfragmenten en referenties van bekende Vlamingen (enkel met toestemming).
- **Lead-formulier** i.p.v. alleen e-mail: type project, genre, deadline, budget.
- **Cursus blijft cashcow**: meer zichtbaarheid (preview-fragmenten, trailer, testimonials van DKO-leerkrachten), bundelkorting en eventueel e-learning/video-lessen als uitbreiding.
- **Video-minded**: korte reels/shorts (YouTube Shorts, Instagram) hergebruiken op de site.

## 9. Open vragen

1. Waar is het domein zinotti.be geregistreerd (Wix of extern)?
2. Welke diensten draaien al op de Hetzner-server en hoeveel RAM/schijf is vrij?
3. Hoeveel cursussen worden jaarlijks verkocht en hoe wordt betaald (PayPal-account, btw-regime)?
4. Bestaande klanten met downloadcodes: lijst beschikbaar?
5. Wix-export van media (foto's, audio, cursusbestanden): zijn originelen lokaal beschikbaar?
6. Voorkeur: eigen shop-code of Payhip/Lemon Squeezy?
7. Gewenste testhostname en welk domein heeft een Cloudflare-zone?
8. Mogen referenties/namen van bekende Vlamingen publiek getoond worden?
9. Heeft de eigenaar een GitHub-account (of mag er een aangemaakt worden) voor het CMS? Wat wil hij zelf kunnen aanpassen?

## 10. Volgende stappen

1. `hcloud` installeren en serverstatus controleren.
2. Wix-inhoud en media exporteren/scrapen naar `site/`.
3. Skelet van de statische site opzetten.
4. Deploy-config (Caddy + docker-compose) in `deploy/`.
5. Cloudflare A-record voor parallelle test aanmaken.
