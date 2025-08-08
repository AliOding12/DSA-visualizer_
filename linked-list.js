class Node{
    constructor(){
        this.data = 0;
        this.next = null;
    }

}
function insert(val){

}
const node1 = new Node();
const node2 = new Node();
let node3 = new Node();

node1.next = node2;
node2.next = node3;
node3.next = node1;

console.log(node1);

console.log("Hello world");
