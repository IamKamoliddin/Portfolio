/** Scrolls to a section and updates the address bar, like a normal anchor. */
export function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView();
  history.replaceState(null, '', `#${id}`);
}
