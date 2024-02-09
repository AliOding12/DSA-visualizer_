import { Stack } from './stack.js';
import { createNodeElement } from '../../../components/nodeElement.js';

export class StackVisualizer {
  constructor(container) {
    this.stack = new Stack();
    this.container = container;
    this.render();
  }

  render() {
    this.container.innerHTML = '';
    this.stack.toArray().reverse().forEach(value => {
      this.container.appendChild(createNodeElement(value));
    });
  }

  push(value) {
    this.stack.push(value);
    this.render();
  }

  pop() {
    this.stack.pop();
    this.render();
  }
}
// Add stack visualizer in stackVisualizer.js
// Add push animation to stack
