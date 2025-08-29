function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return 'Error: Division by zero';
    } else {
        return a / b;
    }
}
console.log(divide(2, 3)); // Output: 5

let currentNumber = '';
let storedNumber = '';
let operator = '';

function operate(op, first, second) {
    first = parseFloat(first);
    second = parseFloat(second);
    switch (op) {
        case '+':
            return add(first, second);
        case '-':
            return subtract(first, second);
        case '*':
            return multiply(first, second);
        case '/':
            return divide(first, second);
        default:
            return 'Error: Invalid operator';
    }
}

const firstNumberDisplay = document.getElementById('firstNumber');

document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => {
        currentNumber += button.textContent;
        firstNumberDisplay.textContent = currentNumber;
        
    });
});

document.querySelectorAll('.op').forEach(button => {
    button.addEventListener('click', () => {
        if (currentNumber) {
            storedNumber = currentNumber;
            currentNumber = '';
            operator = button.textContent;
        }
    })
})

document.querySelector('#equal').addEventListener('click', () => {
    if (storedNumber && currentNumber && operator) {
        if (operator === '/' && currentNumber === '0') {
            firstNumberDisplay.textContent = 'Error: Division by zero';
        }
        else {
            const result = operate(
                operator, 
                storedNumber, 
                currentNumber
            )
            firstNumberDisplay.textContent = result;
            currentNumber = result.toString();
            storedNumber = '';
            operator = '';
        }

        }
    }
);

document.querySelector('#clear').addEventListener('click', () => {
    currentNumber = '';
    storedNumber = '';
    operator = '';
    firstNumberDisplay.textContent = '0';
});


