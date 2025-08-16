

// Basics logic on JS -> variable, operator, operation on operator
// Q. sum of two integer
// Q. Relation between integer and string
//  Type coercion
// Q. sum and message
// Q. Accepts and prints the answer
// Q. Swap two variables via 3 methods

// Operators and their questions
//  Airthmetic  " +, -, *, %, / "
//  Relational operator " >, <, >=, <=< != "
//  Logical operator " &&, ||, ! "
//  Unary operator  " ++, --" 

// Math function 
//  Math.round()
//  Math.ceil()
//  Math.floor()
//  Math.truc() 
//  Math.pow()
//  Math.sqrt()
//  Math.cbrt()
//  Math.abs()
//  Math.max()
//  Math.min()
//  Math.random()
//  toFixed()






// a = 10;                
// console.log(a);
// var a;


// a = 10;
// console.log(a);
// let a;


// Q. sum of two integer

// let a = 10;
// let b = 20;
// console.log(a+b);


// Type coercion

// let a = "10";               if either operand is a string, javascript converted both to string. and apply concatenation.
// let b = 20;
// console.log(a+b);

// let a = true;
// let b = "12";
// console.log(a+b);


// let a = 20;                 Javascript converted non-number into number for other operater
// let b = "10";
// console.log(a-b);

// let a = true;
// let b = "12";
// console.log(a*b);

// let a = true;
// let b = "12";
// console.log(typeof (a*b));


// let a = 10;
// let b = 20;
// console.log("sum of 10 + 20 is " + a+b);           sum of 10 + 20 is 1020 

// let a = 10;
// let b = 20;
// console.log("sum of 10 + 20 is " + (a+b));  




// User se input lene ke liye prompt use krte hai

// let num = prompt("enter a number");             prompt string typeof deta hai
// console.log(typeof num);


// let num = Number(prompt("enter a number"));     if enter a string like abcd to ye Number me convert hona chahta hai lekin ho nhi skta isliye yaha NaN aayga.
// console.log(num)


// Q. Swap two variables via 3 methods

// let a = 10;
// let b = 20;
// let c;

// c = a;
// a = b;
// b = c

// console.log(a)
// console.log(b)

// Method 2   
// let a = 10;
// let b = 20;

// a = a + b;
// b = a - b;
// a = a - b;

// console.log(a)
// console.log(b)

// Method 3
// let a = 10;
// let b = 20;

// [a, b] = [b, a]

// console.log(a)
// console.log(b)


// let a = 7;
// let b = 3;
// console.log(a/b)

// let a = 2235;               // agar kisi bhi Number ko 10 se divide krnge to piche ka ek digit hat jayag Math.floor() krne pe.
// console.log(Math.floor(a/10))


// let a = 7;
// let b = 3;
// console.log(a%b)         // module remaining deta hai

// let a = 2237;
// console.log(a%10)            // agar kisi bhi Number ko 10 se % krnge to last digit mil jayga.


//  Relational operator " >, <, >=, <= , !=="

// console.log(10<5);
// console.log(3>2);
// console.log(10>=10);
// console.log(7<=9);
// console.log(10 !== 10);
// console.log(10 !== 11);

// Difference btw = , == , ===
// var a = 5;    = value ko assign krne ke liye use krte hai
// 13 == "13"   == value compare krne ke liye use krte hai 
// 13 === "13"  === bhi compare krne ke liye use krte hai but ye value ke sath sath type bhi compare krta hai 

//  Logical operator " &&, ||, ! "
// logical operator ka use multiple conditions ko check krne ke liye use krte hai

// console.log(10>13 && 9 > 13);   if all conditions are true then output true.
// console.log(3>2 && 5<4);
// console.log(5<6 && 9>7);
// console.log(5<6 && 9>7 && 18>9);

// console.log(12>14 || 10 < 15 || 25 < 13);  if koi bhi ek condition agar true hai to output true aayga.


// Unary operator " ++, --"

// let i = 11;
// i = i++  +   ++i;                   i = 11 + 13
// console.log(i)

// let a = true;
// a++;
// console.log(a)

// let a = false;
// a++;
// console.log(a)

// let a = 10++             // yaha nhi use kr skte
// console.log(a)

// let a = 10;
// console.log(a++)      // 10
// console.log(++a)      // 12


// Math function 
// console.log(Math.round(10.6))  // 11
// console.log(Math.round(10.5))  // 11
// console.log(Math.round(10.4))  // 10
// console.log(Math.ceil(10.1))      // 11  uper le jayga
// console.log(Math.ceil(10.9))      // 11  
// console.log(Math.floor(12.7))   // 12  niche le jayga
// console.log(Math.trunc(18.9450))        // 18  remove the decimal part      Math.floor aor Math.trunc result are same 
// console.log(Math.pow(3,2))        // 3^2 -> 9
// console.log(Math.sqrt(25))       //  5,  underroot nikalne ke liye 
// console.log(Math.abs(-15))         // negative value ko positive me convert krta hai
// console.log(Math.max(32, 455, 958))   // provide maximum value , aap jitne chahe utne parameter de sakte hai
// console.log(Math.min(32, 455, 958))   // provide manimum value , aap jitne chahe utne parameter de sakte hai
// console.log(Math.random());          // 0 to 1 ke bich me koi bhi random value generate kr deta hai.
// console.log(Math.random()*9);          // 0 to 9      ke bich me koi value
// console.log(Math.random()*90);          // 0 to 90    ke bich me koi value
// console.log((Math.random()*9000))        // 0 to 9000     ke bich me koi value

// Generate otp
// console.log(Math.trunc((Math.random()*9000)+1000));


// let a = 89.8508050;
// console.log(a.toFixed(2))   // point ke baad 2 digit de dega. but typeOf string bna dega