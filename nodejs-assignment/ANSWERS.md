# Assignment 2: Node.js and npm

Name: Mohamed Saly SARR

## Node.js

**1. What is Node.js? Is it a language, a framework, or something else?**

Node.js is a JavaScript runtime environment, so it is not a language and not a framework. It lets us run JavaScript outside the browser, for example to build servers, command line tools and scripts.

**2. What is V8 and why does Node.js use it?**

V8 is the JavaScript engine made by Google, the same one that runs JavaScript inside Chrome. Node.js uses V8 to run JavaScript outside the browser, and this is what makes Node.js fast.

**3. What does "non-blocking I/O" mean? How can one Node.js process handle thousands of requests?**

Non-blocking I/O means that when Node.js starts a slow operation (reading a file, calling a database or the network), it does not stop and wait. It continues with other work and comes back to the task when the answer arrives. Because of this, one single process, without a new thread for each request, can handle thousands of connections at the same time.

## Node.js and the browser

**4. Give two things you can use in the browser but not in Node.js, and two things you can use in Node.js but not in the browser.**

In the browser we have `document` and `window` (the DOM and the other Web APIs), but they do not exist in Node.js. In Node.js we have modules like `fs` to read and write files and `http` to create a server, and the browser does not have them.

**5. Why can a Node.js developer use the newest JavaScript features, when a front-end developer often can't?**

A Node.js developer controls the environment: they choose which version of Node.js runs the app, so they know which JavaScript features are supported. A front-end developer cannot choose the browser of the visitors, and some browsers are old, so they must wait or transform their code (for example with Babel).

## npm

**6. What does `npm install` do in a folder that has a `package.json`? Where do the packages go?**

It reads the `package.json` and installs everything the project needs (its dependencies). The packages go in the `node_modules` folder, which npm creates if it does not exist yet.

**7. What is the difference between `dependencies` and `devDependencies`? Which flag adds a package to each one?**

`dependencies` are the packages the app needs to run, also in production. `devDependencies` are tools used only while developing, like a testing library. `npm install <package>` adds a package to `dependencies` (this is the default, like `--save` or `-S`), and `npm install <package> --save-dev` (or `-D`) adds it to `devDependencies`.

**8. What is an npm script? Write the `package.json` lines for a script called `dev` and the command to run it.**

An npm script is a command saved with a name in the `scripts` part of `package.json`, so we can run it with a short command instead of typing the long one.

```json
"scripts": {
  "dev": "node --watch server.js"
}
```

To run it: `npm run dev`

**9. What does `^1.4.2` mean in `package.json`? And `~1.4.2`?**

`^1.4.2` accepts new minor and patch versions, so npm can install any version from 1.4.2 up to (but not including) 2.0.0. `~1.4.2` is stricter and accepts only patch versions, so from 1.4.2 up to (but not including) 1.5.0.

**10. What is `package-lock.json` for? Should you commit it? Should you commit `node_modules/`?**

`package-lock.json` saves the exact tree of installed packages (the exact versions), so teammates, deployments and CI install exactly the same dependencies. Yes, we should commit it. We should not commit `node_modules/`, because it is big and `npm install` can recreate it, so it goes in `.gitignore`.

## CommonJS and ES Modules

**11. Write the same export and import in CommonJS and in ESM.**

CommonJS:

```js
// math.js
function add(a, b) {
  return a + b;
}
module.exports = { add };

// main.js
const { add } = require("./math.js");
```

ESM:

```js
// math.mjs
export function add(a, b) {
  return a + b;
}

// main.mjs
import { add } from "./math.mjs";
```

**12. Give two ways to make Node.js treat a file as an ES module.**

The first way is to add `"type": "module"` in the `package.json`, then all the `.js` files are treated as ES modules. The second way is to give the file the `.mjs` extension.

**13. Give two differences between CommonJS and ESM, apart from the syntax.**

CommonJS loads modules synchronously, and ESM loads them asynchronously. ESM can use top-level `await` (and tree shaking), but CommonJS cannot; in return, CommonJS has `__dirname` and `__filename`, which do not exist in ESM (we use `import.meta.url` instead).

**14. Which one should you use in a new project, and why?**

ESM, because it is the official JavaScript standard and it works in both the browser and Node.js. It is also more modern (top-level `await`, tree shaking), so it is better for compatibility in the future.
