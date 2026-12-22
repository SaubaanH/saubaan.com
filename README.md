# saubaan.com

Every push to `main` builds this site and deploys it to https://saubaan.com through GitHub Actions.
The domain is set in the repo under Settings > Pages, with DNS in Cloudflare.

    npm ci            # first time only
    npm run preview   # build and open http://localhost:4173

- `app.js`: projects, text, phone apps and desktop windows
- `scene.js`: 3D models, camera and lighting
- `style.css`: styles
- `resume.pdf` and `resume-1.png`: update both together

To undo a bad deploy: `git revert HEAD && git push`.
