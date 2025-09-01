import { Tree } from "./Tree.js";
import { prettyPrint } from "./prettyPrint.js";


function generateRandomArray(size = 15, max = 100) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * max));
}


function printTraversal(name, traversalFn) {
  let result = [];
  traversalFn((node) => result.push(node.data));
  console.log(`${name}:`, result.join(" "));
}

// =====================
// DRIVER SCRIPT
// =====================


const randomNumbers = generateRandomArray();
console.log("Random numbers:", randomNumbers);

const tree = new Tree(randomNumbers);


console.log("Is balanced initially?", tree.isBalanced());


console.log("\nTree structure (initial):");
prettyPrint(tree.root);


printTraversal("Level order", (cb) => tree.levelOrderForEach(cb));
printTraversal("Inorder", (cb) => tree.inOrderForEach(cb));
printTraversal("Preorder", (cb) => tree.preOrderForEach(cb));
printTraversal("Postorder", (cb) => tree.postOrderForEach(cb));


[120, 150, 200, 250, 300].forEach((n) => tree.insert(n));

console.log("\nIs balanced after inserting >100?", tree.isBalanced());
console.log("Tree structure (after unbalance):");
prettyPrint(tree.root);


tree.rebalance();
console.log("\nIs balanced after rebalance?", tree.isBalanced());


console.log("Tree structure (after rebalance):");
prettyPrint(tree.root);


printTraversal("Level order (after rebalance)", (cb) =>
  tree.levelOrderForEach(cb)
);
printTraversal("Inorder (after rebalance)", (cb) => tree.inOrderForEach(cb));
printTraversal("Preorder (after rebalance)", (cb) => tree.preOrderForEach(cb));
printTraversal("Postorder (after rebalance)", (cb) =>
  tree.postOrderForEach(cb)
);
