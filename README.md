# Divyanshu Gupta | Full-Stack Developer & Visual Designer

[Visit my portfolio](https://portfolio.divyanshuu.workers.dev/) · [LinkedIn](https://linkedin.com/in/divyanshuuu) · [LeetCode](https://leetcode.com/u/divyanshulogn/)

![Divyanshu Gupta's portfolio banner](assets/social-preview.png)

I'm a Computer Science student based in Delhi, graduating in 2028. I built this portfolio with HTML, CSS and vanilla JavaScript to share my web projects, design interests and problem-solving practice.

## Projects

Select a project name to browse its source code.

| Project | Built with | Demo |
| --- | --- | --- |
| [Capacity Connect](https://github.com/divyanshu433/Capacity_Connect) | Node.js, Express.js, EJS, MySQL2, Bootstrap 5.3, bcryptjs | Source only |
| [Simon Game](https://github.com/divyanshu433/Simon--Game) | HTML, CSS, JavaScript | [Live demo](https://simon-game.divyanshuu.workers.dev/) |
| [Netflix Clone](https://github.com/divyanshu433/Netflix_Clone) | HTML, CSS | [Live demo](https://netflix-clone.divyanshuu.workers.dev/) |
| [Random Colour Generator](https://github.com/divyanshu433/Random_color_generator) | HTML, CSS, JavaScript | [Live demo](https://random-color-generator.divyanshuu.workers.dev/) |
| [Spotify Clone](https://github.com/divyanshu433/Spotify_clone) | HTML, CSS | [Live demo](https://spotify-clone.divyanshuu.workers.dev/) |

## Explore the site

- Browse projects with the project index, expand their details or open a screenshot gallery.
- Select a skill to see how I use it. My LeetCode section highlights 400+ problems solved using Java as my primary language.
- Try clicking **football** in About Me to play keep-ups.
- Prepare an email draft locally, then open Gmail, use a mail app or copy the draft. The site has no contact backend.

## Run locally

No package installation or build step is required. With Git and Python 3 installed, run the following commands.

~~~sh
git clone https://github.com/divyanshu433/My-portfolio.git
cd My-portfolio
python -m http.server 8080 --bind 127.0.0.1
~~~

Open [localhost on port 8080](http://127.0.0.1:8080/). On Windows, use `py` if the Python launcher is installed instead of `python`.

## Update the portfolio

| File | What to edit |
| --- | --- |
| `index.html` | Introduction, About Me, email address and social preview metadata |
| `data.js` | Projects, skills, availability, manual LeetCode count and optional CV |
| `main.js` | Social links, project navigation and email draft behavior |
| `gallery.js` | Screenshot viewer and controls |
| `motion.js` and `extras.js` | Motion, greetings and football interaction |
| `style.css`, `motion.css` and `extras.css` | Layout, colors and effects |

### Add a project

1. Save screenshots under `assets/` in a folder named for the project. Check for private information before publishing.
2. Copy an existing entry in `portfolio.projects` in `data.js`. Update its title, description, stack, repository and demo URL. Leave `demo` empty for an undeployed project.
3. Replace the gallery entries with the new image paths and captions. The first screenshot becomes the cover. Array order controls the project order.

### Enable the resume

The resume controls stay hidden while `cv` is empty. To enable them, add a public PDF at `assets/resume.pdf` and set `cv: 'assets/resume.pdf'` in `data.js`.

