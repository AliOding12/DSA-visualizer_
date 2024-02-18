import { LinkedList } from './linkedlist.js';
import { createNodeElement } from '../../../components/nodeElement.js';

export class LinkedListVisualizer {
  constructor(container) {
    this.list = new LinkedList();
    this.container = container;
    this.render();
  }

  render() {
    this.container.innerHTML = '';
    this.list.toArray().forEach(value => {
      this.container.appendChild(createNodeElement(value));
    });
  }

  insert(value) {
    this.list.insert(value);
    this.render();
  }

  remove(value) {
    this.list.remove(value);
    this.render();
  }
}
// Add linked list visualizer in linkedlistVisualizer.js
// Add insertion animation to linked list
// Add deletion animation to linked list
// Add search animation to linked list
