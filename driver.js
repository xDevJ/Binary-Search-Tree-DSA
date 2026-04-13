import tree from "./BST.js";

// to generate random numbers in array for new tree;
function randomNumArr(count, max){
    const randomNums =[];

    while(randomNums.length < count){
        const randomNum = Math.floor(Math.random() * max);
        randomNums.push(randomNum);
    }

    return randomNums;
}


const BST = new tree(randomNumArr(10, 100));
let preOrder = [];
let postOrder = [];
let inOrder = [];
BST.preOrderForEach((value) => {
    preOrder.push(value);
});
BST.postOrderForEach((value) => {
    postOrder.push(value);
});
BST.inOrderForEach((value) => {
    inOrder.push(value)
})
console.log(BST);

console.log(BST.isBalanced());
console.log(`preOrder: ${preOrder}`);
console.log(`postOrder : ${postOrder}`);
console.log(`inOrder : ${inOrder}`);





// FOR THE VISUAL OF THE BINARY TREE;
let root = BST.root;
//let node = root;

const prettyPrint = (node = root, prefix = '', isLeft = true) => {
    if(node === null || node === undefined){
        return;
    }


    prettyPrint(node.right, `${prefix}${isLeft ? '|  ':'  '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

prettyPrint();
