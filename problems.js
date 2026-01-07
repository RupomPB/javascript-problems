
// problem 1 => reverse a string....
function reverseString(text){
    let result ='';

    for (let i = text.length - 1; i>= 0; i--){
        result += text[i];
    }

    return result
}

console.log(reverseString('hello'));

// problem 2 => count vowels in a string

function countVowels(word){
    let vowels = 'aeiou'
    let count = 0;

    for(let i =0; i < word.length; i++){
        if(vowels.includes(word[i].toLowerCase())){
            count ++;
        }
    }
    return count;
}

console.log(countVowels('programming'));

// problem 3 => check for  palindrome

function isPalindrome(word){
    let reversed ='';

    for(let i = word.length - 1; i>= 0; i--){
        reversed += word[i];
    }

    if(word === reversed){
        return true;

    }else{
        return false;
    }
}
console.log(isPalindrome('madam'));
console.log(isPalindrome('hello'));

// problem 4 => find the maximum number

function findLargestNumber(numbers){
    let max = numbers[0];
    for(let i = 1; i< numbers.length; i++){
        if(numbers[i]>max){
            max= numbers[i];
        }
    }
    return max;
}
console.log(findLargestNumber([5, 1, 9, 3]));

// problem 5 => remove duplicates from an array

function removeDuplicates(arr){
    let unique = [];
    for(let i=0; i<arr.length; i++){
        if(!unique.includes(arr[i])){
            unique.push(arr[i]);
        }
    }
    return unique
}
console.log(removeDuplicates([1, 2, 2,3,4,4]));

// problem 6 => sum of all numbers in an array

function sumOfArray(arr){
    let total = 0;
    for(let i =0; i< arr.length; i++){
        total += arr[i];
    }
    return total
}
console.log(sumOfArray([1,2,3,4]));

// problem 7 => find even numbers in an array

function getEvenNumbers(arr){
    let evenNumbers = [];
    for(let i =0; i< arr.length; i++){
        if(arr[i] % 2 ===0){
            evenNumbers.push(arr[i]);
        }
    }
    return evenNumbers;
}
console.log(getEvenNumbers([1,2,3,4,5,6]));

// problem 8 => capitalize first letter of each word

function capitalizeWords(sentence){
    let words = sentence.split(' ');
    let finalSentence = [];

    for(let i = 0; i< words.length; i++){
        let capitalWord= words[i][0].toUpperCase()+words[i].slice(1);
        finalSentence.push(capitalWord)
    }
    return finalSentence.join(' ');
}
console.log(capitalizeWords('hello world'));

// problem 9 => find factorial of a number 
function factorial(num){
    let fact = 1;
    for(let i =1; i<=num; i++){
        fact = fact * i;
    }
    return fact;
}
console.log(factorial(5));

// problem 10 => pingpong challenge
function pingPongGame(){
    for(let i =1; i<=20; i++){
        if(i % 3 === 0 && i % 5 === 0){
            console.log('pingPong')
        }
        else if(i % 3 === 0){
            console.log('ping')
        }
        else if(i%5 === 0){
            console.log('pong')
        }
        else{
            console.log(i)
        }
    }
}
pingPongGame()