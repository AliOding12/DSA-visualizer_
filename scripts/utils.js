export function clearElement(element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}
// Add utility functions in utils.js
