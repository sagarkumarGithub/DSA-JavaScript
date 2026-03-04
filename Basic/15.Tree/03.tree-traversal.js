//-------------------------------------
//   Traversal of Tree in JavaScript.
//-------------------------------------

// 1. Inorder Traversal (LEFT, ROOT, RIGHT)
// 2. Preorder Traversal (ROOT, LEFT, RIGHT)
// 3. Postorder Traversal (LEFT, RIGHT, ROOT)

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

// Inorder Traversal
function inOrder(root) {
    let ans = "";
    if(root !== null){
        ans += inOrder(root.left);
        ans += root.data + " ";
        ans += inOrder(root.right);
    }
    return ans;
}
console.log("Inorder Traversal :",inOrder(root)); // -> 40 20 50 10 60 30

// Preorder Traversal
function preOrder(root) {
    let ans = "";
    if(root !== null){
        ans += root.data + " ";
        ans += preOrder(root.left);
        ans += preOrder(root.right);
    }
    return ans;
}
console.log("Preorder Traversal :",preOrder(root)); // -> 10 20 40 50 30 60

// Postorder Traversal
function postOrder(root) {
    let ans = "";
    if(root !== null){
        ans += postOrder(root.left);
        ans += postOrder(root.right);
        ans += root.data + " ";
    }
    return ans;
}
console.log("Postorder Traversal :",postOrder(root)); // -> 40 50 20 60 30 10