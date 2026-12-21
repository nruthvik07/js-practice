"use strict";

function stackPush(stack, x) {
    stack.push(x);
}

function stackPop(stack) {
    if (stack.length === 0) {   // returns null when empty: 0 could be a real value, null can't
        return null;
    }
    return stack.pop();
}

function stackPeek(stack) {
    if (stack.length === 0) {
        return null;
    }
    return stack[stack.length - 1];
}

function stackIsEmpty(stack) {
    return stack.length === 0;
}

function stackSize(stack) {
    return stack.length;
}

function enqueue(queue, x) {
    queue.push(x);
}

function dequeue(queue) {
    if (queue.length === 0) {
        return null;
    }
    return queue.shift();
}

function front(queue) {
    if (queue.length === 0) {
        return null;
    }
    return queue[0];
}

function queueIsEmpty(queue) {
    return queue.length === 0;
}

function queueSize(queue) {
    return queue.length;
}

const stack = [];
stackPush(stack, 10);
stackPush(stack, 20);
stackPush(stack, 30);

console.log(stackPop(stack));
console.log(stackPeek(stack));
console.log(stackSize(stack));

while (!stackIsEmpty(stack)) {
    console.log(stackPop(stack));
}

console.log(stackIsEmpty(stack));
console.log(stackPop(stack));

const queue = [];
enqueue(queue, 10);
enqueue(queue, 20);
enqueue(queue, 30);

console.log(dequeue(queue));
console.log(front(queue));
console.log(queueSize(queue));

while (!queueIsEmpty(queue)) {
    console.log(dequeue(queue));
}

console.log(queueIsEmpty(queue));
console.log(dequeue(queue));
