# DAUST IDEA LAB

## Description

A small multi-page website for DAUST IDEA LAB (formerly the DAUST Entrepreneurship Club),
a cross-disciplinary, student-led club at DAUST. The site presents the club, lists the
planned activities with a filter, and has a membership form that is checked in the browser.
It is a frontend-only project made with plain HTML, CSS and JavaScript.

## Pages

- `index.html`: home page with what the club is, how a session works, and the first meetup coming next semester.
- `events.html`: list of planned activities, built with JavaScript, with filter buttons.
- `join.html`: membership form with validation and a thank-you message.
- `about.html`: mission, values, club roles and contact.

## Features

- Membership form validation: one clear error message at a time, checked in a fixed order.
- Thank-you box with the first name and a summary of the answers (no data is sent anywhere).
- "Submit another response" button that resets the form.
- Events list built from an array of objects in JavaScript.
- Events filter (All, Workshop, Pitch, Networking) with one click listener (event delegation)
  and a live counter ("6 activities").
- Same header, navigation and footer on every page, with the current page marked as active.
- Works on a phone without media queries, thanks to `max-width`, % widths and the viewport meta tag.

## Concepts used

- Semantic HTML (Lectures 2–3): `header`, `nav`, `main`, `section`, `footer`, lists,
  correct heading order, one `h1` per page.
- Accessibility (Lecture 3): `alt` text, `label for` linked to each field `id`,
  `fieldset` and `legend` for the radio buttons, visible `:focus` styles, the page still
  makes sense with CSS turned off.
- Cascade, box model and custom properties (Lecture 4): one shared stylesheet, colours in
  `:root` variables, `box-sizing: border-box`, `max-width` + `margin: 0 auto`,
  `display: inline-block` for the cards and the navigation.
- DOM, events and form handling (Lecture 5): `querySelector`, `createElement`, `textContent`,
  `classList`, `addEventListener`, `event.preventDefault()`, `event.target`,
  arrays of objects with `filter` and `find`, template literals, `trim()` and `includes()`.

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
├── css/style.css        (one shared stylesheet)
├── js/events.js         (only for events.html)
├── js/join.js           (only for join.html)
├── images/logo.png      (club logo)
└── README.md
```

## Screenshots

_Screenshots will be added here._

## Author

Mohamed Saly SARR, DAUST, Web Development Fall 2026
