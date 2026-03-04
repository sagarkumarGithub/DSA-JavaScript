//-------------------------------------
// Implementation of Tree in JavaScript
//-------------------------------------

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

let root = new Node(10);
root.left = new Node(20);
root.right = new Node(30);
root.left.left = new Node(40);
root.right.left = new Node(50);
root.right.right = new Node(60);