(function () {
  var prompt = document.querySelector(".terminal-prompt");
  if (!prompt) return;

  var input = document.createElement("input");
  input.type = "text";
  input.className = "egg-key";
  input.setAttribute("aria-label", "command");
  input.autocomplete = "off";
  input.autocapitalize = "off";
  input.spellcheck = false;
  input.enterKeyHint = "go";
  prompt.appendChild(input);

  var out = document.createElement("div");
  out.className = "egg-out";
  out.hidden = true;

  var cmd = document.createElement("div");
  cmd.className = "egg-cmd";
  var result = document.createElement("div");
  result.className = "egg-result";
  out.appendChild(cmd);
  out.appendChild(result);
  prompt.closest(".terminal-nav").after(out);

  var cmds = {
    help: "friend, whoami, caffeine, sudo, clear",
    whoami: "sysgerm. you already knew that.",
    caffeine: "the addiction is mutual.",
    sudo: "sysgerm is not in the sudoers file. this incident will be reported.",
    ls: "about/  posts/  projects/  .friend",
    friend: "welcome. the dump was base64, and it got cut off before the end."
  };

  function paint() {
    cmd.textContent = input.value;
    out.hidden = input.value.length === 0 && result.textContent === "";
  }

  function run() {
    var name = input.value.trim().toLowerCase();
    input.value = "";
    if (!name) {
      paint();
      return;
    }
    if (name === "clear") {
      result.textContent = "";
      paint();
      return;
    }
    result.textContent = cmds[name] || "command not found: " + name;
    paint();
    input.blur();
  }

  prompt.addEventListener("click", function (e) {
    if (e.target.closest("a")) return;
    input.focus();
  });

  input.addEventListener("input", paint);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    }
  });
})();
