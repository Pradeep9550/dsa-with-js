// Q. valid voter
// Q. Shop discount
// Q. Bijili bill
// Q. INR denomination

// Ternary operator " ? : "


// switch and One case handling multiple values


// Q. valid voter

// let age = Number(prompt("Enter your age: "));

// if(isNaN(age)){
//     console.log("wrong input")
// }
// else if(age>=18){
//     console.log("you can vote")
// } else {
//     console.log("you can not vote")
// }





// Q. Shop discount

//    Amount                         Discount                  percent formla
//    0 - 5000                        0%                       1.  (500/1000)*100       
//    5001 - 7000                     5%                           console.log((500/1000)*100)          50%
//    7001 - 9000                     10%                      2.  if percent diya hai jaise 500 ka 5 percent kitna hoga 
//    more then 9000                  20%                          (500*5)/100          25

// let amount = Number(prompt("Enter amount: "))
// dis = 0;

// if(amount > 0 && amount <= 5000){
//     dis = 0;
// } else if(amount > 5000 && amount <= 7000){
//     dis = 5;
// } else if(amount > 7000 && amount <= 9000){
//     dis = 10
// } else if(amount > 9000){
//     dis = 20;
// }
// console.log(amount - Math.floor((amount*dis)/100))



//  Q. Bijili bill

//    Unit                          Price                 
//    0 - 100                        Rs. 4/unit                      
//    101 - 200                      Rs. 6/unit                      
//    201 - 400                      Rs. 8/unit                      
//    more than 400                  Rs. 13/unit                      
                   
// let unit  = prompt("Enter unit: ")
// let amount = 0;

// if(unit > 400){
//     amount = (unit - 400)*13;
//     unit = 400;
// } 
// if(unit > 200 && unit <= 400){
//     amount += (unit - 200)*8;
//     unit = 200;
// }
// if(unit >100 && unit <= 200){
//     amount += (unit- 100)*6;
//     unit = 100;
// }
// amount += unit*4;
// console.log(amount) 



// Q. INR denomination

// let amount = prompt("Enter amount: ")

// if(amount >= 500){
//     console.log("500 notes : " + Math.floor(amount/500));
//     amount = amount%500;
// }
// if(amount>= 200){
//     console.log("200 notes : " + Math.floor(amount/200));
//     amount = amount%200;
// }
// if(amount>= 100){
//     console.log("100 notes : " + Math.floor(amount/100));
//     amount = amount%100;
// }
// if(amount>= 50){
//     console.log("50 notes : " + Math.floor(amount/50));
//     amount = amount%50;
// }
// if(amount>= 20){
//     console.log("20 notes : " + Math.floor(amount/20));
//     amount = amount%20;
// }
// if(amount>= 10){
//     console.log("10 notes : " + Math.floor(amount/10));
//     amount = amount%10;
// }
// if(amount>= 5){
//     console.log("5 notes : " + Math.floor(amount/5));
//     amount = amount%5;
// }
// if(amount>= 2){
//     console.log("2 notes : " + Math.floor(amount/2));
//     amount = amount%2;
// }
// if(amount === 1){
//     console.log("1 notes : " + amount)
// }



// Ternary operator

// condition ? true ka code : false ka code
// 12>13 ? console("bada hai") : console.log("nahi bada hai")
// console.log(112>12 ? "hello" : "hey")


// switch case

// let day = 5;

// switch(day){
//     case 1 : console.log("sunday")
//     break

//     case 2 : console.log("monday")
//     break

//     case 3 : console.log("tuesday")
//     break

//     case 4 : console.log("wed")
//     break

//     case 5 : console.log("thr")
//     break

//     case 6 : console.log("friday")
//     break

//     case 7 : console.log("saturday")
//     break

//     default : console.log("invalid input")
// }




// let day = 1;

// switch(day){
//     case 1 : console.log("sunday")


//     case 2 : console.log("monday")
    

//     case 3 : console.log("tuesday")
//     break

//     default : console.log("invalid input")
// }


// let day = 4;

// switch(day){
//     case 1 : 
//     case 2 : 
//     case 3 : console.log("tuesday")
//     break

//     case 4 : 
//     case 5 : 
//     case 6 : console.log("sunday")
//     break

//     default : console.log("invalid input")
// }

