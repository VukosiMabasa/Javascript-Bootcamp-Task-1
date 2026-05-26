console.log("Data Types and Operators");
console.log("=======================================\n");

console.log("Exercise 1: If-Else Statement Temperature Check");
console.log("---------------------------------------\n");

let temp = 20;

if(temp < 0){

    console.log("It's freezing!");

}else if(temp >= 0 && temp <= 15){

    console.log("It's cold.");

}else if(temp >= 16 && temp <= 25){

    console.log("It's mild.");

}else{

    console.log("It's warm.");

}

console.log("---------------------------------------\n");

console.log("Exercise 1: Switch Statement Temperature Check");
console.log("---------------------------------------\n");

let temp1 = -3;

switch(true){

    case (temp1 < 0):
        console.log("It's freezing!");
        break;

    case (temp1 >= 0 && temp1 <= 15):
        console.log("It's cold.");
        break;

    case (temp1 >= 16 && temp1 <= 25):
        console.log("It's mild.");
        break;

    case (temp1 > 25):
        console.log("It's warm.");
        break;

    default:
        console.log("Invalid temperature.");
}

console.log("---------------------------------------\n");

console.log("Exercise 2: If-Else Statement Divisibility Check");
console.log("---------------------------------------\n");

let number = 20;

if((number % 2 === 0) && (number % 3 === 0)){

    console.log("Divisible by both.");

}else if((number % 2 === 0) && (number % 3 != 0)){

    console.log("Divisible by 2.");

}else if((number % 2 != 0) && (number % 3 === 0)){

    console.log("Divisible by 3.");

}else{

    console.log("Not divisible by 2 or 3.");

}

console.log("---------------------------------------\n");

console.log("Exercise 2: Switch Statement Divisibility Check");
console.log("---------------------------------------\n");

let number1 = 12;

switch(true){

    case ((number1 % 2 === 0) && (number1 % 3 === 0)):
        console.log("Divisible by both.");
        break;

    case ((number1 % 2 === 0) && (number1 % 3 != 0)):
        console.log("Divisible by 2.");
        break;

    case ((number1 % 2 != 0) && (number1 % 3 === 0)):
        console.log("Divisible by 3.");
        break;

    case ((number1 % 2 != 0) && (number1 % 3 != 0)):
        console.log("Not divisible by 2 or 3.");
        break;

    default:
        console.log("Invalid Number.");
}

console.log("---------------------------------------\n");

console.log("Exercise 3: For Loops");
console.log("---------------------------------------\n");

console.log("1. Numbers from 1 to 10:\n");

for(let i = 1; i <= 10; i++){

    console.log(i);

}

console.log("---------------------------------------\n");

console.log("2. Even numbers between 1 and 20:\n");

for(let i = 1; i <= 20; i++){

    if(i % 2 === 0){

        console.log(i);

    }

}

console.log("---------------------------------------\n");

console.log("3. Sum of numbers from 1 to 100:\n");

let sum1 = 0;

for(let i = 1; i <= 100; i++){

    sum1 += i;

}

console.log("Total Sum = " + sum1);

console.log("---------------------------------------\n");

console.log("4. Print array elements:\n");

const numbers = [1, 2, 3, 4, 5];

for(let i = 0; i < numbers.length; i++){

    console.log(numbers[i]);

}

console.log("---------------------------------------\n");

console.log("5. Largest number in the array:\n");

const values = [3, 7, 2, 5, 10, 6];

let largest = values[0];

for(let i = 1; i < values.length; i++){

    if(values[i] > largest){

        largest = values[i];

    }

}

console.log("Largest Number = " + largest);

console.log("---------------------------------------\n");

console.log("Exercise 4: While Loops");
console.log("---------------------------------------\n");

console.log("1. Numbers from 1 to 10:\n");

let count = 1;

while(count <= 10){

    console.log(count);

    count++;
}

console.log("---------------------------------------\n");

console.log("2. Even numbers between 1 and 20:\n");

let even = 1;

while(even <= 20){

    if(even % 2 === 0){

        console.log(even);

    }

    even++;
}

console.log("---------------------------------------\n");

console.log("3. Sum of numbers from 1 to 100:\n");

let num = 1;
let sum2 = 0;

while(num <= 100){

    sum2 += num;

    num++;
}

console.log("Total Sum = " + sum2);

console.log("---------------------------------------\n");

console.log("4. Multiples of 5 less than 50:\n");

let multiple = 1;

while(multiple < 50){

    if(multiple % 5 === 0){

        console.log(multiple);

    }

    multiple++;
}

console.log("---------------------------------------\n");

console.log("Exercise 5: Do While Loops");
console.log("---------------------------------------\n");

console.log("1. Numbers from 1 to 10:\n");

let i = 1;

do{

    console.log(i);

    i++;

}while(i <= 10);

console.log("---------------------------------------\n");

console.log("2. Sum of numbers from 1 to 100:\n");

let number2 = 1;
let sum3 = 0;

do{

    sum3 += number2;

    number2++;

}while(number2 <= 100);

console.log("Total Sum = " + sum3);

console.log("---------------------------------------\n");

console.log("3. Number greater than 10:\n");

let userNumber = 15;

do{

    console.log("Checking number: " + userNumber);

}while(userNumber <= 10);

console.log("Valid Number Entered: " + userNumber);

console.log("---------------------------------------\n");

console.log("4. Guessing Game:\n");

let secretNumber = 7;
let guess = 3;

do{

    console.log("Guess: " + guess);

    if(guess !== secretNumber){

        console.log("Wrong guess. Try again.");

        guess++;

    }

}while(guess !== secretNumber);

console.log("Congratulations! You guessed correctly.");

console.log("---------------------------------------\n");