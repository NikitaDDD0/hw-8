const input = document.getElementById('source-text');
const button = document.getElementById('go');
const result = document.getElementById('result-text');

function convertText() {
    const text = input.value;
    let delay = 0;

    result.textContent = '';

    for (const letter of text) {
        if (letter === '\n') {
            const newLine = document.createElement('br');
            result.appendChild(newLine);
            continue;
        }

        let fileName = '';

        if (letter >= 'A' && letter <= 'Z') {
            fileName = letter + '.png';
        } else if (letter >= 'a' && letter <= 'z') {
            fileName = 'small_' + letter + '.png';
        }

        let item;

        if (fileName !== '') {
            const picture = document.createElement('img');
            picture.src = './images/' + fileName;
            picture.alt = letter;

            const shift = Math.floor(Math.random() * 7) - 3;
            picture.style.top = shift + 'px';
            item = picture;
        } else {
            const symbol = document.createElement('span');
            symbol.textContent = letter;
            item = symbol;
        }

        item.style.animationDelay = delay + 'ms';
        result.appendChild(item);

        if (delay < 2700) {
            delay = delay + 60;
        }
    }
}

button.addEventListener('click', convertText);
