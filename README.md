# Sandeep Kodam: portfolio

A static portfolio site (plain HTML/CSS/JS, with no build step) hosted free on GitHub Pages.

## Editing content

All text and links are in **`content.js`**. Open it, change the text, save, and upload it again.
To add a project, copy one `{ ... }` block in `projects`, paste it below, and edit it.
Images go in `assets/img/` as `.webp`, `.jpg` or `.png` files. Refer to an image by its file name without the extension (`img: "i26"`).
If you use a `.jpg` or `.png`, change `.webp` in the `img()` helper in `app.js`, or convert the image to WebP.

Your résumé is `assets/resume.pdf`. Replace that file to update it.

## Publish on GitHub Pages (free)

1. On github.com, create a **public** repository named **`sandeeptechiiot.github.io`**.
2. Upload every file in this folder: either use **Add file → Upload files** and drag the folder contents in, or run:
   ```bash
   git remote add origin https://github.com/sandeeptechiiot/sandeeptechiiot.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages** and set *Source* to “Deploy from a branch”, branch `main`, folder `/ (root)`.
4. After about a minute the site is live at **https://sandeeptechiiot.github.io**. That address is free and never expires.

## Use your own domain (optional)

1. At your domain registrar, add these DNS records:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `sandeeptechiiot.github.io`
2. In the repo, open **Settings → Pages → Custom domain**, enter the domain, save, and tick **Enforce HTTPS** once it’s available.

To keep an old domain working, set *URL forwarding (301)* at its registrar to the new address.

## Local preview

```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.
