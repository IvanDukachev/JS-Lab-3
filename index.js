const readline = require('readline');

function bubbleSort(arr, order) {
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - 1 - i; j++) {
            if (order === 'asc') {
                if (arr[j] > arr[j + 1]) {
                    const temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            } else if (order === 'desc') {
                if (arr[j] < arr[j + 1]) {
                    const temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
    
    return arr;
}

function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        
        if (arr[mid] === target) {
            return mid;
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}

function validateBrackets(str) {
    const stack = [];
    const bracketPairs = {
        '(': ')',
        '[': ']',
        '{': '}'
    };
    const closingBrackets = new Set([')', ']', '}']);
    
    for (let char of str) {
        if (bracketPairs[char]) {
            stack.push(char);
        } else if (closingBrackets.has(char)) {
            if (stack.length === 0) {
                return false;
            }
            
            const lastOpening = stack.pop();
            if (bracketPairs[lastOpening] !== char) {
                return false;
            }
        }
    }

    return stack.length === 0;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Введите целые числа через запятую: ', (input) => {
    const numbers = input.split(',').map(num => parseInt(num.trim()));
    
    rl.question('Введите порядок сортировки (asc - по возрастанию, desc - по убыванию): ', (order) => {
        if (order !== 'asc' && order !== 'desc') {
            console.log('Ошибка: порядок сортировки должен быть "asc" или "desc"');
            rl.close();
            return;
        }
        
        const sortedArray = bubbleSort([...numbers], order);
        console.log('Отсортированный массив:', sortedArray);
        
        rl.question('Введите число для бинарного поиска: ', (searchInput) => {
            const searchNumber = parseInt(searchInput.trim());
            const index = binarySearch(sortedArray, searchNumber);
            if (index !== -1) {
                console.log(`Элемент ${searchNumber} найден на позиции ${index}`);
            } else {
                console.log(`Элемент ${searchNumber} не найден в массиве`);
            }
            
            rl.question('Введите строку для проверки скобок: ', (bracketInput) => {
                const result = validateBrackets(bracketInput);
                console.log(`Результат проверки скобок: "${bracketInput}" -> ${result}`);
                
                rl.close();
            });
        });
    });
});