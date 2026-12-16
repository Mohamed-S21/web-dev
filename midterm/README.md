# DAUST IDEA LAB

## Description

A small multi-page website for DAUST IDEA LAB (formerly the DAUST Entrepreneurship Club),
a cross-disciplinary, student-led club at DAUST. The site presents the club, lists the
planned activities with a filter, and has a membership form that is checked in the browser.
It is a frontend-only project made with plain HTML, CSS and JavaScript.

The club is being relaunched in 2026–2027. Its first meetup will take place next semester
(date to be announced).

## Pages

- `index.html`: two-column intro, what the club is, how a session works (3 step cards),
  and the first meetup coming next semester.
- `events.html`: planned activities, built with JavaScript, with filter buttons.
- `join.html`: membership form with validation, next to a box that explains the official
  registration on MyDAUST.
- `about.html`: mission with a campus photo, values, club roles, contact and the MyDAUST link.

## Features

- Membership form validation: one clear error message at a time, checked in a fixed order
  (name, email, major, year, area of interest, motivation, checkbox).
- Thank-you box with the first name, a summary of the answers, and the last step:
  a link to register officially on MyDAUST (no data is sent anywhere by this site).
- "Submit another response" button that resets the form.
- Official registration: club registration happens on MyDAUST, the DAUST student platform
  (https://mydaust.daust.org/student/affairs/clubs). The site links to it from the home page,
  the join page, the success message and the about page. The link opens in a new tab.
- Events list built from an array of objects in JavaScript.
- Events filter (All, Workshop, Pitch, Networking) with one click listener (event delegation)
  and a live counter ("6 activities").
- Same header on every page: logo on the left, navigation on the right, current page marked as active.
- Desktop layout in columns and 3 cards per row, built only with `display: inline-block`,
  % widths and `min-width`. On a phone the columns and cards stack by themselves,
  without any `@media` query.

## Images

All images are real and stored in `images/`:

- `logo.png`: club logo in the header.
- `logo-square.png`: square club logo in the home page intro.
- `campus.jpg`: entrance of the DAUST campus in Dakar, on the about page.
- `president.jpg`: photo of the President, Mohamed Saly SARR, on the about page.

## Concepts used

- Semantic HTML (Lectures 2–3): `header`, `nav`, `main`, `section`, `aside`, `footer`, lists,
  correct heading order, one `h1` per page.
- Accessibility (Lecture 3): `alt` text, `label for` linked to each field `id`,
  `fieldset` and `legend` for the radio buttons, visible `:focus` styles, the page still
  makes sense with CSS turned off.
- Cascade, box model, positioning and custom properties (Lecture 4): one shared stylesheet,
  colours in `:root` variables, `box-sizing: border-box`, `max-width` + `margin: 0 auto`,
  `display: inline-block` with % widths and `min-width` for columns and cards,
  `position: relative` / `position: absolute` for the navigation.
- DOM, events and form handling (Lecture 5): `querySelector`, `createElement`, `textContent`,
  `classList`, `append`, `addEventListener`, `event.preventDefault()`, `event.target`,
  arrays of objects with `filter` and `find`, template literals, `trim()`, `includes()`
  and `split()`.

## How to run

No installation is needed.

- Open `index.html` in a web browser, or
- In VS Code, right-click `index.html` and choose "Open with Live Server".

## Project structure

```
daust-idea-lab/
├── index.html
├── events.html
├── join.html
├── about.html
├── css/style.css            (one shared stylesheet)
├── js/events.js             (only for events.html)
├── js/join.js               (only for join.html)
├── images/logo.png          (club logo, header)
├── images/logo-square.png   (square logo, home page)
├── images/campus.jpg        (campus photo, about page)
├── images/president.jpg     (President photo, about page)
└── README.md
```

## Screenshots

_Screenshots will be added here._

## Author

Mohamed Saly SARR, DAUST, Web Development Fall 2026
