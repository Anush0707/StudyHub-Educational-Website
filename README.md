# StudyHub

[Open StudyHub on Netlify](https://studyyyhub1.netlify.app/) · [Project report](docs/StudyHub_Report.pdf) · [Screenshot walkthrough](docs/Walkthrough.md)

StudyHub is a first-year CIAP microproject at Shah and Anchor Kutchhi Engineering College, Mumbai. It brings a searchable notes catalog, a student question board and a five-question quiz together in one browser-based prototype. Our project focuses on **SDG 4 — Quality Education**.

![StudyHub homepage with links to the notes catalog and quiz](docs/screenshots/home.jpg)

## Try it in two minutes

1. Open **Notes**, select **Computer Science** and search for `scheduling`. One of the six sample cards matches both filters.
2. Go to **Doubt Forum**, select **Ask a Doubt** and enter a sample name, a question and two comma-separated tags. The new post appears first. Refreshing restores the sample questions.
3. Open **Quiz**, answer all five questions, then choose **See Results**. **Retake Quiz** resets the score.
4. Switch to dark mode and open another page. The theme follows you across pages.
5. To try the account flow, open **Log In** in a private browser window and use the demo details shown on the form. Log out and close the private window afterwards.

> **Classroom demo only.** Never enter a real password or personal information. The account form stores sample credentials in plain text in browser local storage. Signing out clears the current session, while the account remains until the browser data is cleared. The site has no authentication server.

## Run locally

Download the ZIP from **Code → Download ZIP** on GitHub, extract it and open the folder in VS Code. Use Live Server on `index.html`, or run the following command from the project folder with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

On Windows, substitute `py` for `python` if needed. Visit [localhost:8000](http://127.0.0.1:8000/) and press **Ctrl+C** in the terminal to stop. There is no build step or database setup. An internet connection loads the optional Google Fonts and Picsum images.

## Project files

| File | What to look for |
| --- | --- |
| [index.html](index.html) | Home page, main navigation and feature links |
| [login.html](login.html) | Local registration, sign-in and account view |
| [notes.html](notes.html) | Search and subject filters for six sample cards |
| [forum.html](forum.html) | Question form, subject tags and temporary posts |
| [quiz.html](quiz.html) | Answer feedback, progress, score and retake |
| [leaderboard.html](leaderboard.html) | Five example contributor rankings |
| [about.html](about.html) | SDG 4 goal and project team |
| [contact.html](contact.html) | Feedback form with local validation |
| [style.css](style.css) | Responsive layouts, themes and transitions |
| [script.js](script.js) | Sample data, DOM updates and event handlers |

## What the demo covers

The sample PDF buttons show a message. The contact form does not send email. The leaderboard has fixed examples and each new forum question lasts only for the current page visit. The next development steps would be a shared database, moderated discussions, genuine study resources and server-side accounts.

The repository is based on the public StudyHub front end. It uses relative page links, one consistent About page, locally generated initials and clearer demo labels. The screenshots show this local copy. The existing Netlify deployment may look slightly different.

## Group 4 · First Year Cyber Security · 2026–27

| Team member | Project area |
| --- | --- |
| Shubham Dave | Frontend layout, colour scheme and dark mode |
| Anush Mishra | JavaScript, quiz logic, search filters and question form |
| Heer Khant | Notes and SDG 4 content |
| Vijay Parmar | Navigation, accessibility and forum testing |

The project areas follow the team credits on the [published About page](https://studyyyhub1.netlify.app/about1).
