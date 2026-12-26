---
title: Key Retriever
seoTitle: "Key Retriever: localStorage, sessionStorage and cookie viewer"
tagline: Your storage keys, one click away.
description: A browser extension to watch the session, local and cookie storage keys you care about, without digging through the dev console.
started: 2023-06-29
stack: [JavaScript, Chrome extension, Firefox add-on]
category: DeveloperApplication
runsOn: Chrome, Firefox
repo: Room-Elephant/extension-chrome-key-retriever
links:
  - label: Chrome Web Store
    url: https://chromewebstore.google.com/detail/key-retriever/fohkmpiceldnikhpoohmddgbodbnhmfl
  - label: Firefox Add-ons
    url: https://addons.mozilla.org/en-US/firefox/addon/key-retriever/
logo: ../../assets/projects/key-retriever.png
screenshot: ../../assets/projects/key-retriever-preview.png
screenshotAlt: "The Key Retriever popup open in the browser toolbar, listing three saved keys: Auth Token, Geo Token and Provider Token"
features:
  - title: Watch your keys
    text: Pick the session, local and cookie storage keys you care about, http-only cookies included.
  - title: Reach inside JSON
    text: Map a sub key inside a JSON value directly, without digging through the whole object.
  - title: Readable names
    text: Give cryptic keys an alias so you know what each one is at a glance.
  - title: View, copy, modify
    text: Check a value, copy it to your clipboard or change it, without opening the dev console.
featured: true
order: 5
tags: [javascript, chrome-extension, localstorage, sessionstorage, cookiestorage]
---

Some storage keys you check many times a day: an auth token, a feature flag, a session ID. Key Retriever keeps the ones you choose in a list behind a toolbar button, so you can read, copy or change them on the page you have open.

## 🏃 Quick start

1. Install it from the [Chrome Web Store](https://chromewebstore.google.com/detail/key-retriever/fohkmpiceldnikhpoohmddgbodbnhmfl) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/key-retriever/).
2. Open the page you are working on, click the Key Retriever icon and choose **Add key**.
3. Pick session storage, local storage or cookies, then enter the key's name and an alias for the list.

You add a key once. The list is the same on every site, and shows the values of the page you are on.

## ✏️ View and edit localStorage without DevTools

Open the menu next to a key and choose **View value** to read it, or **Set value** to change it. **Apply** writes the new value to the page's storage. If the key doesn't exist yet, it is created. Session storage works the same way.

To copy a value, click the copy button next to its name. The button only appears when the key has a value on the current page.

Values are read when you open the extension. If the page changes one while it is open, use the refresh button at the top.

## 🧩 Read one value inside a JSON key

Apps often keep a whole object under a single key:

```json
{ "token": "eyJhbGciOi...", "locale": "en", "theme": "dark" }
```

Enter `token` as the **Sub-key** when you add the key, and Key Retriever shows, copies and changes only that value. The rest of the object stays as it was.

## 🍪 See and edit http-only cookies

Scripts on a page can't read http-only cookies, so `document.cookie` leaves them out. Key Retriever reads cookies through the browser instead, so you can view, copy and change those too.

## 🎯 Scope

- Key Retriever shows the keys you add. It doesn't list everything a site has stored.
- A sub-key is one level deep: `token` works, `user.token` doesn't.
- A changed sub-key is saved as text, so `true` becomes `"true"`.
- **Delete key** removes a key from your list, not from the site.

Found a problem or missing something? [Open an issue](https://github.com/Room-Elephant/extension-chrome-key-retriever/issues/new).
