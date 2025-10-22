//This is a function that takes low and high numbers and runs a for loop to check to see if there is numbers that are less than 5 and greater than 10 and returns a boolean value of true or false.

function hasHighAndLow(numbers) {// This is the start of the function with it been assigned a name called hasHighAndLow 
  let foundNumberLessThanFive = false;// This line is giveing a boolean variable foundNumberLessThanFive and at this point in the function it will return a false. 
  let foundNumberGreaterThanTen = false;// This line is giveing a boolean variable foundNumberGreaterThanTen and when it reads this line it will return a false.
  for(i = 0; i < numbers.length; i++) { // Start a loop to iterate through each naumber in the array in the console.log.
    const number = numbers[i]; // This line is saying Get the current number at index i from the array.
    if (number > 10) {// This line is saying if the number is greater than 10 then go to the next line below and read what to return.
        foundNumberGreaterThanTen = true;// This line is saying that if the number is greater than 10 then it should return a true value.
    }if (number < 5) {// This line is saying if the number is less than 5 then go to the next line below and read what to return.
      foundNumberLessThanFive = true;// This line is saying that if the number is less than 5 then it should return a true value.
    }
    
  }if (foundNumberLessThanFive && foundNumberGreaterThanTen){// This line is saying if foundNumberLessThanFive && foundNumberGreaterThanTen then go to the next line and return the value that it says.
    return true;// This line is saying that if the line above is correct then return a value of true.
  }
  return false;// This line is saying that if nothing above this line is correct in what it is supposed do then return false.
}

// The console.logs below are six test cases to see if the function is running correctly useing a seris of diffrent numbers so that all bases are covered.


console.log(hasHighAndLow([2, 8, 12]));// This test case returns TRUE
console.log(hasHighAndLow([6, 7, 8]));// This test case returns FALSE
console.log(hasHighAndLow([1, 3, 2]));// This test case returns FALSE
console.log(hasHighAndLow([11, 15, 12]));// This test case returns FALSE
console.log(hasHighAndLow([1, 7, 8]));// This test case returns FALSE
console.log(hasHighAndLow([0, 6, 20])); // This test case returns TRUE