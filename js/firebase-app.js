        import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
        import { getDatabase, ref, set, update, onValue, off } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-database.js";

        const firebaseConfig = {
            apiKey: "AIzaSyD-IHWyFVL4OVc0CmTYX5qSjJru8qie6hs",
            authDomain: "trip-chongqing.firebaseapp.com",
            databaseURL: "https://trip-chongqing-default-rtdb.asia-southeast1.firebasedatabase.app",
            projectId: "trip-chongqing",
            storageBucket: "trip-chongqing.firebasestorage.app",
            messagingSenderId: "410949806567",
            appId: "1:410949806567:web:f0da380aa2955c7c343542"
        };

        const fbApp = initializeApp(firebaseConfig);
        const db = getDatabase(fbApp);

        // Expose to global scope for main script
        window._db = db;
        window._fbRef = (path) => ref(db, path);
        window._fbSet = set;
        window._fbUpdate = update;
        window._fbOnValue = onValue;
        window._fbOff = off;

        // Session ID from URL
        function getOrCreateSession() {
            const params = new URLSearchParams(window.location.search);
            let sid = params.get('session');
            if (!sid) {
                sid = Math.random().toString(36).slice(2, 9) + Math.random().toString(36).slice(2, 9);
                params.set('session', sid);
                window.history.replaceState({}, '', '?' + params.toString());
            }
            return sid;
        }
        window._SESSION_ID = getOrCreateSession();

        // Update session bar
        document.getElementById('session-url').textContent = '🔗 Session: ' + window._SESSION_ID + ' — ' + window.location.href;

        window.copySessionLink = function() {
            navigator.clipboard.writeText(window.location.href).then(() => {
                const btn = document.querySelector('#session-bar button');
                btn.textContent = '✅ คัดลอกแล้ว!';
                setTimeout(() => btn.textContent = '🔗 คัดลอก Link แชร์', 2000);
            });
        };

        // Signal that Firebase is ready
        window._firebaseReady = true;
        document.dispatchEvent(new Event('firebase-ready'));
