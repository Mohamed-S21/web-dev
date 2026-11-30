// events.js: shows the club activities on events.html.

// The activities are data in an array of objects, not written in the HTML.
// To add an activity, I only add one object here.
// There are no dates yet, so each item will say "Date to be announced".
const events = [
  {
    title: "Relaunch meetup & icebreaker",
    type: "Networking",
    description: "The first meetup of the relaunch, with an icebreaker in small colour-coded groups.",
    place: "DAUST campus"
  },
  {
    title: "Idea pitch session",
    type: "Pitch",
    description: "Present an idea in one minute, in English or French.",
    place: "DAUST campus"
  },
  {
    title: "Problem-solving workshop",
    type: "Workshop",
    description: "Work in a team on a problem and leave with a first solution.",
    place: "DAUST campus"
  },
  {
    title: "From idea to prototype workshop",
    type: "Workshop",
    description: "Take one idea and turn it into a simple first prototype.",
    place: "DAUST campus"
  },
  {
    title: "Networking afternoon",
    type: "Networking",
    description: "Meet students from other majors and find people to build projects with.",
    place: "DAUST campus"
  },
  {
    title: "Project demo day",
    type: "Pitch",
    description: "Teams show the projects they built with the club.",
    place: "DAUST campus"
  }
];

// I look for the elements once, at the top, and reuse them in the functions.
const eventList = document.querySelector("#eventList");
const count = document.querySelector("#count");

// Builds one <li> card for one event and returns it.
// I use textContent (not HTML strings) so the text is always shown as plain text.
function createEventItem(event) {
  const item = document.createElement("li");
  item.classList.add("card");

  const title = document.createElement("h3");
  title.textContent = event.title;

  const type = document.createElement("p");
  type.classList.add("tag");
  type.textContent = event.type;

  const description = document.createElement("p");
  description.textContent = event.description;

  const details = document.createElement("p");
  details.classList.add("details");
  details.textContent = `${event.place} · Date to be announced`;

  item.append(title, type, description, details);
  return item;
}

// Shows a list of events on the page and updates the counter.
function showEvents(list) {
  // Empty the list first, otherwise the old cards would stay on the page.
  eventList.textContent = "";

  for (const event of list) {
    eventList.append(createEventItem(event));
  }

  // "1 activity" but "2 activities".
  if (list.length === 1) {
    count.textContent = "1 activity";
  } else {
    count.textContent = `${list.length} activities`;
  }
}

// When the page opens, show every event.
showEvents(events);
