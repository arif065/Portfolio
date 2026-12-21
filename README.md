# Muhammad Arif Irfan bin Amir

**[Visit my portfolio](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/)** · [Projects](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#projects) · [About me](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#about) · [Experience](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#experience) · [Contact](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#contact)

I’m Arif Irfan, a computer science student from Ipoh, Perak. I’m majoring in Software Engineering at Universiti Sains Malaysia in Penang and expect to graduate in September 2028.

I enjoy working on problems where the way data is organised changes how an application behaves. In one project, I used an array to keep customers’ orders in sequence. In another, I mapped a tuition centre’s business rules to a relational database.

## Selected projects

Each project title opens its detailed view in the portfolio.

| Project | Year | What I worked on |
| --- | --- | --- |
| [Cloud Infrastructure Concept](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#cloud) | 2026 | Designed network layouts and system architecture diagrams for a cloud database concept. I also worked on the website copy and wireframe using HTML, CSS, JavaScript and WordPress. |
| [Food Ordering & Queue Management](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#queue) | 2026 | Built a Java Swing interface for submitting food orders and implemented a first-in, first-out queue using an array. |
| [IoT Cybersecurity Report](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#security) | 2026 | Used the NIST Cybersecurity Framework to analyse connected-device risks, assess ways to reduce them and document incident response. |
| [Tuition Centre Database](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#database) | 2025 | Turned business rules into an entity–relationship diagram and wrote the Oracle SQL schema, normalising tables to third normal form. |
| [Task Management Desktop App](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#tasks) | 2025 | Built a JavaFX interface in SceneBuilder and FXML. Used the model–view–controller pattern to separate task organisation and filtering from the interface. |

**Try the examples.** In the [order queue](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#queue), add an order and select **Serve next** to see why the oldest order leaves first. In the [task list](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#tasks), mark a task complete and switch between **Open** and **Done**. Both examples run in the browser with sample data. The original desktop projects were written in Java.

## Background

- **Universiti Sains Malaysia** · Bachelor of Computer Science, Software Engineering, 2024–present.
- **Kolej Matrikulasi Perak** · Physical Sciences, 2023–2024. I earned a 4.00 CGPA and a gold medal in Confirm A Mathematics.
- **SMK Anderson** · Pure Science stream, 2018–2022.

My [work experience](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/#experience) includes food service at Nasi Ayam Fuziah Bazar Bulat, production work at Sophic Automation via Dexcom and stock handling at 99 Speedmart.

## How the portfolio works

The site uses HTML, CSS and JavaScript with a custom WebGL monogram based on the initials **A** and **I**. Move the pointer over the opening scene to change the metal reflections, or select the monogram to spin it. The animation pauses when the scene leaves the screen. **Pause motion** in the footer saves a preference on the device, and the site respects the operating system’s reduced-motion setting.

The site serves its own fonts and illustrations. The mountain backdrop is an original generated image. The project covers are custom SVG illustrations. Inter Tight is included under the [SIL Open Font License](assets/OFL.txt).

| File | What to edit |
| --- | --- |
| [index.html](index.html) | Biography, education, project titles, employment history and contact links |
| [portfolio.js](portfolio.js) | Project details, queue and task examples, mobile navigation, local clock and motion preferences |
| [monogram.js](monogram.js) | 3D geometry, studio lighting, reflections and animation |
| [style.css](style.css) | Typography, responsive layout, transitions and reduced-motion styles |
| [assets/](assets/) | Project covers, logo, fallback artwork, landscape and font |

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/arif065/Portfolio.git
cd Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/). There is no build step, package installation or API key. Test the mobile menu, direct project links and both examples after a change.

## Publishing

The [live portfolio](https://arif-irfan-portfolio.ingeniousbulb16.chatgpt.site/) is hosted on ChatGPT Sites. This repository contains the static source. Changes pushed to GitHub need to be published separately to update that link.

The repository is also ready for GitHub Pages. A repository administrator can choose **Settings → Pages → Deploy from a branch**, select **main** and **/ (root)**, then save. After GitHub confirms the new address, update the links in this README to use the new domain and keep the section fragments.

## Contact

[Email me](mailto:arifirfan065@gmail.com) · [LinkedIn](https://www.linkedin.com/in/arif-irfan-411784388/) · [GitHub](https://github.com/arif065)
