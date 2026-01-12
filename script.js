const calculator = document.getElementById('calculator');
const display = document.getElementById('display');
const liveResult = document.getElementById('liveResult');
const historyList = document.getElementById('historyList');
const trigPanel = document.getElementById('trigPanel');
const overlay = document.getElementById('overlay');


function appendValue(val) {
    display.value += val;
    updateLive();
}

function clearDisplay() {
    display.value = '';
    liveResult.textContent = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
    updateLive();
}


function toggleMode() {
    calculator.classList.toggle('dark-mode');
    document.body.style.background =
        calculator.classList.contains('dark-mode')
            ? 'linear-gradient(135deg,#0d0d12,#1e1e2e)'
            : 'linear-gradient(135deg,#dceaff,#bcd3ff)';
}

function toggleHistory() {
    const h = document.getElementById('historyPanel');
    h.style.display = h.style.display === 'none' ? 'block' : 'none';
}


function openTrig() {
    trigPanel.classList.add('show');
    overlay.style.display = 'block';
}

function closeTrig() {
    trigPanel.classList.remove('show');
    overlay.style.display = 'none';
}


function updateLive() {
    try {
        const result = evaluate(display.value);
        if (typeof result === 'number' && isFinite(result) && !isNaN(result)) {
            liveResult.textContent = result;
        } else {
            liveResult.textContent = '';
        }
    } catch {
        liveResult.textContent = '';
    }
}

function calculate() {
    try {
        const result = evaluate(display.value);
        if (typeof result === 'number' && isFinite(result) && !isNaN(result)) {
            addHistory(display.value, result);
            display.value = result;
            liveResult.textContent = '';
        } else {
            display.value = 'Error';
        }
    } catch {
        display.value = 'Error';
    }
}


function evaluate(expr) {
    if (!expr.trim()) return '';
    
    
    let e = expr
        .replace(/x/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/√([0-9.]+)/g, 'Math.sqrt($1)') 
        .replace(/sin([0-9.]+)/g, 'Math.sin($1*Math.PI/180)')  
        .replace(/cos([0-9.]+)/g, 'Math.cos($1*Math.PI/180)')  
        .replace(/tan([0-9.]+)/g, 'Math.tan($1*Math.PI/180)')  
        .replace(/([0-9.]+)%/g, '($1/100)')  
        .replace(/\^/g, '**');

    try {
       
        const result = Function(`"use strict"; return (${e})`)();
        
        
        if (/sin|cos|tan/.test(expr)) {
            return Math.round(result * 100) / 100;
        }
        
        return result;
    } catch (error) {
        throw new Error('Invalid expression');
    }
}


function addHistory(exp, res) {
    const li = document.createElement('li');
    li.textContent = `${exp} = ${res}`;
    li.onclick = () => {
        display.value = res;
        updateLive();
    };
    historyList.prepend(li);
}

function clearHistory() {
    historyList.innerHTML = '';
}