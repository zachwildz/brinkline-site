# Brinkline Deployment (GitHub + Vercel)

## 1) Create a GitHub repo and push

```bash
cd /Users/zachzmac/Documents/Playground/brinkline-site
git init
git add .
git commit -m "Initial Brinkline site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## 2) Import into Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repo.
3. Framework Preset: `Other`.
4. Root Directory: project root.
5. Build Command: leave empty.
6. Output Directory: leave empty.
7. Click **Deploy**.

## 3) Connect brinkline.net

1. In Vercel project: **Settings -> Domains -> Add**.
2. Add `brinkline.net` and `www.brinkline.net`.
3. At your domain registrar, create/update DNS records exactly as Vercel shows.

Typical records are:
- Apex `@`: `A` record to `76.76.21.21`
- `www`: `CNAME` to `cname.vercel-dns.com`

(Use the exact records Vercel gives you if they differ.)

## 4) SSL and go-live

- Wait for DNS propagation.
- Vercel will auto-issue SSL.
- Set `brinkline.net` as the primary domain in Vercel.

## Notes

- Main page: `index.html`
- About page: `about.html`
- Internal links are set to `index.html` for production.
