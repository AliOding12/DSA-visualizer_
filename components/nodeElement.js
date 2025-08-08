export function createNodeElement(value) {
  const node = document.createElement('div');
  node.className = 'node-element';
  node.textContent = value;
  return node;
}
