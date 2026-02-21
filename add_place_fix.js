const fs = require('fs');
const file = 'js/app.js';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(`        function addNewItem(type = 'main') {
            const id = 'custom-' + Date.now();
            const center = map.getCenter();
            const newItem = {
                id: id,
                time: "00.00",
                emoji: "📍",
                title: "สถานที่ใหม่",
                desc: "รายละเอียด...",
                lat: center.lat,
                lng: center.lng,
                rating: 0,
                reviews: "0 รีวิว",
                location: "-",
                hours: "-",
                fee: "-",
                custom: true
            };
            allData[id] = newItem;
            _remoteData.customItems = _remoteData.customItems || {};
            _remoteData.customItems[id] = newItem;
            const el = createCard(newItem, type === 'rec');
            if (type === 'main') listEl.appendChild(el);
            else recEl.appendChild(el);
            saveOrder();
            setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
        }`, `        function openAddPlaceModal() {
            document.getElementById('add-place-modal').style.display = 'flex';
            document.getElementById('new-place-time').value = '';
            document.getElementById('new-place-title').value = '';
            document.getElementById('new-place-desc').value = '';
            document.getElementById('new-place-fee').value = '';
            document.getElementById('new-place-type').value = 'main';
        }

        function addNewItem(type = 'main') {
            document.getElementById('add-place-modal').style.display = 'flex';
            document.getElementById('new-place-time').value = '';
            document.getElementById('new-place-title').value = '';
            document.getElementById('new-place-desc').value = '';
            document.getElementById('new-place-fee').value = '';
            document.getElementById('new-place-type').value = type;
        }

        function saveNewPlace() {
            const title = document.getElementById('new-place-title').value.trim();
            if (!title) { showToast('กรุณาระบุชื่อสถานที่'); return; }

            const time = document.getElementById('new-place-time').value.trim() || '—';
            const desc = document.getElementById('new-place-desc').value.trim();
            const fee = document.getElementById('new-place-fee').value.trim() || '—';
            const type = document.getElementById('new-place-type').value;

            const id = 'custom-' + Date.now();
            const center = map.getCenter();
            
            const newItem = {
                id: id,
                title: title,
                time: time,
                desc: desc,
                location: desc,
                fee: fee,
                emoji: '📍',
                lat: center.lat,
                lng: center.lng,
                rating: 0,
                reviews: '0 รีวิว',
                hours: '-',
                custom: true
            };

            allData[id] = newItem;
            _remoteData.customItems = _remoteData.customItems || {};
            _remoteData.customItems[id] = newItem;

            const el = createCard(newItem, type === 'rec');
            if (type === 'main') {
                listEl.appendChild(el);
            } else {
                recEl.appendChild(el);
            }

            document.getElementById('add-place-modal').style.display = 'none';
            saveOrder();
            showToast('เพิ่มสถานที่เรียบร้อย');
            setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
        }`);

fs.writeFileSync(file, content);
console.log('Modified js/app.js successfully');
