# Alkemi Network Website (v1)

> Original Alkemi Network marketing site and press kit (2018–2020). HTML · CSS · JavaScript · Docker/Nginx.

<p>
<img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white" alt="CSS3" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JavaScript" />
<img src="https://img.shields.io/badge/Nginx-009639?style=flat-square&logo=nginx&logoColor=white" alt="Nginx" />
<img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Docker" />
</p>

The first Alkemi Network website, with a press kit (brand guidelines, logos, team photos) and contact and newsletter forms. It's served from an Nginx Docker image.

## How it works

- `newsite/` holds the main site, `press/` the press kit, and the root `index.html` is the landing page.

## Stack

HTML5, CSS3, JavaScript, Nginx, Docker

## Running locally

```bash
docker build -t alkemi-site . && docker run -p 8080:80 alkemi-site
```

## Credits

Built by Ben Cooper and me (2018–2020).

---
<sub>Part of <a href="https://github.com/warbuxx87">Ryan Breen's</a> work · <a href="https://www.linkedin.com/in/breen-ryan/">LinkedIn</a></sub>
