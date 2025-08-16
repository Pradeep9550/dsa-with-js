// Loop
//  for Loop
//  Q. print n time hello
//  Q. sum of n natural number 
//  Q. Factorial of number
//  Q. Factors of number       kis kis number se cut raha hai
//  Q. Prime number
// break and continue

// while loop
//  Q. sum of digit
//  Q. reverse of number
//  Q. strong number                145 -> 1! + 4! + 5!  ==  145  

// do-while
//  Q. Repeat hello
//  Q. Guess the number


// Loop --> for , while , do-while
// for(var i=0; i<=10; i++){
//     console.log(i)
// }

// for(var i = 20; i>=10; i--){
//     console.log(i)
// }

// for(var i = 1; i<=10;){             //infinite
//     console.log(i)
// }

// for(;;){                         //infinite
//     console.log(i)
// }


// Q. sum of n natural number 

// let num = Number(prompt("Kaha tk add krwaoge : "))
// if(isNaN(num)){
//     console.log("wrong input")
// } else{
//     if(num > 0){
//         let sum = 0;
//         for(var i = 1; i<=num; i++){
//             sum = sum + i;
//         }
//         console.log(sum)
//     } else {
//         console.log("should be +ve and more than 0")
//     }
// }



// Q. Factorial of number
// let num = Number(prompt("Enter the number : "))
// if(isNaN(num)){
//     console.log("wrong input")
// } else {
//     if(num > 0){
//         let fact = 1;
//         for(var i = 1; i<=num; i++){
//             fact = fact * i;
//         }
//         console.log(fact)
//     } else {
//         console.log("should be +ve and more than 0")
//     }
// }


// let num = +prompt("Enter a number : ")
// console.log(num)



//  Q. Factors of number

// let n = +prompt("Enter a number : ");
// if(isNaN(n)){
//     console.log("wrong inpput");
// } else{
//     if(n > 0){
//         for(var i = 1; i <= Math.floor(n/2); i++){
//             if(n % i === 0){
//                 console.log(i)
//             }
//         }
//         console.log(n)
//     } else{
//         console.log("should be +ve and more than 0")
//     }

// }


//  Q. Prime number

//  let n = +prompt("Enter a number :");
//  if(isNaN(n)) console.log("wrong input");
//  else{
//     if(n > 0){
//         var prime = true;
//         for(var i = 2; i<= Math.floor(n/2); i++){
//               if(n % i === 0){
//                 prime = false
//                 break;
//               }
//         }
//         console.log(prime)
//     }else {
//         console.log("should be +ve and more than 0")
//     }
//  }

// for(let i = 1; i<=10; i++){       1 - 6
//     if(i == 7) break;
//     else console.log(i)
// }


// for(let i = 1; i<=10; i++){      7 skip ho jayga
//     if(i == 7) continue;
//     else console.log(i)
// }


// while loop

// for(start; end; change){

// }

// start;
// while(end){
//     code
//     change;
// }


// var i = 1;
// while(i<10){
//     console.log(i);
//     i++;
// }

//  Q. sum of digit
// let n = +prompt("Enter a number : ")
// if(isNaN(n)) console.log("wrong input");
// else{
//     if(n > 0){
//         var sum = 0;
//         while(n>0){
//             var rem = n%10;
//             sum = sum + rem;
//             n = Math.floor(n/10);
//         }
//         console.log(sum)
//     } else {
//         console.log("should be +ve and more than 0")
//     }
// }


//  Q. reverse of number
// let n = +prompt("Enter a number : ");
// if(isNaN(n)) console.log("wrong input");
// else {
//     if(n > 0){
//         var rev = 0;
//         while(n > 0 ){
//             let rem = n%10;
//             rev = rev*10 + rem;
//             n = Math.floor(n/10);
//         }
//         console.log(rev)
//     }
//     else {
//         console.log("should be +ve and more than 0")
//     }
// }

//  Q. strong number
//  let n = +prompt("Enter a number : ");
// if(isNaN(n)) console.log("wrong input");
// else {
//     if(n > 0){
//         let sum = 0;
//         let copy = n;
//         while(n > 0){
//             let rem = n % 10;
//             let fact = 1;
//             for(var i = 1; i<=rem; i++){
//                 fact= fact * i;
//             }
//             sum = sum + fact;
//             n = Math.floor(n/10);
//         }
//         if(copy === sum){
//             console.log("Strong");
//         } else{
//             console.log("not strong")
//         }
//     }
//     else {
//         console.log("should be +ve and more than 0")
//     }
// }


// do-while                                      kam se kam ek bar chalega hi
                        
// do{
//     console.log("hello")
// }
// while(12>13);


// var i = 1;                                                1 - 9
// do{
//     console.log("hello");
//     i++;
// }
// while(i<10)


// let random = Math.floor(Math.random()*100)

// let guess  = -1;
// while(guess !== random){

//     // guess = +prompt("Guess the number :");
//     if(isNaN(guess) || guess < 1 || guess > 100){
//         console.log("try again b/w 1 - 100");
//        continue
//     }
//     if(guess > random){
//         console.log("too high, try again");
//     }else if(guess < random){
//         console.log("too low , try again")
//     }else{
//         console.log("congrats and number was" , guess)
//     }
// }