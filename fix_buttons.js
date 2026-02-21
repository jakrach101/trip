const fs = require('fs');
const file = 'js/app.js';
let content = fs.readFileSync(file, 'utf8');

// Fix updateMapLink to receive value instead of event
content = content.replace(`        function updateMapLink(id, event) {? '▼' : '▲';
        }`, `        function updateMapLink(id, value) {
            allData[id].mapUrl = value;
            const card = document.querySelector(\`.trip-item[data-id="\${id}"]\`);
            if (card) {
                const a = card.querySelector('.btn-map');
                if (a) a.href = value || '#';
            }
            if (!_isApplyingRemote) saveOrder();
        }`);

fs.writeFileSync(file, content);
console.log('Fixed buttons');
