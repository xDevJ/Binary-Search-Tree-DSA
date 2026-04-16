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


//const BST = new tree(randomNumArr(10, 100));
let BST =  new tree([27, 8, 9, 56, 1, 49, 57, 58, 39]);
let preOrder = [];
let postOrder = [];
let inOrder = [];

// the tree class function takes in an array
let rebalanceArr = [];

BST.delete(1);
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




//const BST2 = new tree(rebalanceArr);


console.log(BST.isBalanced());
console.log(`preOrder: ${preOrder}`);
console.log(`postOrder : ${postOrder}`);
console.log(`inOrder : ${inOrder}`);

BST.rebalanced((value) => {
    rebalanceArr.push(value);
    BST = new tree(rebalanceArr);
});

console.log(BST.isBalanced());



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
