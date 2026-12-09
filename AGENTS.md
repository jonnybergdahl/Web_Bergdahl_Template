# Agent instructions

This repository is a starting template for Bergdahl web apps. When you build an app from it, keep the shell, the look and the conventions below, and put the app's own features inside them.

## What the template gives you

- A fixed app shell: top bar, left menu, content area and bottom bar.
- Light and dark themes, following the OS by default, with a toggle in the top bar.
- Material Symbols icons.
- A small hash router that shows one page at a time.
- A login screen and an account menu (Account, Logout). The login is a placeholder that accepts any user name.
- Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies to install.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | The shell, all pages and the login screen. |
| `css/theme.css` | Design tokens (colours, spacing, sizes) for light and dark. |
| `css/app.css` | Layout and base components (`.card`, `.card-header`, `.grid`, `.table`, `.list`, `.button`, `.icon-button`, `.dropdown`, form controls, `.muted`). |
| `js/theme.js` | Theme switching. Loaded in `<head>` without `defer`, after `js/auth.js`, to avoid a flash of the wrong theme. |
| `js/auth.js` | Placeholder sign-in and logout. Loaded in `<head>` without `defer` so the right screen shows on first paint. |
| `js/app.js` | Page switching, menu groups, the mobile menu drawer and dropdown menus. Classic script with `defer`. |
| `js/search.js` | The top-bar search: page index, results list, keyboard handling, phone mode. |
| `js/tags.js` | Tags input (topics), like GitHub's: chips, suggestions, keyboard handling. Load it before `js/settings.js`. |
| `js/settings.js` | Example settings form: saves named fields to `localStorage` key `settings`. Replace with backend calls in a real app. |
| `assets/logo.svg` | The Bergdahl logo, used in the README only. Follows the OS theme. |
| `assets/app-icon.svg` | The app's own icon, shown with the app name at the left of the top bar. A placeholder (stacked layers on brand blue); replace it per app. |
| `assets/favicon.svg` | Favicon, the blue "e" from the logo. |
| `assets/logo-original.gif` | The original logotype the SVGs were traced from. Reference only. |

## Running it

Serve the folder over HTTP. Opening `index.html` straight from disk also works, because all scripts are classic scripts. Don't use ES modules (`type="module"`): browsers block them on `file://`.

To serve it:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080. `.claude/launch.json` has the same command for Claude Code's preview.

## Layout rules

The shell is a CSS grid in `.app`:

```
┌────────────────────────────────────────┐
│ topbar: icon + name . search . actions │
├──────────┬─────────────────────────────┤
│ sidebar  │ main (pages)                │
│ (menu)   │                             │
├──────────┴─────────────────────────────┤
│ footer: copyright line                 │
└────────────────────────────────────────┘
```

- **Top bar**: a three-column grid. Left: the app icon (`assets/app-icon.svg`) and app name in `.app-title`, linking to the first page; the name comes from `<title>` and is hidden below 720px wide. Centre: the search field, exactly centred and at most 520px wide. Right: action icons in `.topbar-actions`, as `<button class="icon-button">` elements placed before the theme toggle. The order at the right end is always: app icons, theme toggle, account menu. Every icon button needs an `aria-label` and a `title`. Don't put anything else in the centre column.
- **Search**: `js/search.js` searches the template's own pages (titles and menu groups first, then page text) and opens the chosen page. Ctrl/⌘ K or `/` focuses it, arrow keys and Enter pick a result, Escape closes. Below 560px wide the field collapses to a search icon in the actions, and opening it covers the whole top bar. In a real app, replace `search()` in `js/search.js` with a call to the backend and keep the rest.
- **Left menu**: entries are `<li><a class="nav-link" href="#page"><span class="icon">icon_name</span>Label</a></li>` in `.nav`. Group entries with `<li class="nav-section">Heading</li>`. Keep labels short (one or two words).
- **Main**: one `<section class="page" data-page="name" hidden>` per menu entry, each starting with a `<header class="page-header">` holding an `<h1>` and an optional one-line `<p>`. The `<h1>` is also used for the browser tab title. The first page in the markup is the default page and has no `hidden` attribute.
- **Account menu**: the `account_circle` button at the far right opens a dropdown with the signed-in user's name, **Account** (goes to the `account` page) and **Logout**. Add further user-related items here as `.dropdown-item` elements with `role="menuitem"`, keeping Logout last. The Account page is not in the left menu.
- **Footer**: one centred, muted line in the form `<app name>, Copyright© <year>, Jonny Bergdahl, GitHub`, where GitHub links to the app's repo. The app name comes from `<title>` and the year is filled in from the current date, so only the link needs changing. Don't add navigation or other content.
- Below 800px wide the menu becomes a drawer opened with the menu button that appears left of the app icon. Don't remove that button.

### Adding a page

1. Add a menu entry in `.nav` with `href="#my-page"` and a Material Symbols icon.
2. Add `<section class="page" data-page="my-page" hidden>` in `<main>`.
3. Nothing else is needed: `js/app.js` picks up both automatically.

### Adding a sub menu

Put related pages in a menu group, like **Dashboard** (Overview, Reports, Activity):

```html
<li class="nav-group" data-nav-group>
  <button class="nav-link nav-group-toggle" type="button" aria-expanded="false" aria-controls="nav-mygroup">
    <span class="icon">icon_name</span>Group<span class="icon nav-chevron">expand_more</span>
  </button>
  <ul class="nav nav-sub" id="nav-mygroup" hidden>
    <li><a class="nav-link" href="#my-page">Page</a></li>
  </ul>
</li>
```

- The group button only opens and closes the group; it is not a page. Make the first sub entry the group's overview page.
- Sub entries have no icons. Keep groups one level deep.
- `js/app.js` opens the group and highlights it whenever one of its pages is shown.
- Each sub page starts its `.page-header` with `<p class="breadcrumb">Group</p>` above the `<h1>`.

If the app grows past what fits in one `index.html`, move page content into separate files or adopt a framework, but keep the same shell markup, class names and tokens so the look stays the same.

## Login

- The login card is headed by the app icon and app name (`.login-title`), followed by the user name and password fields and one **Sign in** button.
- `<html data-auth="in|out">` decides what is shown: the `.app` shell when signed in, the `.login` screen when signed out. `js/auth.js` sets it before first paint.
- **The template login is not security.** `signIn()` in `js/auth.js` accepts any user name (the password is ignored) and stores `{ name }` in `localStorage` under the key `user`. When an app needs real accounts, replace `signIn()` with a call to the backend and let the server enforce access. Never treat the client-side check as protection.
- Elements with `data-user-name` are filled with the signed-in user's name.
- Anything with `data-logout` logs out when clicked. Logout clears the page hash, so the next sign-in starts on the first page.
- Other scripts can listen for the `auth-change` event on `document`. `event.detail` is the user object, or `null` after logout.

## Dropdown menus

Use the same pattern as the account menu for any other dropdown:

```html
<div class="dropdown" data-dropdown>
  <button class="icon-button" type="button" data-dropdown-toggle aria-haspopup="menu" aria-expanded="false" aria-label="…" title="…">
    <span class="icon">more_vert</span>
  </button>
  <div class="dropdown-menu" role="menu" hidden>
    <a class="dropdown-item" href="#page" role="menuitem"><span class="icon">…</span>Label</a>
    <button class="dropdown-item" type="button" role="menuitem"><span class="icon">…</span>Label</button>
  </div>
</div>
```

`js/app.js` handles opening, closing on outside click or Escape, and arrow-key navigation.

## Forms

The Settings page shows every control. Copy its markup:

- **Text, email, URL, select, textarea**: `<label class="field"><span>Label</span><input …></label>`. Add `<small class="field-hint">…</small>` after the control for help text.
- **Select**: wrap the `<select>` in `<span class="select">` to get the Material Symbols chevron. Don't use the browser's default arrow.
- **Checkbox**: `<label class="check"><input type="checkbox"><span>Label<small class="field-hint">…</small></span></label>`. The box uses the accent colour.
- **Tags (topics)**: copy the Topics field on the Settings page. A `<div class="field">` with a `<label for>` (not a wrapping `<label>`), then `<div class="tags" data-tags>` holding a `.tags-input` text field and a hidden input with the field's `name`. The hidden input holds the tags as a comma-separated list, so the form saves it like any field, and fires `change` when tags are added or removed. Suggestions come from `data-tags-suggestions` (comma-separated); in a real app, replace `suggest()` in `js/tags.js` with a call to the backend. `data-tags-max` sets the limit (default 20). Tags are lower case letters, digits and hyphens, starting with a letter or digit, at most 50 characters. To set tags from a script, set the hidden input's value and dispatch `change` on it.
- **Showing tags**: `<ul class="tag-row"><li class="tag">name</li></ul>`.
- **Layout**: `.form-grid` puts fields in responsive columns, `.form-stack` stacks them (use it for checkboxes). Group related settings in cards with a `.card-header`.
- **Actions**: a `.form-actions` row at the end with one primary `.button` (Save), `.button.secondary` for the rest, and a `.form-status` element with `role="status"` for messages like "Settings saved."
- Every control needs a visible label. Don't use placeholders as labels.

## Theme rules

- Use only the CSS variables in `css/theme.css` for colour. Never hard-code colours in components or inline styles.
- When you add a token, define it in all three places in `theme.css`: `:root` (light), the `prefers-color-scheme: dark` block, and `:root[data-theme="dark"]`. The two dark blocks must stay identical.
- The theme is stored in `localStorage` under the key `theme` with the values `system`, `light` or `dark`. The toggle cycles through them in that order.
- The saved theme only applies when signed in. While `<html data-auth="out">` (the login screen) the page follows the OS setting, and `js/theme.js` switches on the `auth-change` event. Load `js/auth.js` before `js/theme.js` so `data-auth` is set first.
- Check every change in both light and dark before you call it done.

## Icons

- Use [Material Symbols Outlined](https://fonts.google.com/icons), loaded from Google Fonts in `index.html`.
- Write an icon as `<span class="icon">icon_name</span>`, using the icon's ligature name in lower snake case (`settings`, `arrow_forward`, `delete`).
- Icons are outlined by default. Filled icons are used only for the active menu entry, which `app.css` already handles.
- Don't mix in other icon sets, emoji or image icons.
- When an icon stands alone (no visible text), the surrounding button must have an `aria-label`.

## Logo and brand colours

- The UI identifies the app by its own icon and name (top bar and login card).
- `assets/logo.svg` is the Bergdahl logo for the README and other documents, not for the UI. Don't change its proportions, colours or letters.
- Brand colours: grey `#838281`, blue `#0093dd`. The blue is the accent colour of the UI. Text-coloured uses (links, active menu item, icons) use `--color-accent`, which is adjusted per theme for contrast. Primary buttons use the exact logo blue in both themes (`--color-primary`). The text (`--color-on-primary`) is white in light mode and dark in dark mode. This is a deliberate brand choice: white on the logo blue is 3.4:1, below WCAG AA for normal text, so keep button labels short and medium weight, and don't use white-on-logo-blue for running text.

## Design principles

The look is clean and quiet. Before adding something, ask whether it's needed.

- Lots of whitespace, few borders, no gradients, no heavy shadows. Shadows are only for overlays like the mobile drawer.
- One accent colour (brand blue). Use it for the active state, primary buttons and links, not for decoration. Primary buttons are logo blue, with white text in light mode and dark text in dark mode.
- One primary button per view at most. Other actions use `.button.secondary` or an `.icon-button`.
- Group content in `.card` elements. Use `.grid` for card layouts that wrap.
- Tables: `<div class="table-wrap"><table class="table">…</table></div>` (the wrapper lets wide tables scroll on phones). Right-align number columns with `class="num"`. The Reports page shows one.
- Lists of events or items: `<ul class="list">` with an icon and a text span per row, as on the Activity page.
- A card may start with a header strip: `<header class="card-header"><span class="icon">icon_name</span><h2>Title</h2></header>`. It has a tinted background (`--color-surface-alt`) and an accent-coloured icon. Use it for dashboard-style cards; give every card in the same grid a header, or none of them.
- Text is the system font stack. Headings are semi-bold, body text is regular. Use `.muted` for secondary text.
- Use the spacing tokens (`--space-1` to `--space-6`) and radius tokens instead of arbitrary values.
- No banners, splash screens, badges or animations that don't help the user. Transitions are short (`--transition`) and respect `prefers-reduced-motion`.

## Accessibility

- Use real `<button>` and `<a>` elements, never clickable `<div>`s.
- Keep visible focus outlines (`:focus-visible` is styled in `app.css`).
- Text must meet WCAG AA contrast in both themes.
- Keep the layout usable at 375px wide with no horizontal scrolling.

## When starting a new app from this template

1. Change `<title>` in `index.html` to the app's name. The top bar, login screen and footer pick it up from there.
2. Replace `assets/app-icon.svg` with the app's own icon: a 64×64 viewBox, rounded square (`rx="14"`), solid colours that read on both light and dark top bars, and a simple white symbol. No text in the icon.
3. Replace `signIn()` in `js/auth.js` with real authentication, or remove the login if the app doesn't need one.
4. Replace the example pages (Home, Dashboard with Overview/Reports/Activity, Settings, About) and their menu entries with the app's own.
5. Point the GitHub link in the footer at the app's repository.
6. Replace this repository's `README.md` with one describing the app. Keep `AGENTS.md`, updated with anything app-specific.
