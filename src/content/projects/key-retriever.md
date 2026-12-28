---
title: Key Retriever
seoTitle: "Key Retriever: localStorage, sessionStorage and cookie viewer"
tagline: Your storage keys, one click away.
description: A browser extension to watch the session, local and cookie storage keys you care about, without digging through the dev console.
started: 2023-06-29
stack: [TypeScript, Chrome extension, Firefox add-on]
category: DeveloperApplication
runsOn: Chrome, Firefox
repo: Room-Elephant/extension-chrome-key-retriever
links:
  - label: Chrome Web Store
    url: https://chromewebstore.google.com/detail/key-retriever/fohkmpiceldnikhpoohmddgbodbnhmfl
  - label: Firefox Add-ons
    url: https://addons.mozilla.org/en-US/firefox/addon/key-retriever/
logo: ../../assets/projects/key-retriever.png
screenshots:
  - image: ../../assets/projects/key-retriever-preview.png
    alt: "The Key Retriever popup open in the browser toolbar, listing three saved entries: Auth Token, Geo Token and Provider Token"
  - image: ../../assets/projects/key-retriever-add-entry.png
    alt: "The form to add an entry, with session storage selected, the key Provider, the sub-key jwt and the alias Provider Token, beside the list it is added to"
  - image: ../../assets/projects/key-retriever-set-value.png
    alt: "An entry's menu with Set value, Edit entry and Remove entry, beside the box where a new value for Auth Token is typed and applied"
  - image: ../../assets/projects/key-retriever-sub-key.png
    alt: "An entry for the sub-key jwt of the key Provider, first in the form and then with its value being changed"
features:
  - title: Watch your keys
    text: Pick the ones you care about from the page's session storage, local storage and cookies, http-only ones included.
  - title: Reach inside JSON
    text: Map a sub key inside a JSON value directly, without digging through the whole object.
  - title: Readable names
    text: Give cryptic keys an alias so you know what each one is at a glance.
  - title: View, copy, modify
    text: Check a value, copy it to your clipboard or change it, without opening the dev console.
  - title: Export and import
    text: Save your list to a file to use it in another browser or share it. The values aren't included.
featured: true
order: 5
tags: [typescript, chrome-extension, localstorage, sessionstorage, cookiestorage]
---

Some storage keys you check many times a day: an auth token, a feature flag, a session ID. Key Retriever keeps the ones you choose in a list behind a toolbar button, so you can read, copy or change them on the page you have open.

## 🏃 Quick start

1. Install it from the [Chrome Web Store](https://chromewebstore.google.com/detail/key-retriever/fohkmpiceldnikhpoohmddgbodbnhmfl) or [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/key-retriever/).
2. Open the page you are working on, click the Key Retriever icon and choose **Add entry**.
3. Pick session storage, local storage or cookies, then choose one of the keys on the page, or type its name. Add an alias for the list and choose **Save**.

You add an entry once. The list is the same on every site, and shows the values of the page you are on.

## ✏️ View and edit localStorage without DevTools

Click the eye button next to an entry to read its value. To change it, open the menu beside it and choose **Set value**. **Apply** writes the new value to the page's storage. If the key doesn't exist yet, it is created. Session storage works the same way.

To copy a value, click the copy button. It only appears when the key has a value on the current page.

Values are read when you open the extension. If the page changes one while it is open, use the refresh button at the top.

## 🧩 Read one value inside a JSON key

Apps often keep a whole object under a single key:

```json
{ "token": "eyJhbGciOi...", "locale": "en", "theme": "dark" }
```

Choose `token` as the **Sub-key** when you add the entry, and Key Retriever shows, copies and changes only that value. The rest of the object stays as it was, and numbers and booleans keep their type: changing `5` to `6` saves `6`, not `"6"`.

## 🍪 See and edit http-only cookies

Scripts on a page can't read http-only cookies, so `document.cookie` leaves them out. Key Retriever reads cookies through the browser instead, so you can view, copy and change those too.

If cookies on `example.com` and `app.example.com` share a name, fill in the **Domain** field to choose which one you mean. It's optional: leave it empty and the entry works on any site.

## 📤 Share your list or move it to another browser

Open the menu at the top and choose **Export entries** to save your list to a file. It has the names, sub-keys, domains and aliases, but never the values, so you can share it with your team.

**Import entries** adds the ones in a file to your list. Entries whose alias you already use for the same type of storage are skipped, and none of yours change.

## 🎯 Scope

- Key Retriever shows the values of the entries you add, not of everything a site has stored.
- A sub-key is one level deep: `token` works, `user.token` doesn't.
- **Remove entry** takes an entry off your list. It doesn't delete the key from the site.

Found a problem or missing something? [Open an issue](https://github.com/Room-Elephant/extension-chrome-key-retriever/issues/new/choose).
