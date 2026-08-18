# WorkNest — Decisions

## 1. Why this ingestion strategy over the obvious alternative you rejected?

For this challenge, I focused on building the WorkNest home page, so I did not build a real ingestion system.

If I were building the complete product, I would use an asynchronous and checkpoint-based approach. This means the system could save its progress while processing data. If a source blocks the request or becomes unavailable in the middle of a run, the system could stop that source, wait before trying again, and continue from where it stopped instead of starting everything again.

The simpler option would be one long request with repeated retries. I would avoid that because a blocked or unavailable source could make the whole process fail.

---

## 2. What is one trade-off you made under the time limit, and what would you do with a real week?

Because of the time limit, I focused on making the home page polished and responsive instead of building a complete productivity application.

I spent most of the time on the layout, product preview, Live Product Sandbox, responsive design, spacing, and small interactions. I did not build authentication, a backend, or database storage because they were not required for this part of the challenge.

With a real week, I would connect the product to a backend, save tasks permanently, add authentication, improve accessibility, and test the website on more devices and browsers.

---

## 3. Where did you use AI tools, and what did you personally verify or change afterward?

I used AI tools to help with React implementation, CSS, debugging, and some development iterations.

After that, I personally checked and changed the generated work. I adjusted the layout, spacing, typography, card sizes, navigation, responsive behavior, and overall visual design to match the WorkNest idea.

I also tested the important interactions, including completing and resetting tasks in the Live Product Sandbox, checking the progress updates, testing the navigation, checking the page at 390px and 1440px, and running `npm run build`.

I used AI as a development assistant, but I made the final design decisions and checked that the implementation actually worked.

---

## Additional Design Decision

WorkNest is a fictional product, so I intentionally did not add fake testimonials, fake user numbers, ratings, or company logos.

Instead, I chose to show the product through the dashboard preview and the interactive Live Product Sandbox. I felt this was more honest and also gave users something real to interact with.
