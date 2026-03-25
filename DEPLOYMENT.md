# Permanent Deployment

This app is now configured for three static hosting options.

## Vercel

1. Sign in to [Vercel](https://vercel.com/).
2. Import this folder as a project.
3. Framework preset: `Other`.
4. Build command: leave empty.
5. Output directory: `.`.
6. Deploy.

## Netlify

1. Sign in to [Netlify](https://app.netlify.com/).
2. Add a new site from your local repo or uploaded folder.
3. Build command: `echo Static site ready`.
4. Publish directory: `.`.
5. Deploy.

## GitHub Pages

1. Create a GitHub repository and upload this project.
2. Push to the `main` branch.
3. In GitHub repository settings, enable Pages with `GitHub Actions` as the source.
4. The workflow in `.github/workflows/deploy-pages.yml` will publish the site automatically.

## Important Note

This app stores user/demo data in browser `localStorage`, so each device keeps its own local data.
