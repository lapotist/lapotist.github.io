# lapotist.me

Personal homepage for [Lapotist](https://github.com/lapotist), built with HTML and CSS. Project descriptions link to the corresponding repositories.

## Local preview

```sh
python3 -m http.server 4173
```

Open `http://localhost:4173`. EtymoVocab is deployed from its own repository and is available on the live site.

## Deployment

Pushing `main` runs `.github/workflows/deploy-pages.yml`. The Pages custom domain must also be set to `lapotist.me` in the repository settings.
