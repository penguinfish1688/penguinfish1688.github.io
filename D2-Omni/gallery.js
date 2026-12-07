const gallery = document.querySelector(".gallery");
const choices = Array.from(gallery.querySelectorAll(".choice"));
const panels = Array.from(gallery.querySelectorAll(".demo"));

function showDemo(id) {
  const active = panels.find(panel => panel.id === id);
  if (!active) return;
  for (const panel of panels) {
    if (panel !== active) panel.querySelector("video").pause();
    panel.hidden = panel !== active;
  }
  for (const choice of choices) {
    if (choice.hash === "#" + id) choice.setAttribute("aria-current", "true");
    else choice.removeAttribute("aria-current");
  }
}

function showLinkedDemo() {
  const id = window.location.hash.slice(1);
  if (id === "") showDemo(panels[0].id);
  else if (panels.some(panel => panel.id === id)) showDemo(id);
}

gallery.classList.add("enhanced");
showDemo(panels[0].id);
showLinkedDemo();
for (const choice of choices) {
  choice.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const id = choice.hash.slice(1);
    showDemo(id);
    if (window.location.hash !== choice.hash) history.pushState(null, "", choice.hash);
    const panel = document.getElementById(id);
    panel.querySelector("video").focus({preventScroll: true});
    if (window.matchMedia("(max-width: 51rem)").matches) {
      panel.scrollIntoView({block: "start"});
    }
  });
}
window.addEventListener("popstate", showLinkedDemo);
window.addEventListener("hashchange", showLinkedDemo);
