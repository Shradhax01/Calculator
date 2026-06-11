document.addEventListener('DOMContentLoaded', () => {
    const buttons = Array.from(document.querySelectorAll('.button'));
    const input = document.querySelector('.input');

    const isOperator = (ch) => ['+','-','*','/','%'].includes(ch);

    const appendToInput = (txt) => {
        if (!input) return;
        if (txt === '.'){
            const lastOpIndex = Math.max(
                input.value.lastIndexOf('+'),
                input.value.lastIndexOf('-'),
                input.value.lastIndexOf('*'),
                input.value.lastIndexOf('/'),
                input.value.lastIndexOf('%')
            );
            const current = input.value.slice(lastOpIndex + 1);
            if (current.includes('.')) return;
        }
        input.value += txt;
    };

    const evaluateExpression = () => {
        if (!input) return;
        let expr = input.value.replace(/x/g, '*');
        while (expr.length && isOperator(expr[expr.length-1])) expr = expr.slice(0, -1);
        try {
            // eslint-disable-next-line no-new-func
            const result = Function('return (' + expr + ')')();
            input.value = (result === undefined || Number.isNaN(result)) ? '' : String(result);
        } catch (e) {
            input.value = 'Error';
            setTimeout(()=> input.value = '', 900);
        }
    };

    buttons.forEach(btn => {
        const txt = btn.textContent.trim();
        if (txt === '=') btn.classList.add('equal');
        else if (['+','-','*','/','%'].includes(txt)) btn.classList.add('operator');
        else btn.classList.add('number');

        btn.addEventListener('click', () => {
            btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');

            if (!input) return;

            if (txt === 'x'){
                input.value = input.value.slice(0, -1);
                return;
            }

            if (txt === 'AC'){
                input.value = '';
                return;
            }

            if (txt === '='){
                evaluateExpression();
                return;
            }

            if (isOperator(txt)){
                if (input.value === ''){
                    if (txt === '-') input.value = '-';
                    return;
                }
                const last = input.value[input.value.length-1];
                if (isOperator(last)){
                    input.value = input.value.slice(0, -1) + txt;
                } else {
                    input.value += txt;
                }
                return;
            }

            appendToInput(txt);
        });

        btn.addEventListener('animationend', () => btn.classList.remove('pop'));
    });
});
