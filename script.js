class Node {
    constructor(value) {
        this.data = value;
        this.left = null;
        this.right = null;
    }
}

class BST {
    constructor() {
        this.root = null;
    }

    insertNode(root, value) {
        if (!root) return new Node(value);
        if (value < root.data) root.left = this.insertNode(root.left, value);
        else if (value > root.data) root.right = this.insertNode(root.right, value);
        return root;
    }

    insert(value) {
        if (this.search(this.root, value)) return false;
        this.root = this.insertNode(this.root, value);
        return true;
    }

    minValue(root) {
        while (root.left) root = root.left;
        return root.data;
    }

    deleteNode(root, key) {
        if (!root) return null;
        if (key < root.data) root.left = this.deleteNode(root.left, key);
        else if (key > root.data) root.right = this.deleteNode(root.right, key);
        else {
            if (!root.left) return root.right;
            if (!root.right) return root.left;
            root.data = this.minValue(root.right);
            root.right = this.deleteNode(root.right, root.data);
        }
        return root;
    }

    search(root, key) {
        if (!root) return false;
        if (root.data === key) return true;
        return key < root.data ? this.search(root.left, key) : this.search(root.right, key);
    }

    inorder(root, arr) {
        if (!root) return;
        this.inorder(root.left, arr);
        arr.push(root.data);
        this.inorder(root.right, arr);
    }

    preorder(root, arr) {
        if (!root) return;
        arr.push(root.data);
        this.preorder(root.left, arr);
        this.preorder(root.right, arr);
    }

    postorder(root, arr) {
        if (!root) return;
        this.postorder(root.left, arr);
        this.postorder(root.right, arr);
        arr.push(root.data);
    }
}

const tree = new BST();
const svg = document.getElementById("tree-container");

function showComplexity() {
    document.getElementById("complexity").innerHTML =
        `Best Case: O(log n)<br>
         Worst Case: O(n)<br>
         Space Complexity: O(h)<br>
         Reason: Depends on tree height (balanced vs skewed)`;
}

function insert() {
    const val = parseInt(document.getElementById("value").value);
    if (isNaN(val)) return;
    const success = tree.insert(val);
    document.getElementById("result").innerText = success ? `Inserted ${val}` : `Value ${val} already exists`;
    drawTree();
    showComplexity();
}

function deleteNode() {
    const val = parseInt(document.getElementById("value").value);
    if (isNaN(val)) return;
    if (!tree.search(tree.root, val)) {
        document.getElementById("result").innerText = `Value ${val} not found`;
    } else {
        tree.root = tree.deleteNode(tree.root, val);
        document.getElementById("result").innerText = `Deleted ${val}`;
    }
    drawTree();
    showComplexity();
}

function search() {
    const val = parseInt(document.getElementById("value").value);
    if (isNaN(val)) return;
    const found = tree.search(tree.root, val);
    document.getElementById("result").innerText = found ? `${val} Found` : `${val} Not Found`;
    drawTree();
}

function inorder() {
    let arr = [];
    tree.inorder(tree.root, arr);
    document.getElementById("result").innerText = `Inorder: ${arr.join(" ")}`;
}

function preorder() {
    let arr = [];
    tree.preorder(tree.root, arr);
    document.getElementById("result").innerText = `Preorder: ${arr.join(" ")}`;
}

function postorder() {
    let arr = [];
    tree.postorder(tree.root, arr);
    document.getElementById("result").innerText = `Postorder: ${arr.join(" ")}`;
}

// Draw BST visually using SVG without animations
function drawTree() {
    svg.innerHTML = "";
    if (!tree.root) return;
    const width = svg.clientWidth;
    const levelHeight = 60; // reduced vertical gap

    function drawNode(node, x, y, offset) {
        if (!node) return;

        // Left child
        if (node.left) {
            const childX = x - offset;
            const childY = y + levelHeight;
            drawLine(x, y, childX, childY);
            drawNode(node.left, childX, childY, offset/2);
        }

        // Right child
        if (node.right) {
            const childX = x + offset;
            const childY = y + levelHeight;
            drawLine(x, y, childX, childY);
            drawNode(node.right, childX, childY, offset/2);
        }

        // Draw node circle
        const circle = document.createElementNS("http://www.w3.org/2000/svg","circle");
        circle.setAttribute("cx", x);
        circle.setAttribute("cy", y);
        circle.setAttribute("r", 20);
        circle.setAttribute("class", "node");
        svg.appendChild(circle);

        // Node text
        const text = document.createElementNS("http://www.w3.org/2000/svg","text");
        text.setAttribute("x", x);
        text.setAttribute("y", y+1);
        text.setAttribute("class", "node-text");
        text.textContent = node.data;
        svg.appendChild(text);
    }

    drawNode(tree.root, width/2, 40, width/4);
}

// Draw simple plain line between parent and child
function drawLine(x1, y1, x2, y2) {
    const line = document.createElementNS("http://www.w3.org/2000/svg","line");
    line.setAttribute("x1", x1);
    line.setAttribute("y1", y1+20);
    line.setAttribute("x2", x2);
    line.setAttribute("y2", y2-20);
    line.setAttribute("stroke","black");
    line.setAttribute("stroke-width","2");
    svg.appendChild(line);
}
