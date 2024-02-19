import { LinkedListVisualizer } from './datastructures/linkedlist/linkedlistVisualizer.js';
import { StackVisualizer } from './datastructures/stack/stackVisualizer.js';
import { QueueVisualizer } from './datastructures/queue/queueVisualizer.js';

document.addEventListener('DOMContentLoaded', () => {
  // Example: Initialize all visualizers
  new LinkedListVisualizer(document.getElementById('linkedlist-container'));
  new StackVisualizer(document.getElementById('stack-container'));
  new QueueVisualizer(document.getElementById('queue-container'));
});
// Add main application logic in main.js
// Integrate linked list visualizer in main.js
// Integrate queue visualizer in main.js
// Integrate stack visualizer in main.js
// Add data structure switching logic
// Optimize visualization rendering
// Add unit tests for main.js
