// Placeholder sign-in. ANY user name is accepted and nothing is checked against a server.
// Replace signIn() with a real call to your backend before using this for anything real.
//
// Loaded in <head> without defer so <html data-auth="in|out"> is set before first paint,
// which lets CSS show either the login screen or the app without flicker.
//
// Other scripts can listen for the "auth-change" event on document; event.detail is the
// signed-in user ({ name }) or null after logout.

(function () {
  const STORAGE_KEY = "user";

  function getUser() {
    try {
      const user = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return user && typeof user.name === "string" && user.name ? user : null;
    } catch {
      return null;
    }
  }

  function setUser(user) {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* storage unavailable: the sign-in lasts for this page view only */
    }
    render(user);
    document.dispatchEvent(new CustomEvent("auth-change", { detail: user }));
  }

  function render(user) {
    document.documentElement.dataset.auth = user ? "in" : "out";
    for (const el of document.querySelectorAll("[data-user-name]")) {
      el.textContent = user ? user.name : "";
    }
  }

  // Placeholder: accepts any user name and password.
  async function signIn(username, _password) {
    return { name: username };
  }

  render(getUser());

  document.addEventListener("DOMContentLoaded", () => {
    render(getUser());

    const form = document.querySelector("[data-login-form]");
    const error = document.querySelector("[data-login-error]");

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = form.elements.username.value.trim();
      if (!username) {
        error.hidden = false;
        form.elements.username.focus();
        return;
      }
      error.hidden = true;
      const user = await signIn(username, form.elements.password.value);
      form.reset();
      setUser(user);
    });

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-logout]")) {
        history.replaceState(null, "", location.pathname + location.search);
        setUser(null);
        form?.elements.username.focus();
      }
    });

    if (!getUser()) form?.elements.username.focus();
  });
})();
