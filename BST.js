class Node{
    constructor(value){
        this.value = value
        this.left = null
        this.right = null
    }
}

export default class Tree{
    constructor(array){
        this.root = this.buildTree(array);
    }
    
    buildTree(array, s, e){
        
        s = 0;
        e = array.length - 1;
        
        array.sort((a, b) => a - b );
        
        
        
        let mid = Math.floor((s + e) / 2);
        if(this.root === null) this.root = array[mid]
        if(!array.length) return null;

        const root = new Node(array[mid]);

        if(s > e) return null;

        
        
        
        
        this.root = root.value
       
        
       
        //console.log(root);
    
        
            
        const leftSide = array.slice(s, mid);
        const rightSide = array.slice(mid+1);
        
        root.left = this.buildTree(leftSide, s, mid -1);
        root.right = this.buildTree(rightSide, mid + 1, e);
        
        

        
        return root;
        
        
    }; 
    includes(value) {


        if(!this.root){
            return false;
        }
        //let tree = this.buildTree(array);
        console.log(this.root);
        let tree = this.root;

        if(!tree){
            return false;
        }

        while(true){
            if(value < tree.value){
                tree = tree.left;
            } else if(value > tree.value){
                tree = tree.right;
            } else if(tree.value === value){
                return true;
            }
        }

        
        

    }
    insert(value){
        let newNode = new Node(value);
        let tree = this.root;
        
       if(!tree) return null;

        while(true){
            
            if(newNode.value > tree.value){
                if(!tree.right){
                    tree.right = newNode;
                    
                    return this;
                } else {
                    tree = tree.right;
                };
            } if(newNode.value < tree.value) {
                if(!tree.left){
                    tree.left = newNode;
                    
                    return this;
                } else {
                    tree = tree.left;
                };
                
                
            } else {
                if(newNode.value === tree.value){
                    return "value exists in tree";
                }
            }
            
        };
        
    }


    // returns smallest node to the right of the tree;
    smallestNode(node){
        while(!(node.left === null))
        node = node.left;

        return node;
        
        
    }
    


    delete(value){
        
        let root = this.deleteNode(this.root, value);
        let tree = root;
        return tree;
    }

    deleteNode(current, value){
      
        if(current === null || current === undefined){
            console.log("Value is not found");
            return null;
        };
        //if doesn't exist return null;
        if(value === null || value === undefined || !value ) return;
      
        if(value === current.value){
            if(current.left === null && current.right === null){
                return null;
            } else if (current.left === null){
                return current.right;
            } else if (current.right === null){
                return current.left;
            } else {
                // this condition finds the smallest node to the right of the tree;
                let tempNode = this.smallestNode(current.right);
                current.value = tempNode.value;
                current.right = this.deleteNode(current.right, tempNode.value);
                return current;
            }
        } else if (value < current.value){
            current.left = this.deleteNode(current.left, value);
            return current;
        } else {
            current.right =  this.deleteNode(current.right, value);
            return current;
        } 
     
                
    }


   

    levelOrderForEach(callback){

        if(!callback){
            throw new Error("Callback required");
        }
        

        let currentNode = this.root;
        if(currentNode === null) return null;


        let queue = [];
        
        queue.push(currentNode);
        
        console.log(currentNode);
        while(queue.length){
            currentNode = queue.shift();
            callback(currentNode.value);
            if(currentNode.left) queue.push(currentNode.left);
            if(currentNode.right) queue.push(currentNode.right);
        };

        
    };

    inOrderForEach(callback){

        if(!callback){
            throw new Error("Callback required");
        }

        let currentNode = this.root;
        if(currentNode === null) return null;

        let arr = [];
        
        
        while(arr.length || currentNode !== null){
            
            
            
            if(currentNode !== null){
                arr.push(currentNode);
                currentNode = currentNode.left;
            } else {
                currentNode = arr.pop();
                callback(currentNode.value);
                currentNode = currentNode.right;
            }
              
        }
        
         
    }

    preOrderForEach(callback){
        let currentNode = this.root;
        
        
        

        if(currentNode === null) return null;
            
        let queue = [];
        
        
        while(queue.length || currentNode !== null){
           
            if(currentNode !== null){
                callback(currentNode.value);
                queue.push(currentNode);
                currentNode = currentNode.left;
            } else {
                currentNode = queue.pop();
                currentNode = currentNode.right;
            }
        }
    }
    postOrderForEach(callback){
        
        const traverse = (node) => {
            if(!node) return;
            traverse(node.left);
            traverse(node.right);
            callback(node.value);
        }
        traverse(this.root);
    }

    getHeight(node){
        if(node === null) return -1;
        let lh = this.getHeight(node.left);
        let rh = this.getHeight(node.right);
        
        return Math.max(lh, rh) + 1;
    }

    height(value){
        let currentNode = this.root;
        if(currentNode === null) return null;
        
        while(currentNode !== null){
            if(value === currentNode.value){
                return this.getHeight(currentNode);

            } else {
                if(value < currentNode.value) currentNode = currentNode.left;
                    
                if(value > currentNode.value) currentNode = currentNode.right;
                       
            }
        }
    }

    getDepth(value, root = this.root){
        if(root === null) return -1;

        let nodeDepth = -1;
        
        if(root.value === value || (nodeDepth = this.getDepth(value, root.left)) >= 0 || (nodeDepth = this.getDepth(value , root.right)) >= 0){
            return nodeDepth + 1;
            
        }

        return nodeDepth;
        
        
        
    }


    depth(value){
        let currentNode = this.root;
        if(currentNode === null) return null;

        while(currentNode !== null){
            if(value === currentNode.value){
                return this.getDepth(currentNode.value);

            } else {
                if(value < currentNode.value) currentNode = currentNode.left;
                if(value > currentNode.value) currentNode = currentNode.right;
            }
        }
        
    }
    isBalanced(){
       if(this.checkBalanced(this.root) != -1){
        return `${this.checkBalanced(this.root)}: BST is balanced`
       } else {
        return `${this.checkBalanced(this.root)}: BST is not balanced `
       };

    }
    checkBalanced(node){
        //check root left and right subtree
        if(node === null) return -1;

        let lh = this.checkBalanced(node.left);
        let rh = this.checkBalanced(node.right);
        
        //if at anytime a node leftHeight - rightHeight > 1 returns -1 which is false;
        if(Math.abs(lh - rh) > 1) return -1;
        else return Math.max(lh, rh) + 1;
          
    }
    rebalanced(){
        let newTree;

        newTree = new Tree(this.rebalanceTree(this.root));

        console.log(newTree);
    }
    rebalanceTree(node){
        //use a traversal method to provide a new array to the buildTree() function.
        let arr  = [];

        if(node === null) return null;
        this.rebalanceTree(node.left);
        this.rebalanceTree(node.right);
        arr.push(node.value);

        return arr;
    }
}








/*
BST.buildTree;
let levelOrderResults = [];
let inOrder = [];
let preOrder = [];
let postOrder = [];

console.log(BST.includes(22));
console.log(BST.insert(10));
console.log(BST.insert(20));
console.log(BST.insert(50));
console.log(BST.insert(17));
console.log(BST.insert(66));
console.log(BST.insert(56));
console.log(BST.insert(21));
console.log(BST.delete(20));
console.log(BST.delete(27));
console.log(BST);
console.log(BST.height(21));
console.log(BST.depth(10));
console.log(BST.isBalanced());

BST.levelOrderForEach((value) => {
    levelOrderResults.push(value);
});

BST.inOrderForEach((value) => {
    inOrder.push(value);
    
});

BST.preOrderForEach((value) => {
    preOrder.push(value);
});

BST.postOrderForEach((value) => {
    postOrder.push(value);
});


// for the arrays of the traversal result of the binary tree.
console.log(levelOrderResults);
console.log(inOrder);
console.log(preOrder);
console.log(postOrder);




// for the visual of the binary tree;
let root = BST.root;
let node = root;

const prettyPrint = (node = root, prefix = '', isLeft = true) => {
    if(node === null || node === undefined){
        return;
    }


    prettyPrint(node.right, `${prefix}${isLeft ? '|  ':'  '}`, false);
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
}

prettyPrint();

*/