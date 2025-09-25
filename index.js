//task 1
//    function outerloop(){
//     count = 0;
//     return function(){
//         count++;
//         return count;
//     }
// }
// let inner = outerloop();
// console.log(inner());
// console.log(inner());

// //*********************************************** */

//task 2

//***************************************************** */
// //task 3
// function customMap(array,task){
//     let result = [];
//     for(let i=0;i<array.length;i++){
//         result.push(task(array[i]));//task(array[i]) is callback function mtlb array mn kya store krna hai aur task mn wo define krna hai
//     }
//     return result;
// }
// let numbers = [1,2,3,4,5];
// let result = customMap(numbers,function(num){
//     return num*2;
// });
// console.log(result);
//********************************************** */
//task 4
//  Function jo ek Promise return karega
// function wait(ms) {
//   return new Promise((resolve, reject) => {
//     // setTimeout ek async function hai
//     setTimeout(() => {
//       resolve(ms);   // success case: promise resolve ho raha hai
//       // agar error dikhana ho to reject("Error!") use kar sakte hain
//     }, ms);
//   });
// }

// //function call
// let myPromise = wait(3000);  



//   myPromise.then(time => {   // jab resolve hoga
//     console.log("Resolved after " + time + " ms");
//   })
//   .catch(error => { // agar reject hota to ye chalega
//     console.log("Error:", error);
//   });

//********************************************** */
//task 5
// function deepClone(obj) {
//   return JSON.parse(JSON.stringify(obj)); // ye deep clone hai using json methods  stringify object ko string mn convert krta hai aur parse us string ko wapis object mn convert krta hai                                                                                                                                         
// }

// Example object
// const original = {
//   name: "Ali",
//   hobbies: ["Cricket", "Coding"],
//   address: {
//     city: "Lahore",
//     zip: 54000
//   }
// };

// const copy = deepClone(original);

// // Copy mein changes karte hain
// copy.name = "Sara";
// copy.hobbies.push("Reading");
// copy.address.city = "Karachi";

// console.log("Original:", original);
// console.log("Copy:", copy);
//*********************************************** */
//task 6

// function memoize(fn) {
//   const cache = {};

//   return function(a, b) {//agr result already cache mn hai to wapis wo return krdo agr nahi hai to naya calculate kro
//     const key = a + "," + b;
//     if (cache[key]) {
//       console.log("From cache:", key);
//       return cache[key];
//     }
//     console.log("Calculating new:", key);//agr new result calculate krna hai to ye code run hoga
//     const result = fn(a, b);
//     cache[key] = result;
//     return result;
//   };
// }

// function add(x, y) {
//   return x + y;
// }

// const memoAdd = memoize(add);

// console.log(memoAdd(2, 3));
// console.log(memoAdd(2, 3));
// console.log(memoAdd(4, 3));
//*********************************************** */
//task 7

    // const list = document.getElementById("myList");
    // const addButton = document.getElementById("addItem");

    // // Event delegation: parent <ul> pe listener lagaya
    // list.addEventListener("click", function(e) {
    //   if (e.target && e.target.nodeName === "LI") {//nodeName/tagName uppercase return karte hain, isliye "LI" sahi hai.
    //     //target wo element hai jispe click hua
    //     alert("You clicked: " + e.target.textContent);//iska mtlb hai k agr clicked element li hai to us k ander jo likha hai wo show hoga jesy nichy hum ny likha hai item aur countis liye show hoga item3 item4...
    //   }
    // });

    // // Dynamically add new items
    // let count = 3;
    // addButton.addEventListener("click", function() {
    //   const li = document.createElement("li");
    //   li.textContent = "Item " + count++;
    //   list.appendChild(li);
    // });

    //*************************************************** */
  // task 8

 

// function throttle(func, delay) {//throttle ka mtlb hai k aap jitni dfa mrzi function ko call krein wo given delay k bad hee chly ga
//   let lastCall = 0;
//   return function() {
//     const now = Date.now();
//     if (now - lastCall >= delay) {//Ye check karta hai:

// //Kya abhi aur last baar ke call ke beech ka gap kam se kam delay (e.g. 1000ms = 1 sec) hua hai?”

// //Agar gap chhota hai → function skip ho jayega.mtlb agr abhi 1 second poora ni hwa to ye skip ho jy ga

// //Agar gap bara hai (1 sec ya zyada) → function chal jayega. agr aik second poora ho gya hai to ye function agli output show krwa dy ga
//       lastCall = now;
//     }
//   };
// }

// // Simple function
// function sayHello() {
//   console.log("Hello! Time:", new Date().toLocaleTimeString());
// }

// // Throttled version (1 sec)
// const throttledHello = throttle(sayHello, 1000);

// // Ab hum isko test karte hain
// setInterval(throttledHello, 200); 
//*************************************************** */
//task 9
//var in scop handling

// if (true) {
//   var a = 10;
// }
// console.log(a); // var sirf function k ander hee accissible hota hai lekin agr if for wagera use hon to bahir b accessible hota hai ye


// let in scop handling
// if (true) {
//   let b = 20;
//   console.log(b); // let sirf block k ander accessible hota hai bahir access krny py ye error deta hai
// }
// console.log(b); // yhan error aay ga kyun k ye block k bahir hai

//const 
// if (true) {
//   const a = 10;
//   console.log(a); // ye b block k ander hee access hota hai lekin ye reassign nhi hota
// }
// console.log(a); 
//************************************************** */


//task 10



// let count = 0;

// function fakeTask() {
//   count++;
//   if (count === 3) {
//     return "Success on attempt " + count;
//   } else {
//     throw "Failed on attempt " + count;
//   }
// }

// function retry(fn, attempts) {
//   for (let i = 1; i <= attempts; i++) {
//     try {
//       return fn();   // faketask wala function return hoga
//     } catch (err) {
//       console.log("Attempt", i, "failed:", err);
//     }
//   }
//   throw "All attempts failed";
// }

// console.log(retry(fakeTask, 5));//looop maximum 5 bar chlta hai lekin faketask 3 count pr success show krwa dega
//************************************************ */
//task 11
// class PubSub {
//   constructor() {
//     this.subscribers = []; // sab subscribers ki list
//   }

  
//   subscribe(callback) {
//     this.subscribers.push(callback);
//   }

 
//   publish(video) {
//     this.subscribers.forEach(callback => callback(video));
//   }
// }


// const channel = new PubSub();


// channel.subscribe(video => console.log("User 1 notified: New video -", video));//subscribe k call back mn ye save hoga
// channel.subscribe(video => console.log("User 2 notified: New video -", video));


// channel.publish("JavaScript Tutorial Part 1");//aur ye video k callback mn save hoga callback mean k hum console mn kya krwana chah rhy hain


//************************************************************* */
//task 12
//************************************************************* */
//task 13
//function ko compose krny ka mtlb hai 2 ya 2 sy ziada functions ko combine krna
// Compose function
// function compose(f, g) {
//   return function(x) {
//     return f(g(x)); // pehly double hoga phr square hoga
//   };
// }

// // Do simple functions
// const double = x => x * 2;
// const square = x => x * x;

// // Compose them mtlb do ya do sy ziada functions ko mila k aik function bnana
// const doubleThenSquare = compose(square, double);

// console.log(doubleThenSquare(3)); // 36
//********************************************** *//
// task 14
//url mn jo parameters hain uno objects mn convert krna


// Function jo query parameters ko parse karega
// function getQueryParams(url) {
  
//   let queryString = url.split("?")[1];  //string ko us jgah cut krdo jhan ?? aa gya jesy hello?world hoga hello world aur 1 ka mtlb indexing 1 sy start ho

//   // Agar query string hi na ho to empty object return kar do
//   if (!queryString) return {};

//   // "&" ka mtlb hai k key value pairs elada elada do
//   let pairs = queryString.split("&"); 

//   // Final result object
//   let params = {};

//   // Har ek pair ko "key=value" me torna
//   pairs.forEach(pair => {
//     let [key, value] = pair.split("=");  
//     params[key] = value;  // object me save karna mtlb name =   m aria
//   });

//   return params;
// }

// // let url
// const url = "https://example.com/page?name=Maria&age=22&city=Lahore";

// // Function call
// const result = getQueryParams(url);


// console.log(result);
//*************************************************************** */
//task 15
// Parent class
// class animal{
//   constructor(name){
//     this.name = name;
//   }
//   sound(){
//     return this.name + "makes a sound.";
//   }
// }
// class dog extends animal{
// constructor(name,breed){
//   super(name);//parent ka constructor call hoga is mn hum super k bgair this.name ni likh sakty
  
//   this.breed = breed;
// }
// sound(){
//   return this.name + " barks.";//jb child class mn parent class k method ko same name sy define krty hain to wo override ho jata hai aur child method run hota hai jesy sound
// }
// }
// const d1 = new dog("tommy","bulldog");
// document.write(d1.sound() + "<br>");
// document.write(d1.breed);
