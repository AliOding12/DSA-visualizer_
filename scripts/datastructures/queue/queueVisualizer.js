import { Queue } from './queue.js';
import { createNodeElement } from '../../../components/nodeElement.js';

export class QueueVisualizer {
  constructor(container) {
    this.queue = new Queue();
    this.container = container;
    this.render();
  }

  render() {
    this.container.innerHTML = '';
    this.queue.toArray().forEach(value => {
      this.container.appendChild(createNodeElement(value));
    });
  }

  enqueue(value) {
    this.queue.enqueue(value);
    this.render();
  }

  dequeue() {
    this.queue.dequeue();
    this.render();
  }
}
// Add queue visualizer in queueVisualizer.js
// Add enqueue animation to queue
// Add dequeue animation to queue
