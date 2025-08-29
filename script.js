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
            return Math.round(divide(first, second) * 100) / 100;;
        default:    
            return 'Error: Invalid operator';
    }
}

const firstNumberDisplay = document.getElementById('firstNumber');

document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => {
        if (state === 'initial' || state === 'second') {
            currentNumber += button.textContent;
            firstNumberDisplay.textContent = currentNumber;
        } else if (state === 'end') {
            currentNumber = '';
            currentNumber += button.textContent;
            firstNumberDisplay.textContent = currentNumber;
            state = 'initial';
        }
        
    });
});

let state = 'initial';
document.querySelectorAll('.op').forEach(button => {
    button.addEventListener('click', () => {
        
        if (currentNumber && state === 'initial') {
            storedNumber = currentNumber;
            currentNumber = '';
            operator = button.textContent;
            //second calc
            state = 'second';
        } else if (currentNumber && state === 'second') {
            //shows the result after second operator
            let result = operate(operator, storedNumber, currentNumber);
            firstNumberDisplay.textContent = result;
            //reassign the operator to the new one clicked
            operator = button.textContent;
            //keep the result for next operation
            storedNumber = result.toString();
            currentNumber = '';
        } else if (state === 'end') {
            operator = button.textContent;
            storedNumber = currentNumber;
            state = 'second';
            currentNumber = '';
        }
    })
})


document.querySelector('#equal').addEventListener('click', () => {
    if (storedNumber && currentNumber && operator) {
        if (operator === '/' && currentNumber === '0') {
            firstNumberDisplay.textContent = 'Error: Division by zero';
            state = 'initial';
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
            state = 'end';
        }

        }
    }
);

document.querySelector('#clear').addEventListener('click', () => {
    currentNumber = '';
    storedNumber = '';
    operator = '';
    firstNumberDisplay.textContent = '0';
    state = 'initial';
});


