// Example settings form: saves every field to localStorage under the key "settings".
// Replace with calls to your backend when the app has real settings.
//
// Works with any <form data-settings-form>: each named input, select and textarea is
// saved by its name, and checkboxes are saved as true/false.

(function () {
  const STORAGE_KEY = "settings";
  const form = document.querySelector("[data-settings-form]");
  if (!form) return;

  const status = form.querySelector("[data-settings-status]");
  const resetButton = form.querySelector("[data-settings-reset]");
  let statusTimer;

  function fields() {
    return [...form.elements].filter((el) => el.name);
  }

  function load() {
    let saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      /* missing or unreadable: keep the defaults in the markup */
    }
    for (const el of fields()) {
      if (!(el.name in saved)) continue;
      if (el.type === "checkbox") el.checked = Boolean(saved[el.name]);
      else el.value = saved[el.name];
      el.dispatchEvent(new Event("change", { bubbles: true })); // lets controls like js/tags.js update
    }
  }

  function save() {
    const values = {};
    for (const el of fields()) {
      values[el.name] = el.type === "checkbox" ? el.checked : el.value;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
      return true;
    } catch {
      return false;
    }
  }

  function showStatus(text) {
    status.textContent = text;
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => (status.textContent = ""), 3000);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    showStatus(save() ? "Settings saved." : "Couldn't save settings in this browser.");
  });

  resetButton?.addEventListener("click", () => {
    form.reset(); // back to the defaults written in the markup
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* nothing stored */
    }
    showStatus("Defaults restored.");
  });

  load();
})();
