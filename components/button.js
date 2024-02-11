export function createButton(label, onClick) {
  const btn = document.createElement('button');
  btn.textContent = label;
  btn.className = 'dsa-btn';
  btn.onclick = onClick;
  return btn;
}
// Add button component in button.js
// Add queue control buttons
// Add structure selector buttons
