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
        currentNumber = '';
        currentNumber += button.textContent;
        firstNumberDisplay.textContent = currentNumber;
        
    });
});

let counter = 0;
document.querySelectorAll('.op').forEach(button => {
    button.addEventListener('click', () => {
        
        if (currentNumber && counter === 0) {
            storedNumber = currentNumber;
            currentNumber = '';
            operator = button.textContent;
            counter += 1;
        } else if (currentNumber && counter > 0) {
            //shows the result after second operator
            let result = operate(operator, currentNumber, storedNumber);
            firstNumberDisplay.textContent = result;
            //reassign the operator to the new one clicked
            operator = button.textContent;
            //keep the result for next operation
            storedNumber = result.toString();
            currentNumber = '';
        }
    })
})


document.querySelector('#equal').addEventListener('click', () => {
    if (storedNumber && currentNumber && operator) {
        if (operator === '/' && currentNumber === '0') {
            firstNumberDisplay.textContent = 'Error: Division by zero';
            counter = 0;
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
            counter = 0;
        }

        }
    }
);

document.querySelector('#clear').addEventListener('click', () => {
    currentNumber = '';
    storedNumber = '';
    operator = '';
    firstNumberDisplay.textContent = '0';
    counter = 0;
});


