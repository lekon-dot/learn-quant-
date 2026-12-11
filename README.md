# QuantPath

A free, no-build web app for learning quant trading one day at a time. 40 daily lessons with tasks, study links, a quiz, personal notes, a streak counter, and a 60-second mental-math drill. Progress is stored in your browser (localStorage).

## Run locally
Open `index.html` in a browser, or run `python -m http.server` in this folder.

## Put it on GitHub and host it free
1. Create a new repository on github.com (e.g. `quantpath`).
2. Upload `index.html`, `style.css`, `app.js`, `curriculum.js`, `README.md` (drag and drop works).
3. Go to Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. After a minute your app is live at `https://YOUR-USERNAME.github.io/quantpath/`. Add it to your phone's home screen to use it daily.

## Add or change lessons
Edit `curriculum.js`. Each day is an object with `t` (title), `track`, `learn`, `tasks`, `links`, and `quiz`. Add days by copying an existing object.

## Notes
For education only. This is not financial advice.

## Course library
The `course/` folder holds PDFs from MIT OpenCourseWare 18.05 (Introduction to Probability and Statistics, Spring 2022, Orloff and Bloom), licensed CC BY-NC-SA 4.0 for non-commercial use. The app's Library tab links to them. Source: https://ocw.mit.edu
