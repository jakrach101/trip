const fs = require('fs');
const file = 'js/app.js';
let content = fs.readFileSync(file, 'utf8');

// 1. Add global state and settings
content = content.replace('        let _isApplyingRemote = false;', `        let _isApplyingRemote = false;
        let _globalTripMeta = {
            tripName: "Chongqing Trip",
            startDate: null,
            endDate: null,
            dayCount: DAYS.length
        };`);

content = content.replace('function fbPath() {', `        function fbMetaPath() {
            const sid = getSessionId();
            return \`sessions/\${sid}/meta\`;
        }

        function fbPath() {`);

content = content.replace('        function collectState() {', `        function openTripSettings() {
            document.getElementById('trip-settings-modal').style.display = 'flex';
            document.getElementById('trip-name-input').value = _globalTripMeta.tripName || '';
            document.getElementById('trip-start-date').value = _globalTripMeta.startDate || '';
            document.getElementById('trip-end-date').value = _globalTripMeta.endDate || '';
        }

        function saveTripSettings() {
            const name = document.getElementById('trip-name-input').value.trim() || 'My Trip';
            const start = document.getElementById('trip-start-date').value;
            const end = document.getElementById('trip-end-date').value;
            
            _globalTripMeta.tripName = name;
            document.title = name;
            
            if (start && end) {
                const sDate = new Date(start);
                const eDate = new Date(end);
                if (eDate >= sDate) {
                    const diffTime = Math.abs(eDate - sDate);
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
                    _globalTripMeta.startDate = start;
                    _globalTripMeta.endDate = end;
                    _globalTripMeta.dayCount = diffDays;
                } else {
                    showToast('วันสิ้นสุดต้องมากกว่าหรือเท่ากับวันเริ่มต้น');
                    return;
                }
            }
            
            document.getElementById('trip-settings-modal').style.display = 'none';
            saveMetaToFirebase();
            buildTabs();
            renderDay(currentDay >= _globalTripMeta.dayCount ? _globalTripMeta.dayCount - 1 : currentDay);
            showToast('บันทึกการตั้งค่าแล้ว');
        }

        function saveMetaToFirebase() {
            if (!window._fbRef) return;
            clearTimeout(window._metaSaveTimer);
            window._metaSaveTimer = setTimeout(() => {
                window._fbSet(window._fbRef(fbMetaPath()), _globalTripMeta)
                    .catch(e => console.error("Save meta error:", e));
            }, 600);
        }

        function startMetaListener() {
            if (!window._fbRef) return;
            if (window._activeMetaListener) { window._fbOff(window._activeMetaListener); }
            const r = window._fbRef(fbMetaPath());
            window._activeMetaListener = r;
            window._fbOnValue(r, (snapshot) => {
                const data = snapshot.val();
                if (data && !_isApplyingRemote) {
                    _globalTripMeta = { ..._globalTripMeta, ...data };
                    document.title = _globalTripMeta.tripName;
                    buildTabs();
                    if (currentDay >= _globalTripMeta.dayCount) {
                        renderDay(_globalTripMeta.dayCount - 1);
                    } else {
                        document.getElementById('day-title').textContent = getDayTitle(currentDay);
                    }
                }
            });
        }

        function collectState() {`);

// 2. Fix init
content = content.replace(`        function init() {
            buildTabs();
            renderDay(0);
        }`, `        function init() {
            startMetaListener();
            buildTabs();
            renderDay(0);
        }`);

// 3. Fix getDayTitle
content = content.replace(`        function buildTabs() {`, `        function getDayTitle(d) {
            let baseTitle = \`Day \${d + 1}\`;
            
            if (_globalTripMeta.startDate) {
                const sDate = new Date(_globalTripMeta.startDate);
                sDate.setDate(sDate.getDate() + d);
                const dateStr = sDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
                baseTitle += \` (\${dateStr})\`;
            }
            
            if (d < DAYS.length) {
                const originalText = DAYS[d].title.split(': ')[1];
                if (originalText) {
                    return \`\${baseTitle}: \${originalText}\`;
                }
                return DAYS[d].title;
            }
            
            return \`\${baseTitle}: อิสระ\`;
        }

        function buildTabs() {`);

content = content.replace(`        function buildTabs() {
            const tc = document.getElementById('day-tabs-container');
            DAYS.forEach((d, i) => {
                const btn = document.createElement('button');
                btn.className = \`day-tab \${i === 0 ? 'active' : ''}\`;
                btn.innerText = \`Day \${i + 1}\`;
                btn.onclick = () => renderDay(i);
                tc.appendChild(btn);
            });
        }`, `        function buildTabs() {
            const tc = document.getElementById('day-tabs-container');
            tc.innerHTML = '';
            for (let i = 0; i < _globalTripMeta.dayCount; i++) {
                const btn = document.createElement('button');
                btn.className = \`day-tab \${i === currentDay ? 'active' : ''}\`;
                
                let tabText = \`Day \${i + 1}\`;
                if (_globalTripMeta.startDate) {
                    const sDate = new Date(_globalTripMeta.startDate);
                    sDate.setDate(sDate.getDate() + i);
                    tabText = sDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
                }
                
                btn.innerText = tabText;
                btn.onclick = () => renderDay(i);
                tc.appendChild(btn);
            }
        }`);

// 4. Update switchDay to use getDayTitle and handle dynamic days
content = content.replace(`        function switchDay(d) {
            currentDay = d;
            // Update tabs UI
            document.querySelectorAll('.day-tab').forEach((t, i) => t.classList.toggle('active', i === d));
            document.getElementById('day-title').textContent = DAYS[d].title;
            // Remove old markers`, `        function switchDay(d) {
            currentDay = d;
            // Update tabs UI
            document.querySelectorAll('.day-tab').forEach((t, i) => t.classList.toggle('active', i === d));
            document.getElementById('day-title').textContent = getDayTitle(d);
            // Remove old markers`);

content = content.replace(`            if (routeLine) { map.removeLayer(routeLine); routeLine = null; }
            listEl.innerHTML = ''; recEl.innerHTML = '';
            // Register data
            const day = DAYS[d];
            [...day.trip, ...day.rec].forEach(it => allData[it.id] = it);
            // Render all cards in default order`, `            if (routeLine) { map.removeLayer(routeLine); routeLine = null; }
            listEl.innerHTML = ''; recEl.innerHTML = '';
            // Register data
            const day = d < DAYS.length ? DAYS[d] : { trip: [], rec: [] };
            [...day.trip, ...day.rec].forEach(it => allData[it.id] = it);
            // Render all cards in default order`);

// 5. Update collectState and applyState for out-of-bounds days
content = content.replace(`            // Track deleted original items
            const allIds = new Set([...state.order.main, ...state.order.rec]);
            [...DAYS[currentDay].trip, ...DAYS[currentDay].rec].forEach(item => {
                if (!allIds.has(item.id)) {
                    state.deleted[item.id] = true;
                }
            });`, `            // Track deleted original items
            const allIds = new Set([...state.order.main, ...state.order.rec]);
            const dayData = currentDay < DAYS.length ? DAYS[currentDay] : { trip: [], rec: [] };
            [...dayData.trip, ...dayData.rec].forEach(item => {
                if (!allIds.has(item.id)) {
                    state.deleted[item.id] = true;
                }
            });`);

content = content.replace(`            // First pass: create original items that were deleted but now restored
            [...DAYS[currentDay].trip, ...DAYS[currentDay].rec].forEach(item => {
                if (state.order && (state.order.main?.includes(item.id) || state.order.rec?.includes(item.id))) {`, `            // First pass: create original items that were deleted but now restored
            const currentDayData = currentDay < DAYS.length ? DAYS[currentDay] : { trip: [], rec: [] };
            [...currentDayData.trip, ...currentDayData.rec].forEach(item => {
                if (state.order && (state.order.main?.includes(item.id) || state.order.rec?.includes(item.id))) {`);

content = content.replace(`            // Process items from remote state
            const processItems = (type) => {
                state.order[type].forEach((id, i) => {
                    const el = document.querySelector(\`.trip-item[data-id="\${id}"]\`);
                    if (el) {
                        (type === 'main' ? listEl : recEl).appendChild(el);
                        return;
                    }
                    // Handle restored original items or new custom items
                    let item = DAYS[currentDay].trip.find(t => t.id === id) || DAYS[currentDay].rec.find(t => t.id === id);`, `            // Process items from remote state
            const processItems = (type) => {
                if (!state.order || !state.order[type]) return;
                const currentDayData = currentDay < DAYS.length ? DAYS[currentDay] : { trip: [], rec: [] };
                state.order[type].forEach((id, i) => {
                    const el = document.querySelector(\`.trip-item[data-id="\${id}"]\`);
                    if (el) {
                        (type === 'main' ? listEl : recEl).appendChild(el);
                        return;
                    }
                    // Handle restored original items or new custom items
                    let item = currentDayData.trip.find(t => t.id === id) || currentDayData.rec.find(t => t.id === id);`);

content = content.replace(`            // Apply order
            if (state.order && state.order.main) {
                state.order.main.forEach(id => {
                    const el = listEl.querySelector(\`[data-id="\${id}"]\`) || recEl.querySelector(\`[data-id="\${id}"]\`);
                    if (el) listEl.appendChild(el);
                });
            }
            if (state.order && state.order.rec) {
                state.order.rec.forEach(id => {
                    const el = recEl.querySelector(\`[data-id="\${id}"]\`) || listEl.querySelector(\`[data-id="\${id}"]\`);
                    if (el) recEl.appendChild(el);
                });
            }`, `            // Apply order
            processItems('main');
            processItems('rec');`);

// 6. Fix custom items and modals
content = content.replace(`        // ── Navigation ────────────────────────────────────
        function addNewItem(type = 'main') {
            const id = 'custom-' + Date.now();
            const center = map.getCenter();
            const newItem = {
                id,
                title: '📍 สถานที่ใหม่',
                time: '12:00',
                location: 'ระบุตำแหน่ง',
                fee: '—',
                emoji: '📍',
                center: [center.lat, center.lng],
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
        }`, `        // ── Custom Items ──────────────────────────────────
        function openAddPlaceModal() {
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

            const newId = 'custom_' + Math.random().toString(36).substring(2, 9);
            const center = map.getCenter();
            
            const newItem = {
                id: newId,
                title: title,
                time: time,
                location: desc,
                fee: fee,
                emoji: '📍',
                center: [center.lat, center.lng],
                custom: true
            };

            allData[newId] = newItem;
            _remoteData.customItems = _remoteData.customItems || {};
            _remoteData.customItems[newId] = newItem;

            const card = createCard(newItem, type === 'rec');
            if (type === 'main') {
                listEl.appendChild(card);
            } else {
                recEl.appendChild(card);
            }

            document.getElementById('add-place-modal').style.display = 'none';
            saveOrder();
            showToast('เพิ่มสถานที่เรียบร้อย');
            setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
        }`);

content = content.replace(`        function copyItinerary() {
            const items = [...listEl.querySelectorAll('.trip-item:not(.hidden)')];
            if (!items.length) { showToast('ไม่มีรายการ'); return; }
            let txt = \`🗺️ \${DAYS[currentDay].title}\\n\${'─'.repeat(36)}\\n\`;`, `        function copyItinerary() {
            const items = [...listEl.querySelectorAll('.trip-item:not(.hidden)')];
            if (!items.length) { showToast('ไม่มีรายการ'); return; }
            let txt = \`🗺️ \${getDayTitle(currentDay)}\\n\${'─'.repeat(36)}\\n\`;`);

fs.writeFileSync(file, content);
console.log('Modified js/app.js successfully');
