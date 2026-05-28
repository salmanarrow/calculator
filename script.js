class Calculator {
    constructor() {
        this.display = document.getElementById('display');
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.waitingForOperand = false;
        
        this.init();
    }
    
    init() {
        // Number buttons
        document.querySelectorAll('.number').forEach(btn => {
            btn.addEventListener('click', () => {
                this.inputNumber(btn.dataset.number);
            });
        });
        
        // Operator buttons
        document.querySelectorAll('.operator').forEach(btn => {
            btn.addEventListener('click', () => {
                this.inputOperator(btn.dataset.operator);
            });
        });
        
        // Equals button
        document.getElementById('equals').addEventListener('click', () => {
            this.calculate();
        });
        
        // Clear button
        document.getElementById('clear').addEventListener('click', () => {
            this.clear();
        });
        
        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (e.key >= '0' && e.key <= '9') {
                this.inputNumber(e.key);
            } else if (e.key === '.') {
                this.inputNumber('.');
            } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
                let op = e.key;
                if (op === '*') op = '*';
                if (op === '/') op = '/';
                this.inputOperator(op);
            } else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                this.calculate();
            } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
                this.clear();
            }
        });
        
        this.updateDisplay();
    }
    
    inputNumber(num) {
        if (this.waitingForOperand) {
            this.currentValue = num;
            this.waitingForOperand = false;
        } else {
            if (num === '.') {
                if (this.currentValue.includes('.')) return;
                this.currentValue += num;
            } else {
                if (this.currentValue === '0') {
                    this.currentValue = num;
                } else {
                    this.currentValue += num;
                }
            }
        }
        this.updateDisplay();
    }
    
    inputOperator(op) {
        if (this.operator && !this.waitingForOperand) {
            this.calculate();
        }
        this.previousValue = this.currentValue;
        this.operator = op;
        this.waitingForOperand = true;
    }
    
    calculate() {
        if (!this.operator || this.waitingForOperand) return;
        
        const prev = parseFloat(this.previousValue);
        const current = parseFloat(this.currentValue);
        
        if (isNaN(prev) || isNaN(current)) return;
        
        let result;
        switch (this.operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    result = 'Error';
                } else {
                    result = prev / current;
                }
                break;
            default:
                return;
        }
        
        this.currentValue = result.toString();
        this.operator = null;
        this.waitingForOperand = true;
        this.updateDisplay();
    }
    
    clear() {
        this.currentValue = '0';
        this.previousValue = '';
        this.operator = null;
        this.waitingForOperand = false;
        this.updateDisplay();
    }
    
    updateDisplay() {
        this.display.value = this.currentValue;
    }
}

// Initialize calculator when page loads
const calculator = new Calculator();