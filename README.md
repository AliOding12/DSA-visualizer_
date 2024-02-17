# DSA Project

## What is it?
This project is a web-based Data Structures and Algorithms (DSA) Visualizer. It allows users to interactively visualize and manipulate fundamental data structures such as Linked Lists, Stacks, and Queues. The goal is to help students and enthusiasts understand how these structures work internally through real-time visual feedback.

## Why was it made?
Learning DSA concepts can be challenging without visual aids. This project was created to:
- Provide an intuitive, hands-on way to learn and teach DSA concepts
- Make abstract data structure operations concrete and interactive
- Serve as a reference or teaching tool for educators and students

## How does it work?
The project is built using HTML, CSS, and JavaScript (ES6 modules). Each data structure is implemented in its own module, and visualized using dedicated visualizer classes. The UI allows users to perform operations (insert, remove, push, pop, enqueue, dequeue) and see the results instantly.

To use:
1. Clone or download the repository
2. Open `index.html` in your browser (no server required)
3. Use the interface to interact with Linked List, Stack, and Queue visualizations

## Project Directory Structure

```
DSA-Project/
│   index.html
│   style.css
│   README.md
│   linked-list.js   (not used in main app)
│
├── assets/
│
├── components/
│   ├── button.js
│   └── nodeElement.js
│
├── scripts/
│   ├── main.js
│   ├── utils.js
│   └── datastructures/
│       ├── linkedlist/
│       │   ├── linkedlist.js
│       │   └── linkedlistVisualizer.js
│       ├── queue/
│       │   ├── queue.js
│       │   └── queueVisualizer.js
│       └── stack/
│           ├── stack.js
│           └── stackVisualizer.js
│
├── styles/
│   ├── linkedlist.css
│   ├── queue.css
│   ├── shared.css
│   └── stack.css
```

## Output Screenshot

<!-- Add a screenshot of the running application below -->
![DSA Visualizer Screenshot](F:/Coding_Projects/DSA-Project/assets/mainscreen.png)
<!-- Initial commit: Set up project with README and .gitignore -->
<!-- Update README with setup instructions -->
