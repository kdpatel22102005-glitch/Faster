// let n = prompt("write your number");
// n = parseInt(n);
// for(let i=n; i<=n*10; i=i+n){
//     console.log(i);
// }

// for (let i=1; i<=3; i++) {
//     console.log(`outer loop ${i}`);
//     for(let j=1; j<=3; j++){
//         console.log(j);

//     }
// }


// let k = 5;
// while(k>=1) {
//     console.log(k);
//     k--;
// }

// i = 0;
//  while(i<=20) {
//     console.log(i);
//  }

// const  favmovie = "krish";
//  let guess = prompt("guess my favorite movie ");

//  while ( guess != favmovie){
//   if(guess == "quit"){
//     console.log("you quit");
//     break;
//   }
//    guess = prompt("plese try again");

//  }
  
// if(guess == favmovie) {
//   console.log("congrats!!");
// }

// let i =1;
// while(i<=5) {
//   if(i == 3){
//     break;
//   }
//   console.log(i);
//   i++;
// }
// console.log("we used break at 3");

// let fruits = ["mango","apple","banana","litchi","orange"];
// fruits.push("pinapple");

// for(let i=5-1; i>=0; i--) {
//   console.log(i,fruits[i]);
// }


// let cars = [ ["maruti","tata","bmw","toyota"],["shift","thar","scorpio","defender"]];


// for(let i=0; i<cars.length; i++) {
//   console.log(i,cars[i],cars[i].length);
//   for( let j=0; j<cars[i].length; j++) {
//     console.log(`j=${j}, ${cars[i][j]}`);
//   }
// }

// let student = [ ["krish",85],["ruchi",65],["keni",90],["raj",35],["jiya",55],["jay",88]];

// for (let i=0; i<student.length; i+1) {
//   console.log(`info of student #${i++}`);
//   for( let j=0; j<student[i].length; j++) {
//     console.log(student[i][j]);
//   }
//  }

// let fruits = ["mango","apple","banana","litchi","orange"];
 
// for(fruit of fruits) {
//   console.log(fruit);
// }
// for(char of "krish patel"){
//   console.log(char);
// }

// let todo = [];
//  let req = prompt("please enter your request");

//  while(true) {
//     if(req == "guit") {
//       console.log("quitting app");
//       break;
//     }

//     if(req == "list"){
//       console.log("-------------");
//       for(let i=0; i<todo.length;i++) {
//         console.log(i,todo[i]);
//       }
//       console.log("-------------");
  
//  } else if (req == "add") {
//     let task = prompt("please enter the task you want to request");
//     todo.push(task);
//     console.log("task added");
//  }  else if (req == "delete") {
//     let idx = prompt("please enter the index");
//     todo.splice(idx,1);
//     console.log("task delete");
//  }
//  req = prompt("please enter your request");
// }
 

// let number = 287152;
//  let sum = 0;

//  let copy = number;

//  while(copy>0) {
//     digit = copy % 10;
//     sum = sum + digit;
//     copy = Math.floor(copy/10);
//  }
//  console.log(sum);


// let n = 10;
// let factorial = 1;

// for(let i=1; i<=n; i++) {
//   factorial *= i;
// }
// console.log(`factorial of ${n} is ${factorial}`);


// let arr = [2,5,10,4,76,33,9,22];

// let largest = 0;

// for(let i=0; i<=arr.length; i++) {
//   if(largest < arr[i]) {
//     largest = arr[i];
//   }
// }
// console.log(largest);

// const student = {
//     name: "krish patel",
//     age: 20,
//     marks: 75.5,
//     city: "gujrat"
// };

// let student2 = ["keni patel",23,80,"gujrat"];


// const item = {
//     price: 100.99,
//     discount: 50,
//     colors: ["red","blue"]
// };

// const post = {
//     username: "@krishpatel",
//     content: "this is my #firstpost",
//     likes : 500,
//     repost: 10,
//     tags: ["@kenipatel","ruchipatel"],
// };

// const obj = {
//     1: "a",
//     2: "b",
//     true:"c",
//     null:"d",
//     undefined:"e"
// };

// const classinfo = {
//     krish: {
//         grade: "A",
//         city: "Ahmedabad"
//     },
//     ruchi: {
//         grade: "B",
//         city: "mehsana",
//     },
//     keni : {
//         grade: "A+",
//         city: "surat"
//     },

// };

// const classinfo = [

//      {   name: "krish", 
//          grade: "A",
//          city: "Ahmedabad"
//     },
//     {
//        name: "ruchi", 
//          grade: "B",
//           city: "mehsana",
//     },

// ];

// let  max = prompt("enter the max number");

// const random = Math.floor(Math.random() * max) + 1;
// console.log(random);

// let guess = prompt("guess the number");

// while(true) {
//     if(guess == "quit"){
//         console.log("user quit");
//         break;
//     }

//     if(guess == random) {
//         console.log("you are right,random num was !! random num was", random);
//         break;
//     }   else if(guess < random) {
//         guess = prompt("your guess too small .please try again");
//     } else {
//         guess = prompt("your num is large. please try again");
//     }
//     // else {
//     //  guess = prompt("your guess was wrong.please try again");
//     // }

// }

// function hello() {
//     console.log("hell0");
// }
//     hello();
//     hello();
//     hello();
  
// function name() {
//     console.log("krish");
// }
//  name();
// name();

// function print1to5() {
//         for(let i = 1; i<=5; i++){
//             console.log(i);
//         }
// }
// print1to5();

// function isAdult() {
//     let age = 18;
//     if( age >= 20) {
//         console.log("adult");
//     }else {
//         console.log("not adult")
//     }
// }
// isAdult();

// function poem() {
//     console.log("Twinkle twinkle ,little star");
//     console.log("how  i wonder you are");
// }
//     poem();

//     function rolldice() {
//     let random = Math.floor(Math.random() * 6) + 1;
//     console.log(random);
//     }

// rolldice();
// rolldice();
// rolldice();
// rolldice();
// rolldice();
// rolldice();

// function printname(name,age) {
//     console.log(`${name}'s age is ${age}.`);
// }
// printname("krish",20);
// printname("ruchi",19);

// function sum(a,b) {
//     console.log(a+b);
//     return a+b;
// }
// console.log(sum(sum(2,3),5));
// sum(2,5);

// function avg(a,b,c) {
//     let avg = (a+b+c) / 3
//     console.log(avg);
// }
// avg(5,10,5);


// function pointtable(n) {
//     for(let i=n; i<=n*15;i+=n){
//         console.log(i);
//     }
// }
// pointtable(20);

// function adult(age) {
//     if(age>=18) {
//         return "adult";
//     }else {
//         return "not adult";
//     }
// }
// function sum(n) {
//     let sum = 0;
//     for( i=1; i<=n; i++){
//         sum += i;
//     }
//     return sum;
// }
//  let str = ["hi","hello","bye","!"];
//  function concat(str) {
//     let result = " ";
//     for(let i=0; i<str.length; i++){
//         result += str[i];
//     }
//     return result;
// }

// function outerfun() {
//     let x = 5;
//     let y = 8;
//     function innerfun() {
//         console.log(x);
//     }
//     innerfun();
// }


// let greet = "hello";

// function changegreet() {
//     let greet = "namaste";
//     console.log(greet);
//     function innergreet(){
//         console.log(greet);
//     }
//     innergreet();
// }
// console.log(greet);
// changegreet();
// console.log(greet);

// let name = "krish";

// let sum = function(a,b) {
//     return a+b;
// }
// let hello = function() {
//     console.log("hello");
// }

// function multiplegreed(func,count){
//     for(let i=1; i<=count; i++){
//         func();
//     }
// }
// let greet = function() {
//     console.log("hello");
// }
// multiplegreed(function() {console.log("namaste")},1000);




// function oddandeven(request) {
//     if(request == "odd"){
//         let odd = function(n) {
//     console.log(!(n%2== 0));
//     }
//     return odd;
// }else if(request == "even") {
//     let even = function(n) {
//         console.log(n%2 == 0);
//     }
//     return even;
// }else {
//     console.log("wrong request");
//     }
// }

// let request = "odd";

// const calculator = {
//      num: 22,
//     add: function(a,b) {
//         return a+b;
//     },
//     sub: function(a,b) {
//         return a-b;
//     },
//     mul: function(a,b){
//         return a*b;
//     }
// };

// let arr = [8,9,33,22,76,45,2,6,9,88];

// let num = 2;

// function getelements(arr,num) {
//     for(let i = 0; i< arr.length; i++){
//         if(arr[i] > num) {
//             console.log(arr[i]);
//         }
//     }
    
// }

// getelements(arr,num);

// const student = {
//     name : "krish",
//     age: 19,
//     city: "Ahmedabad",
//     math: 85,
//     che : 65,
//     phy :  75,
//     getavg(){
//         console.log(this);
//     let avg = (this.math+this.che+this.phy) / 3;
//     console.log(`${this.name} got avg marks = ${avg} `);
//     }
// }
// console.log("heklo");
// try {
//     console.log(a);
// } catch(err) {
//      console.log("catch the erroe");
// }

// const sum = (a,b) => {
//     console.log(a+b);

// }

// const cube = (n) => {
//     return n*n*n;
// }

// const mul = (a,b) => a*b;

// console.log("hello hyy");
// setTimeout( () => {
//  console.log("krish patel");
// },4000);
// console.log("welcome to my coding life");

// console.log("hyyy welcome");

// let id = setInterval( () => {
//     console.log("hyy welcome my coding life");
// },1000);

// console.log(id);

// let id2 = setInterval( () => {
//     console.log("and enjoying ");
// },2000);

// console.log(id2);

// const student = {
//     name: "krish",
//     marks: 85,
//     age: 19,
//     prop: this,
//     getname: function(){
//         console.log(this);
//         return this.name;
//     },
// };

// const square = (n) => n*n;
// console.log(square(4));

// let id = setInterval(() => {
//     console.log("krish");
// },2000);

// setTimeout(() => {
//     clearInterval(id);
//     console.log("stop")
// }, 10000);


// let arr =[1,2,3,4,5];

// arr.forEach((el) => {
// console.log(el);
// })
// arr.forEach(function(el) {
//     console.log(el);
// });
// let print = function(el) {
//     console.log(el);
// };

// arr.forEach(print);

// let arr = [{
//     name:"krish",
//     age:19,

// },{
//     name:"keni",
//     age:24,

// },{
//     name:"ruchi",
//     age:19,

// }];

// arr.forEach((student) => {
//     console.log(student.age);
// });

// let gpa = arr.map((el) =>{
//     return el.age / 10;
// });
// let num = [1,2,3,4,5,76,5,75,9];
// let ans = num.filter((el) => {
//     return el < 5;
// });

// let num = [1,2,3,75,22,4,5,99];

// let finalvaluse = num.reduce((res,el) =>{
//     console.log(res);
//     return res + el;
// });
// console.log(finalvaluse);

// let arr = [23,45,5,55,75,9,28,65];

// let max = -1;

// for(let i=0;i<arr.length;i++) {
//     if(max < arr[i]){
//         max = arr[i];
//     }
// }

// console.log(max);

// let ans = arr.reduce((max,el) => {
//     console.log(max);
//     return max + el;
//     if(max<el) {
//         return el;
//      } else {
//             return max;
//         }
//     });
// console.log(max);

// let num = [10,20,30,40,50];

// let Ans = num.every((el) => el % 10 == 0);

// console.log(Ans);

// function mul(a,b,callback)
// {
//     ans = a*b 
//     document.write("result is : " +ans);
//     callback();
// }
// function display(){
//     document.write("<br/>good job");
// }
// mul(10,20,display);

// function max(a,b,c){
//     console.log(a=b ,b=c , a=c);
// }

// function calcmax(a,b,c) {
//     let max = (a=b, b=c ,c=a);
//     document.write(max);
// }
// calcsum(22,33,44);
// function max(a, b, c) {
//     if (a >= b && a >= c) {
//         return a;
//     } else if (b >= a && b >= c) {
//         return b;
//     } else {
//         return c;
//     }
    

// 
// let result = max(10, 25, 15);
// document.write("Maximum number is: " + result);
















// function displayPrimes() {
//     for (let num = 2; num <= 100; num++) {
//         let isPrime = true;

//         // check divisibility
//         for (let i = 2; i < num; i++) {
//             if (num % i === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }

//         if (isPrime) {
//             document.write("<br/>",num);
//         }
//     }

// }
// displayPrimes();












// function mul(a,b,callback)
// {
//     ans = a*b
//     document.write("the result is :" + ans);
//     callback();
// }

// function display(){
//     document.write("</br>good bye");
// }

// mul(10,20,display);












// function sumofthree(a,b,c) {
//     document.write(a+b+c);
    
// }

//     function calssum(a,b,c) {
//         let sum = a+b+c;
//         document.write(sum);
//   }
//     calssum(2,4,6);



















// function findMax(a, b, c) {
//     let max = a;

//     if (b > max) {
//         max = b;
//     }
//     if (c > max) {
//         max = c;
//     }

//     return max;
// }
// let result = findMax(10, 25, 7);
// document.write("Maximum value is: " + result);




























// function bubblesort(arr) {

//     let n = arr.length;

//     for(let i = 0; i< n-1; i++) {
//         for(let j = 0; j<n-i-1; j++) {
//             if(arr[j] > arr[j+1]){

//                 // swap 

//                 let temp = arr[j];
//                 arr[j] = arr[j+1];
//                 arr[j+1] = temp;
//             }
//         }
//     }

//     return arr;
// }

// let numbers = [ 22,3,76,5,99,1,8,44];
// document.write("bubble sort :",bubblesort(numbers));




























// function selection(arr) {
//     let n = arr.length;


//     for(let i = 0; i < n-1; i++) {
//         let minIndex = i;

//         for(let j = i+1; j < n; j++) {

//                 if(arr[j] < arr[minIndex]){
//                     minIndex = j;
//                 }
//         }
//             if (minIndex !== i) {
//                     let temp = arr[i];
//                     arr[i] = arr[minIndex];
//                     arr[minIndex] = temp;
//             }
        
//     }

//     return arr;

// }

// let numbers= [34,54,7,12,99,22,8];
// document.write("selection sort :", selection(numbers));






































// function insertionSort(arr) {
//     let n = arr.length;

//     for (let i = 1; i < n; i++) {
//         let key = arr[i];
//         let j = i - 1;

//         // Shift elements of arr[0..i-1] that are greater than key
//         while (j >= 0 && arr[j] > key) {
//             arr[j + 1] = arr[j];
//             j--;
//         }

//         // Insert key at correct position
//         arr[j + 1] = key;
//     }

//     return arr;
// }

// // Example usage
// let numbers = [12, 11, 13, 5, 6];
// console.log("Sorted Array:", insertionSort(numbers));




















// let nums = [1,2,3,4,5,6,7];

// let max = nums.reduce((max, el) => {
//     if(max < el) {
//         return el;
//     } else {
//         return max;
//     }
// });
// console.log(max);



















// function binarysearch(arr,key) {
//     let low = 0;
//     let high = arr.length -1 ;

//     while(low<=high) {
//         let mid = Math.floor((low+high)/2);

//         if(arr[mid] == key) {
//             return mid;

//         }
//         else if (key <arr[mid]) {
//             high = mid -1;
//         }
//         else {
//             low = mid + 1;
//         }
//     }

//     return -1;
// }

// let numbers = [10,20,30,40,50,60]
// let key = 40;

// let result = binarysearch(numbers,key);


// if(result !== -1)
//     document.write("element found at inndex :",result);
// else 
//     document.write("element not found");



















// const func = (arg1, ard2 ..) => {function definition}




// const square = (n) => n*n;

// console.log(square(5));



// const mul = (a,b) => ( a*b );










//timeout
// console.log( "hi there !");

// setTimeout(() => {
//     console.log("krish patel");
    
// },5000);

// console.log("welcome to ");































// console.log("keni patel not perfect name");

// setInterval(() => {console.log("dr keni patel")
    
// }, 5000);

// console.log("this name is perfect");























// Array function

// let arr = [1,2,3,4,5];

// function print(el) {
//     console.log(el);
// }

// arr.forEach(print);

// or


// arr.forEach(function(el) {
//     console.log(el);
// });





// let num = [1,2,3,4];

// let double = num.map((el) => {
//     return el*el;
// });





// let num = [2,3,4,5,6,7,8];
// let ans = num.filter((el) => {
//     return el % 2 == 0;

//}














// call stack
// function one () {
//     return 1;
// }

// function two () {
//     return one() + one();
// }

// function three () {
//     let ans = two() + one();
//     console.log(ans);
// }









// function savetoDB(data,success, failure) {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if(internetSpeed > 4) {
//         success();
//         console.log("your data saved : ",data);
//     } else {   
//         failure();
//     }
// }


// savetoDB(
//     "krish patel",
//      () => {
//     console.log("your data was saved :");
//     savetoDB("hello world ",() => {
//         console.log("success2: data2 saved");
//     })
// },
//  () => {
//     console.log("weak connection, data not saved :");
// }
// );




















//  function getnum() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() =>  {
//             let num = Math.floor(Math.random() * 10) + 1;
//             console.log(num);
//             resolve();
//         }, 1000);
//     });
// }

// async function demo() {
//    await getnum();
//    await getnum();
//    await getnum();   
//    await getnum();
//    await getnum();
// }





















// let url ="https://catfact.ninja/fact";

// fetch(url)
// .then((Res) => {
//     console.log(Res);
// })
// .catch((err) => {
//     console.log("error - ",err);

// });



// let btn = document.querySelector("button");

// btn.addEventListener("click", () => {
//     console.log("button was clicked");
// });

// let url ="https://catfact.ninja/fact";

// async function getfacts() {
//     try {
//         let res = await axios.get(url);
//         console.log(res);
//     } catch (e) {
//         console.log("error - ",e);
//     }
// }





