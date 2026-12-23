# Zinotti website – migratie van Wix naar eigen beheer

Doel: https://www.zinotti.be/ (Wix, ca. 350 EUR/jaar) overzetten naar een eigen gehoste site op de bestaande Hetzner-server.

Zie [KENNIS.md](KENNIS.md) voor achtergrond, inventaris van de huidige site, kostenanalyse en strategie.

## Uitgangspunten

- Grote lijnen van de bestaande site behouden; de cursus (Cursus B.P.) blijft verkocht worden en is prioriteit 1.
- Focus verschuift naar: componeren, produceren en arrangeren voor artiesten (Zinotti Productions).
- Parallelle test: nieuwe site op een tijdelijke hostname (Cloudflare A-record), Wix blijft intussen live.
- Na afronding: hostname `zinotti.be` / `www.zinotti.be` verhuist naar de nieuwe server.

## Doelomgeving

| Item | Waarde |
|---|---|
| Server | Hetzner CPX22 `ubuntu-2gb-hel1-JC` (ID 172564857) |
| IPv4 | 37.27.85.64 |
| IPv6 | 2a01:4f9:c01d:2774::/64 |
| DNS | Cloudflare |
| Floating IP | optioneel, via `hcloud` CLI (zie KENNIS.md) |

## Fasering

1. **Inventaris**: alle pagina's, media, downloads en betaalflow van Wix exporteren (zie KENNIS.md).
2. **Ontwerp**: statische site (Astro of Hugo) + kleine backend voor betaling en downloadcodes.
3. **Hosting**: k3s op de Hetzner-server, namespace `zinotti`, beheerd door ArgoCD (GitOps). Traefik-ingress + cert-manager (Let's Encrypt).
4. **Parallelle test**: https://zinotti.jc-data-automation.com (Cloudflare A-record, DNS only).
5. **Cutover**: DNS van `zinotti.be` naar de server, Wix-abonnement opzeggen (let op domeinhouder, zie KENNIS.md).

## Repo-structuur

```
zinotti/
  site/                     # Astro-website
    src/content/            # inhoud (beheerd via CMS): projecten, videos, cursussen, paginas
    src/data/site.json      # algemene info, diensten, contact
    public/admin/           # Sveltia CMS (beheerpagina /admin)
  Dockerfile                # build Astro -> nginx-unprivileged image
  deploy/nginx.conf         # webserver + redirects oude Wix-URL's
  deploy/k8s/               # Kustomize: deployment, service, ingress (namespace zinotti)
  deploy/argocd/zinotti.yaml# ArgoCD Application (eenmalig toepassen)
  .github/workflows/build.yml # image naar ghcr + image-tag bump in git -> ArgoCD sync
```

## Deploy-flow

1. Push naar `main` (ook CMS-wijzigingen) -> GitHub Actions bouwt `ghcr.io/jc-automation-prog/zinotti:<sha>`.
2. Workflow schrijft de nieuwe tag in `deploy/k8s/kustomization.yaml` en commit.
3. ArgoCD (app `zinotti`, auto-sync) rolt de nieuwe versie uit.

Eenmalig: `kubectl apply -f deploy/argocd/zinotti.yaml` en het ghcr-package `zinotti` publiek zetten.

## Lokaal draaien

```powershell
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # output in site/dist
```

Achter de bedrijfsproxy faalt npm met `UNABLE_TO_GET_ISSUER_CERT_LOCALLY`: exporteer de Windows-rootcertificaten naar een PEM en gebruik `npm install --cafile=<pem>`.

## Nog te doen voor livegang

- OAuth-login voor de eigenaar in het CMS instellen.
- Fase 2: eigen betaal- en downloadservice (tot dan verwijzen de koopknoppen naar de Wix-cursuspagina).
- Cutover: ingress-host uitbreiden met `zinotti.be` en `www.zinotti.be`, DNS omzetten.

## Open vragen

Zie sectie "Open vragen" in [KENNIS.md](KENNIS.md).
