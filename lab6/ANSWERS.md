# Lab 6 — Answers

Name: Mohamed Saly SARR

---

## Question 1 — Where does `compare` find the salt?

The salt is stored **inside the hash string itself**. A bcrypt hash looks like `$2b$12$` + 22 characters of salt + 31 characters of hash. `$2b` is the algorithm version and `12` is the cost.

When I ran `playground/hash.js`, `a` and `b` were different because each `hash` call picks a new random salt. `compare` reads the salt from the stored hash, hashes the typed password with that same salt, and checks that the result is the same. The two `compare` lines printed `true` for `senegal2026` and `false` for `Senegal2026`.

---

## Question 2 — Why did the login work without `await`?

Without `await`, `bcrypt.compare(...)` does not return `true` or `false`. It returns a **Promise**. A Promise is an object, and every object is **truthy** in JavaScript. So `!match` is `false`, the "invalid password" check is skipped, and the login goes through.

With `admin-wrong.json` I got `200` and the admin's data, even with a wrong password. That means anyone could log in as any existing user with any password. (An unknown email still gave `401`, because `user` is `undefined` and the comparison is never called.)

---

## Question 3 — Why the same answer for "unknown email" and "wrong password"?

If the two cases gave different answers, an attacker could try many emails and learn **which emails have an account**. This is called user enumeration. With that list, they can target those accounts with password guessing or phishing. With the same status (`401`) and the same message (`"Invalid email or password."`), the attacker learns nothing.

---

## Question 4 — The `Set-Cookie` header

The header I got:

```text
Set-Cookie: connect.sid=s%3A...; Path=/; Expires=...; HttpOnly; SameSite=Lax
```

| Attribute | Meaning |
|---|---|
| `connect.sid=...` | The name of the cookie and the signed session ID |
| `Path=/` | The browser sends it for every path of the site |
| `Expires=...` | When it dies (one hour, from `maxAge`) |
| `HttpOnly` | JavaScript cannot read the cookie |
| `SameSite=Lax` | The browser does not send the cookie on cross-site requests such as a form POST from another site |

* **`HttpOnly`** blocks **session theft through XSS**. If an attacker's script runs in my page, `document.cookie` does not contain the session ID, so the script cannot steal it.
* **`SameSite=Lax`** blocks **CSRF**. Another website cannot make my browser send a POST to our API with my cookie attached.

(`Secure` is not there because we use `http://localhost`.)

---

## Question 5 — Restarting the server

After I saved `server.js` and the server restarted, `/me` with the old cookie answered `401 "Please log in."`.

The browser still sends the cookie, but the sessions are kept **in the memory** of the Node process (express-session's default store). The restart emptied that memory, so the session ID is unknown. (The `users` array is also reset.)

In a real application, I would keep the sessions in a **persistent store**, like Redis or a database table (for example `connect-redis`), and the users in a **database**. Then a restart, or a second server instance, does not log everybody out.

---

## Question 6 — Where does `ownerId` come from?

It comes from `req.user.id`. `requireAuth` finds the user from `req.session.userId`, and the session is stored on the server, linked to the signed cookie.

It must **never** come from `req.body`, because the client controls the body. Anyone could write `"ownerId":"u1"` and create events in the admin's name.

The line that makes Fatou's trick fail is:

```js
ownerId: req.user.id
```

The event object is built field by field (`title`, `date`, `place`, `ownerId`), so the `ownerId` sent in the body is never read. The server answered `"ownerId":"u2"` for `fake-event.json`, not `"u1"`.

---

## Question 7 — Order of `requireAuth` and `requireRole("admin")`

`requireAuth` must come **first**: `app.get("/api/admin/users", requireAuth, requireRole("admin"), ...)`.

`requireAuth` is the one that sets `req.user`, and `requireRole` reads `req.user.role`. If I swap them, `req.user` is still `undefined` when `requireRole` runs, so reading `.role` crashes. I tested it: the route answered `500 Internal Server Error`, for everybody, even the admin. A logged-out visitor should get `401`, and the admin should get the list.

---

## Question 8 — Why is `requireRole` not enough for `DELETE`?

`requireRole` only looks at **who the user is** (their role). The rule for `DELETE` also depends on **which event** it is: the owner or an admin can delete it.

A student must be able to delete their own events but not the events of others. If `requireRole("student")` allowed students, any student could delete any event. If it blocked students, owners could not delete their own events. So the route has to load the event and compare `event.ownerId` with `req.user.id` (and check for the admin role too).

`GET /api/admin/users` is different: the rule depends only on the role, there is no specific resource to compare with.

---

## Question 9 — Why not `credentials: true` with `origin: "*"`?

With `origin: "*"`, **any website** is allowed to read the answers. If it were also allowed to send cookies, any website could make my browser call our API with my session cookie, and then **read** the answer (my email, private data). That would break the protection of the same-origin policy for every logged-in user.

So the browser forbids this combination. When the server allows credentials, it has to name **one exact origin** that it trusts, like `http://localhost:5173`.

---

## Question 10 — Why the app needed none of the three things

In Parts A–D the browser only talks to `localhost:5173`, for the page **and** for `/api/...`. Vite forwards the `/api` requests to Express itself, server to server, and passes the `Cookie` and `Set-Cookie` headers along.

For the browser it is all **the same origin**, so:

* there is no CORS check, so no `cors` middleware and no exact origin is needed;
* `fetch` sends cookies to its own origin by default, so no `credentials: "include"` is needed;
* and so the server does not need `credentials: true` either.

---

## Question 11 — Hiding is not protecting

As Fatou, in the Console, I got **`403`** for `DELETE /api/events/e1` and **`403`** for `GET /api/admin/users`.

No, hiding the button and the table in React would **not** have protected anything. The buttons are only a convenience for the user. Anyone can send the same request from the Console, `curl`, or Postman, using their own cookie. If the server had no ownership check, Fatou could delete the admin's event `e1` (`204`), and without `requireRole` she would get the full list of users and their emails.

The server is the only place where security is enforced. Everything that runs in the browser can be changed by the user.
