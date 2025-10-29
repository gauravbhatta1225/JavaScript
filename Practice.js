let fruits = ['apple', 'banana', 'cherry'];
console.log(fruits[1]); // Output: banana
console.log(Object.keys(fruits))
fruits[1]= 'blueberry';
console.log(fruits); // Output: ['apple', 'blueberry', 'cherry']
console.log(fruits.length); // Output: 3
console.log(typeof(fruits)); // Output: object
fruits.push('date');
console.log(fruits); // Output: ['apple', 'blueberry', 'cherry', 'date']
fruits.pop();
console.log(fruits); // Output: ['apple', 'blueberry', 'cherry']
fruits.shift();
console.log(fruits); // Output: ['blueberry', 'cherry']
fruits.unshift('avocado');
console.log(fruits); // Output: ['avocado', 'blueberry', 'cherry']
fruits.splice(1, 2, 'blackberry', 'cantaloupe');
console.log(fruits);    // Output: ['avocado', 'blackberry', 'cantaloupe', 'cherry']
fruits.sort();
console.log(fruits);   // Output: ['avocado', 'blackberry', 'cantaloupe', 'cherry']
fruits.reverse();
console.log(fruits);    // Output: ['cherry', 'cantaloupe', 'blackberry', 'avocado']
let array1=[7,2,3,4,5]
let sum=0; 
for (let i=0;i<array1.length;i++){
    sum=array1[i]+sum

}
console.log(sum);  // Output: 21
let array2=['a','b','c','d',1,2,"yes",true]
console.log(array2.length); // Output: 8
console.log(array2[3]); // Output: d
for (i=0;i<array2.length;i++){
    console.log(array2[i]);
}
// Excpecting same output from for..of loop
for (let element of array2){
    console.log(element);
}
// function
function greet(name){
    console.log("Hello"+" "+name);
}
greet("Gaurav"); // Output: Hello
