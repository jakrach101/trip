function escapeHtml(unsafe) {
    if (!unsafe) return "";
    return String(unsafe)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
// ═══════════════════════════════════════════════════
// DATA — 7 Days (Real Itinerary)
// ═══════════════════════════════════════════════════
const DAYS = [
    // ── DAY 1 ──────────────────────────────────────
    {
        title: "Day 1: มหานคร 3 มิติ 🌉",
        center: [29.558, 106.577],
        trip: [
            { id: "1-1", time: "05.00", emoji: "✈️", title: "สนามบินฉงชิ่งเจียงเป่ย์ (CKG)", desc: "ถึงสนามบิน ผ่านด่านตม. และรับกระเป๋า", lat: 29.7196, lng: 106.6416, rating: 4, reviews: "120 รีวิว", location: "เขตยวี่เป่ย์", hours: "24 ชม.", fee: "ฟรี", highlight: "จุดเริ่มต้น", transport: "🚇 สาย 10 เชื่อมสนามบิน", protip: "พกปากกาเขียนใบตม. ต่อเน็ตโรมมิ่งบนเครื่อง", tags: ["เริ่มต้น"] },
            { id: "1-2", time: "07.00", emoji: "🏨", title: "Walling Hotel (ย่าน Jiefangbei)", desc: "ฝากกระเป๋า ล้างหน้า เตรียมออกเดิน", lat: 29.558, lng: 106.5765, rating: 4.8, reviews: "250 รีวิว", location: "Jiefangbei", hours: "Check-in 14:00", fee: "-", highlight: "ทำเลใจกลาง", transport: "🚶 ลงรถหน้าโรงแรม", protip: "โรงแรมขอถ่ายพาสปอร์ตตัวจริง ระวังทำหาย", tags: ["ที่พัก"] },
            { id: "1-3", time: "09.30", emoji: "🏛️", title: "Chongqing Art Gallery (ตึกตะเกียบ)", desc: "อาคารศิลปะรูปตะเกียบแดงไขว้กัน โดดเด่นมาก", lat: 29.5603, lng: 106.5769, rating: 4.5, reviews: "450 รีวิว", location: "Jiefangbei", hours: "09:00-17:00", fee: "ฟรี", highlight: "ถ่ายรูปตึกแดง", transport: "🚶 เดินจากโรงแรม 200 ม.", protip: "ถ่ายจากนอกสวยกว่าข้างใน", tags: ["สถาปัตย์"] },
            { id: "1-4", time: "12.00", emoji: "🛍️", title: "อนุสาวรีย์ Jiefangbei (ถนนคนเดิน)", desc: "ศูนย์กลางเมือง กินข้าวเที่ยง ช้อปปิ้ง", lat: 29.5574, lng: 106.5768, rating: 4.7, reviews: "2,100 รีวิว", location: "Jiefangbei", hours: "ตลอด 24ชม.", fee: "ฟรี", highlight: "หอนาฬิกา", transport: "🚶 ถนนคนเดิน", protip: "เดินเข้าห้างกดลิฟต์ไป B4 โผล่ถนนริมแม่น้ำได้เลย!", insider: true, tags: ["ช้อปปิ้ง", "Insider"] },
            { id: "1-5", time: "14.00", emoji: "🛕", title: "วัด Luohan (หลัวฮั่น)", desc: "วัดพุทธพันปีซ่อนอยู่ท่ามกลางตึกระฟ้า", lat: 29.5605, lng: 106.579, rating: 4.6, reviews: "600 รีวิว", location: "Xiaoshizi", hours: "08:00-17:00", fee: "20 หยวน", highlight: "ไหว้พระขอพร", transport: "🚶 เดินจาก Jiefangbei 10 นาที", protip: "ด้านในบางจุดห้ามถ่าย สังเกตป้าย", tags: ["สายมู"] },
            { id: "1-6", time: "15.30", emoji: "🚊", title: "รถไฟทะลุตึก (Liziba Station)", desc: "ดูรถไฟสาย 2 วิ่งทะลุเข้าอพาร์ทเมนต์", lat: 29.5512, lng: 106.5358, rating: 4.9, reviews: "5,000 รีวิว", location: "สถานี Liziba", hours: "06:30-23:30", fee: "ฟรี", highlight: "วิดีโอรถไฟพุ่งตึก", transport: "🚇 MRT สาย 2", protip: "รถมาทุก 3-5 นาที คนรออยู่ข้างล่างเยอะมาก", tags: ["🌟 ไฮไลท์"] },
            { id: "1-7", time: "18.00", emoji: "🏮", title: "หงหย้าตง (Hongyadong)", desc: "ตึกไม้ 11 ชั้นริมแม่น้ำ แรงบันดาลใจจาก Spirited Away", lat: 29.5635, lng: 106.5735, rating: 5.0, reviews: "10,000+ รีวิว", location: "ริมแม่น้ำเจียหลิง", hours: "ไฟเปิด 18:00-23:00", fee: "ฟรี", highlight: "ไฟสะพานอลังการ", transport: "🚕 DiDi หรือลิฟต์ห้าง", protip: "ระวังกระเป๋า คนมหาศาล ถ่ายสวยจากสะพาน Qiansimen", tags: ["🌟 ไฮไลท์"] },
            { id: "1-8", time: "20.30", emoji: "📸", title: "ลานเจียงทาน — ใต้สะพาน Qiansimen", desc: "มุมสุดฮิต วิวรวมสะพาน+หงหย้าตงอลังการ", lat: 29.5735, lng: 106.5765, rating: 5.0, reviews: "8,500 รีวิว", location: "ใต้สะพาน Qiansimen", hours: "ไฟเปิด ~20:30-21:30", fee: "ฟรี", highlight: "รูปคู่หงหย้าตง", transport: "🚇 สาย 6 ลง 大剧院站 Exit2", protip: "ค้น 大剧院地下停车场 ใน Amap แล้วเดินตามคนได้เลย", insider: true, tags: ["🌟 Unseen", "ถ่ายรูป"] }
        ],
        rec: [
            { id: "r1-1", time: "17:30/20:30", emoji: "🥘", title: "ร้านหม่าล่าวิวหลักล้าน (隽品江景老火锅)", desc: "หม้อไฟติด Hongyadong ด้านบน วิวสะพานสุดเด็ด", lat: 29.5645, lng: 106.574, rating: 4.9, reviews: "Insider", location: "ติด Hongyadong", hours: "เย็น-ดึก", fee: "ตามสั่ง", highlight: "หม้อไฟ+วิวไฟสะพาน", transport: "🚶 ปักหมุด 隽品江景老火锅", protip: "มา 17:30 คนน้อยนั่งกระจก หรือ 20:30 วิวไฟเด็ดสุด", insider: true, tags: ["อาหาร", "วิวหลักล้าน"] },
            { id: "r1-2", time: "ระหว่างวัน", emoji: "☕", title: "คาเฟ่ลับตึก Liziba (ชั้น 6-8)", desc: "ดูรถไฟในระดับสายตาจากคาเฟ่ ไม่ต้องเบียดคนข้างล่าง", lat: 29.5512, lng: 106.5358, rating: 4.9, reviews: "Secret Spot", location: "ตึก Liziba", hours: "10:00-18:00", fee: "~30 หยวน", highlight: "รถไฟระดับสายตา", transport: "🚇 สถานี Liziba กดลิฟต์ขึ้น", protip: "ถ่ายผ่านกระจกคาเฟ่ได้ภาพ exclusive", insider: true, tags: ["คาเฟ่", "จุดลับ"] }
        ]
    },
    // ── DAY 2 ── 1/3/69 ⛩️🏘️ ──────────────────────
    {
        title: "Day 2: ชีบาตี้ · Raffles · รถไฟทะลุตึก ⛩️",
        center: [29.558, 106.565],
        trip: [
            { id: "2-1", time: "09.00", emoji: "🍳", title: "ข้าวเช้า แถว Jiefangbei", desc: "หาข้าวเช้าแถวโรงแรม ติ่มซำ/ขนมรถเข็น ก่อนออกเดิน", lat: 29.558, lng: 106.5765, rating: 4.2, reviews: "Local Eats", location: "Jiefangbei", hours: "07:00-10:00", fee: "10-30 หยวน", highlight: "อิ่มก่อนเดิน", transport: "🚶 เดินจากโรงแรม", protip: "ร้านติ่มซำเปิดเช้า หรือซื้อขนมทอดจากรถเข็นข้างถนน ถูกและอร่อยมาก", tags: ["อาหาร"] },
            { id: "2-2", time: "10.00", emoji: "🏘️", title: "ย่านเก่าชีบาตี้ (十八梯)", desc: "ย่านเก่าบันได 18 ขั้น อาคารดินปั้นหิน บรรยากาศย้อนยุคมาก", lat: 29.5522, lng: 106.5748, rating: 4.5, reviews: "3,200 รีวิว", location: "Yuzhong", hours: "ตลอดวัน", fee: "ฟรี", highlight: "ซอกเล็กตึกเก่า ถ่ายรูปสวย", transport: "🚶 เดินจาก Jiefangbei ~10 นาที", protip: "เดินจากด้านบนลงมา จะเจอซอกเล็กๆ และตึกเก่าสวยๆ ไม่แพ้ฮ่องกงเก่า", insider: true, tags: ["เมืองเก่า", "ถ่ายรูป"] },
            { id: "2-3", time: "11.30", emoji: "🚡", title: "ตึกเหลือง + ถ่ายรูป Cable Car แยงซี (长江索道)", desc: "กระเช้าโบราณข้ามแม่น้ำแยงซี วิวตึกสีเหลืองสะดุดตา ถ่ายรูปสวยมาก", lat: 29.5529, lng: 106.5942, rating: 4.6, reviews: "3,800 รีวิว", location: "Xinhualu", hours: "06:30-22:00", fee: "10 หยวน", highlight: "กระเช้าข้ามแยงซี + วิวตึกเหลือง", transport: "🚇 MRT สาย 6 ลง小什字站", protip: "ต่อคิวฝั่งไป Longtou Temple วิวดีกว่า ถ่ายรูปตึกเหลืองจากฝั่งตรงข้ามชัดสุด", insider: true, tags: ["🌟 ไฮไลท์", "ถ่ายรูป"] },
            { id: "2-4", time: "13.00", emoji: "🌆", title: "Raffles City CQQ — ร้านน้ำชา + วัด + มุมฮิต", desc: "ตึก pinwheel ลอยฟ้าอลังการ ร้านน้ำชาดีไซน์สวย วัดแถวนี้ ขึ้นสกายวอล์กชมวิว", lat: 29.5649, lng: 106.5879, rating: 4.8, reviews: "5,600 รีวิว", location: "Chaotianmen", hours: "10:00-22:00", fee: "สกายวอล์ก ~60 หยวน", highlight: "วิวสะพานจากดาดฟ้า + ร้านน้ำชา", transport: "🚇 MRT สาย 6 ลง朝天门-洪崖洞站", protip: "ขึ้นสกายวอล์กตอนเย็น วิวดีสุด ร้านน้ำชา Heytea อยู่ชั้น B1", insider: true, tags: ["🌟 ไฮไลท์", "วิว"] },
            { id: "2-5", time: "15.30", emoji: "🚊", title: "รถไฟทะลุตึก (Liziba Station)", desc: "ดูรถไฟสาย 2 วิ่งทะลุเข้าอพาร์ทเมนต์ จุดไฮไลท์ที่คนทั่วโลกมาถ่าย", lat: 29.5512, lng: 106.5358, rating: 4.9, reviews: "5,000 รีวิว", location: "สถานี Liziba", hours: "06:30-23:30", fee: "ฟรี", highlight: "วิดีโอรถไฟพุ่งตึก", transport: "🚇 MRT สาย 2", protip: "รถมาทุก 3-5 นาที รอได้เลย หรือขึ้นคาเฟ่ชั้น 6-8 ดูในระดับสายตา Exclusive", tags: ["🌟 ไฮไลท์"] },
            { id: "2-6", time: "17.00", emoji: "🏘️", title: "ฉือฉีโข่ว (磁器口) ตลาดเมืองเก่า", desc: "หมู่บ้านโบราณริมแม่น้ำ ซื้อขนม เดินตลาด กินอาหารเย็น", lat: 29.5653, lng: 106.4619, rating: 4.6, reviews: "8,000 รีวิว", location: "Shapingba", hours: "ตลอดวัน", fee: "ฟรี", highlight: "ขนมทอด + ตลาดริมน้ำ", transport: "🚇 MRT สาย 1 ลง磁器口站", protip: "ซื้อ 陈麻花 ขนมทอดเด็ด และ 古镇豆花 เต้าหู้ มาก่อน 18.00 คนน้อยกว่า", tags: ["เมืองเก่า", "ช้อปปิ้ง"] },
            { id: "2-7", time: "20.00", emoji: "🏨", title: "กลับโรงแรม พักผ่อน", desc: "กลับ Walling Hotel พักผ่อน เตรียมของสำหรับเดย์ทริปวันพรุ่งนี้", lat: 29.558, lng: 106.5765, rating: 4.5, reviews: "ที่พัก", location: "Jiefangbei", hours: "-", fee: "-", highlight: "พักผ่อนก่อนวันลุย", transport: "🚇 MRT กลับโรงแรม", protip: "เตรียม Day Pack เบาๆ ตั้งนาฬิกา 05:00 พรุ่งนี้เดินทางไกล", tags: ["ที่พัก"] }
        ],
        rec: [
            { id: "r2-1", time: "แวะระหว่างทาง", emoji: "☕", title: "คาเฟ่ลับตึก Liziba (ชั้น 6-8)", desc: "ดูรถไฟระดับสายตาจากกระจกคาเฟ่ ไม่ต้องเบียดคนข้างล่าง", lat: 29.5512, lng: 106.5358, rating: 4.9, reviews: "Secret Spot", location: "ตึก Liziba", hours: "10:00-18:00", fee: "~30 หยวน", highlight: "รถไฟระดับสายตา", transport: "🚇 สถานี Liziba กดลิฟต์ขึ้น", protip: "ถ่ายผ่านกระจกคาเฟ่ได้ภาพ exclusive", insider: true, tags: ["คาเฟ่", "จุดลับ"] },
            { id: "r2-2", time: "เพิ่มเติม", emoji: "🌳", title: "สวนเอ๋อหลิง (鹅岭公园)", desc: "สวนบนเขา มีจุดชมวิว 2 ฝั่งแม่น้ำ ถ้ามีเวลาเดินแวะระหว่างทาง", lat: 29.5601, lng: 106.5328, rating: 4.5, reviews: "3,200 รีวิว", location: "เขต Yuzhong", hours: "06:00-22:00", fee: "ฟรี", highlight: "วิว 2 ฝั่งแม่น้ำ", transport: "🚇 MRT สาย 1 ลง鹅岭站", protip: "เดินขึ้น 10-15 นาที เหนื่อยแต่คุ้มมาก", insider: false, tags: ["วิว", "เพิ่มเติม"] }
        ]
    },
    // ── DAY 3 ── 2/3/69 🏔️🌄 ──────────────────────
    {
        title: "Day 3: วูหลง · หลุมฟ้า · 3 สะพานสวรรค์ 🏔️",
        center: [29.20, 107.82],
        trip: [
            { id: "3-1", time: "05.00", emoji: "🚌", title: "ออกเดินทางแต่เช้ามาก → วูหลง", desc: "ตื่นเช้ามากๆ นั่งรถทัวร์/รถเช่า จากฉงชิ่งไป Wulong ~2.5-3 ชม.", lat: 29.558, lng: 106.5765, rating: 4.5, reviews: "เดินทาง", location: "ฉงชิ่ง", hours: "ออก 05:00-06:00", fee: "รถ 60-100 หยวน", highlight: "ลุยธรรมชาติ", transport: "🚕 DiDi หรือรถทัวร์จาก 龙头寺站", protip: "จองรถล่วงหน้า 1 วัน หรือซื้อแพคเกจทัวร์วันเดย์ผ่าน Trip.com สะดวกที่สุด", tags: ["เดินทาง"] },
            { id: "3-2", time: "09.00", emoji: "🕳️", title: "หลุมฟ้า Tiankeng Difeng (天坑地缝)", desc: "หลุมธรรมชาติยักษ์ หน้าผาสูงชัน เดินลงไปในหลุมสุดอลังการ", lat: 29.1063, lng: 107.9003, rating: 4.9, reviews: "4,500 รีวิว", location: "Wulong", hours: "08:00-17:00", fee: "รวมแพคเกจ ~200-300 หยวน", highlight: "หลุมใหญ่ หน้าผาชัน สุดตื่นตา", transport: "🚕 แท็กซี่/รถทัวร์จาก Wulong Town", protip: "ใส่รองเท้าหุ้มส้น บันไดลงหลุมเยอะ เตรียมน้ำและแจ็คเก็ต อากาศเย็นกว่าข้างนอก", insider: true, tags: ["🌟 ไฮไลท์", "ธรรมชาติ"] },
            { id: "3-3", time: "12.00", emoji: "🥡", title: "อาหารกลางวันแถว Wulong", desc: "ร้านอาหารใกล้อุทยาน หรืออาหารกล่องในทัวร์", lat: 29.1263, lng: 107.7566, rating: 4.2, reviews: "Local", location: "Wulong Town", hours: "11:00-14:00", fee: "30-60 หยวน", highlight: "อิ่มก่อนเดิน", transport: "🚕 รถทัวร์พา", protip: "ถ้าเอาอาหารกล่องกินในอุทยานได้ ประหยัดเวลามากกว่า", tags: ["อาหาร"] },
            { id: "3-4", time: "13.30", emoji: "🌉", title: "สามสะพานสวรรค์ (天生三桥)", desc: "สะพานหินธรรมชาติ 3 แห่งติดกัน ขนาดอลังการ มีฉากในหนัง The Grandmaster", lat: 29.2333, lng: 107.8133, rating: 5.0, reviews: "6,200 รีวิว", location: "Wulong", hours: "08:00-17:00", fee: "รวมในแพคเกจ", highlight: "สะพานหินธรรมชาติสูงตระหง่าน", transport: "🚕 รถทัวร์พาต่อ", protip: "ลงบันไดไปด้านล่างสะพานให้ได้ วิวมองขึ้นสวยกว่ามองลง ระยะทาง ~3 กม.", insider: true, tags: ["🌟 UNESCO", "ธรรมชาติ"] },
            { id: "3-5", time: "17.00", emoji: "🚌", title: "ออกจากอุทยาน → ตูเจียนเยี่ยน (都江堰)", desc: "ออก 15:00 ต่อรถไป Dujiangyan เช็คอิน Echarm Hotel", lat: 29.9965, lng: 103.6052, rating: 4.5, reviews: "เดินทาง", location: "Bifengxia → Dujiangyan", hours: "ถึง ~18:00", fee: "Taxi 50-100 หยวน", highlight: "พักค้างคืน Dujiangyan", transport: "🚕 Taxi/DiDi จาก Bifengxia", protip: "Echarm Hotel ใกล้เมืองเก่า Dujiangyan เดินเล่นได้เลย", tags: ["เดินทาง", "ที่พัก"] },
            { id: "3-6", time: "18.00", emoji: "🌉", title: "สะพานน้ำสีฟ้า (南桥 + Dujiangyan Weir)", desc: "ระบบชลประทาน 2,000 ปี UNESCO + สะพาน Nanqiao ไฟสวยงามมาก", lat: 30.9994, lng: 103.6068, rating: 4.8, reviews: "5,100 รีวิว", location: "Dujiangyan", hours: "ไฟเปิด 18:00-22:00", fee: "90 หยวน (อุทยาน)", highlight: "ระบบน้ำโบราณ + สะพานสีสัน", transport: "🚶 เดินจาก Echarm ~15 นาที", protip: "เข้าตอนค่ำดีที่สุด มีไฟสีสวยมาก น้ำไหลผ่านระบบโบราณตลอด", insider: true, tags: ["🌟 UNESCO", "ถ่ายรูป"] },
            { id: "3-7", time: "20.00", emoji: "🍜", title: "กินข้าวเย็น เมืองเก่า Dujiangyan", desc: "ร้านอาหารย่านเมืองเก่า ราคาถูกมาก บรรยากาศโบราณ", lat: 30.9979, lng: 103.6078, rating: 4.5, reviews: "Local", location: "เมืองเก่า Dujiangyan", hours: "17:00-22:00", fee: "50-100 หยวน", highlight: "อาหารเสฉวนราคาคุ้ม", transport: "🚶 เดินในย่านเก่า", protip: "ลอง 钵钵鸡 (บ๋อบ๋อจี๋) สุกี้เย็นเอาไม้จิ้มสะสม เด็ดมาก!", tags: ["อาหาร", "เมืองเก่า"] }
        ],
        rec: [
            { id: "r3-1", time: "เพิ่มเติม", emoji: "🏞️", title: "Fairy Meadow (仙女山)", desc: "ทุ่งหญ้าบนภูเขาสูง ถ้ามีเวลาเพิ่มหรือพักค้างคืน Wulong", lat: 29.2706, lng: 107.7344, rating: 4.8, reviews: "3,400 รีวิว", location: "Wulong", hours: "ตลอดวัน", fee: "150-200 หยวน", highlight: "ทุ่งหญ้าสีเขียวกว้างไกล", transport: "🚕 รถทัวร์จาก Wulong Town", protip: "ถ้าพักค้างได้ ขอแนะนำมาก บรรยากาศสวรรค์จริงๆ", insider: true, tags: ["เสริมแพลน"] },
            { id: "r3-2", time: "เพิ่มเติม", emoji: "🛥️", title: "ล่องเรือแม่น้ำแยงซี", desc: "ถ้ากลับพอดี แวะล่องเรือ 2 ชม. ชมสะพานจากสายน้ำ", lat: 29.5652, lng: 106.5912, rating: 4.6, reviews: "4,200 รีวิว", location: "Chaotianmen Pier", hours: "รอบ 19:00", fee: "50-120 หยวน", highlight: "วิวตึกจากแม่น้ำ", transport: "🚇 สาย 6 ลง朝天门", protip: "รอบ 19:00 เห็นไฟสะพานสวยกว่ากลางวัน", insider: false, tags: ["ล่องเรือ"] }
        ]
    },
    // ── DAY 4 ── 3/3/69 🚅 ──────────────────────
    {
        title: "Day 4: ฉงชิ่ง → เฉิงตู · Taikoo Li 🚅",
        center: [30.655, 104.08],
        trip: [
            { id: "4-1", time: "09.00", emoji: "🧳", title: "เช็คเอาต์ & เก็บกระเป๋า", desc: "เช็คเอาต์โรงแรม ฝากกระเป๋าก่อนออกไปเที่ยวช่วงเช้า", lat: 29.558, lng: 106.5765, rating: 4.5, reviews: "ที่พัก", location: "Walling Hotel", hours: "09:00", fee: "-", highlight: "เก็บของเตรียมย้ายเมือง", transport: "🚶 เดินในโรงแรม", protip: "ฝากกระเป๋าที่โรงแรม แล้วออกไปแวะห้างก่อน รับกระเป๋ากลับก่อนไปสถานี", tags: ["เดินทาง"] },
            { id: "4-2", time: "10.00", emoji: "🏬", title: "ห้างสีเขียว (เผื่อมีเวลา)", desc: "แวะห้าง MixC หรือ Longhu แถว Jiefangbei เดินชิลๆ ก่อนขึ้นรถไฟ", lat: 29.5527, lng: 106.5776, rating: 4.4, reviews: "Local Mall", location: "Jiefangbei", hours: "10:00-22:00", fee: "ฟรี", highlight: "ช้อปปิ้งเช้า", transport: "🚶 เดินจากโรงแรม", protip: "ถ้ารีบก็ข้ามได้ เวลาสำคัญกว่า ออกไปสถานีก่อน 13:00", tags: ["เผื่อเวลา"] },
            { id: "4-3", time: "13.30", emoji: "🚆", title: "ไปสถานี → รถไฟ 14.00 ฉงชิ่ง–เฉิงตู", desc: "รถไฟ G-Train ความเร็วสูง ใช้เวลา ~1.5-2 ชม.", lat: 29.6087, lng: 106.5571, rating: 4.8, reviews: "เดินทาง", location: "สถานี Chongqing North", hours: "ออก 14:00", fee: "100-180 หยวน", highlight: "ประสบการณ์รถไฟความเร็วสูง", transport: "🚇 MRT สาย 6 ลง北站南广场", protip: "ไปสถานีก่อน 30-45 นาที มีสแกนกระเป๋าและตรวจตั๋ว ซื้อตั๋วล่วงหน้าบน 12306 หรือ Trip.com", insider: true, tags: ["� ประสบการณ์", "เดินทาง"] },
            { id: "4-4", time: "16.00", emoji: "🏨", title: "ถึงเฉิงตู เช็คอินโรงแรม", desc: "ถึงสถานี Chengdu East/South นั่ง DiDi ไปโรงแรมแถว Taikoo Li", lat: 30.6575, lng: 104.0655, rating: 4.8, reviews: "ที่พัก", location: "ย่าน Taikoo Li เฉิงตู", hours: "Check-in 14:00+", fee: "-", highlight: "โรงแรมติด Taikoo Li ฝากกระเป๋าได้", transport: "🚕 DiDi จากสถานี ~20 นาที", protip: "จองโรงแรมแถว Taikoo Li ให้ฝากกระเป๋าได้ เพราะจะกลับมานอนอีกทีวันที่ 6", tags: ["ที่พัก"] },
            { id: "4-5", time: "18.00", emoji: "🛍️", title: "เดิน Taikoo Li (太古里) + IFS", desc: "ย่านช้อปปิ้ง open-air หรูสวย มีแพนด้าเกาะตึก IFS สัญลักษณ์เฉิงตู", lat: 30.6545, lng: 104.0819, rating: 4.8, reviews: "9,500 รีวิว", location: "Jinjiang เฉิงตู", hours: "10:00-23:00", fee: "ฟรี", highlight: "ถ่ายรูปแพนด้าปีนตึก IFS", transport: "🚇 MRT สาย 3 ลง春熙路站", protip: "แพนด้าเกาะตึก IFS อยู่ด้านนอก ถ่ายรูปฟรี ตอนเย็นคนเยอะมาก", insider: true, tags: ["🌟 ไฮไลท์", "ถ่ายรูป"] },
            { id: "4-6", time: "20.00", emoji: "🥘", title: "กินหม่าล่าเฉิงตู + แวะสะพาน", desc: "ลองหม่าล่าเฉิงตู (ต่างจากฉงชิ่ง) แวะสะพาน Anshun ริม Jin River กลางคืน", lat: 30.6481, lng: 104.0628, rating: 4.7, reviews: "Local Fav", location: "ริม Jin River เฉิงตู", hours: "เย็น-ดึก", fee: "80-150 หยวน", highlight: "หม่าล่าเฉิงตู + สะพานไฟ", transport: "🚶 เดิน หรือ DiDi", protip: "ร้านหม่าล่าเฉิงตูจะ 'ชา' น้อยกว่าฉงชิ่ง แต่รสชาติดีในแบบของตัวเอง", tags: ["อาหาร", "กลางคืน"] }
        ],
        rec: [
            { id: "r4-1", time: "เพิ่มเติม", emoji: "🎭", title: "ถนนคนเดิน Jinli (锦里)", desc: "ถนนเก่าริม Wuhou Shrine ขายของพื้นเมืองไฟยามค่ำสวย", lat: 30.6403, lng: 104.0451, rating: 4.5, reviews: "6,800 รีวิว", location: "Wuhou เฉิงตู", hours: "09:00-23:00", fee: "ฟรี", highlight: "ถนนเก่าไฟยามค่ำ", transport: "🚇 MRT สาย 3 ลง高升桥站", protip: "กิน 三大炮 และ 糍粑 ข้าวเหนียวทอดอร่อยมาก", insider: false, tags: ["เก่า", "กลางคืน"] }
        ]
    },
    // ── DAY 5 ── 4/3/69 ปี้เผิงโกว 🏞️🗻 ─────────
    {
        title: "Day 5: ปี้เผิงโกว วันเดย์ทริป 🏞️",
        center: [30.085, 103.03],
        trip: [
            { id: "5-1", time: "05.00", emoji: "⏰", title: "ตื่น + หาอะไรกินเบาๆ", desc: "ตื่น 05:00 หาขนม/นม 7-Eleven รอบโรงแรม เตรียมออกเดินทาง 06:00", lat: 30.6575, lng: 104.0655, rating: 4.0, reviews: "เตรียมตัว", location: "โรงแรมเฉิงตู", hours: "05:00", fee: "-", highlight: "เตรียมพลังวันลุย", transport: "🚶 รอบโรงแรม", protip: "7-Eleven เปิด 24 ชม. ซื้อข้าวกล่อง/แซนด์วิชไวมาก", tags: ["เตรียมตัว"] },
            { id: "5-2", time: "06.00", emoji: "🚌", title: "ออกเดินทาง → ปี้เผิงโกว (碧峰峡)", desc: "รถรับจ้าง/รถทัวร์ไป Bifengxia ใกล้ Ya'an ~3.5-4 ชม. ถึง 10.00", lat: 30.0838, lng: 103.0276, rating: 4.8, reviews: "เดินทาง", location: "เฉิงตู → Bifengxia", hours: "ถึง ~10:00", fee: "รถ 80-150 หยวน", highlight: "เดินทางชมวิวระหว่างทาง", transport: "🚕 จองรถล่วงหน้าผ่าน Trip.com หรือ DiDi Intercity", protip: "ถ้านั่งรถทัวร์ ลง Ya'an แล้วนั่ง Taxi ต่อ ~30 นาที", tags: ["เดินทาง"] },
            { id: "5-3", time: "10.00", emoji: "🏞️", title: "อุทยานปี้เผิงโกว (碧峰峡)", desc: "หุบเขาน้ำตก หินปูนสีฟ้าเขียว ต่อรถบัส+กอล์ฟเข้าอุทยาน", lat: 30.0838, lng: 103.0276, rating: 4.9, reviews: "UNESCO area", location: "Bifengxia, Ya'an", hours: "08:00-18:00", fee: "98 หยวน", highlight: "หุบเขาน้ำตกสีฟ้าเขียว", transport: "🚌 รถบัสภายใน + รถกอล์ฟ", protip: "เดินโซน Upper ก่อน มีน้ำตกสูง จากนั้น Lower วนกลับ ใส่รองเท้ากันลื่น", insider: true, tags: ["🌟 ไฮไลท์", "ธรรมชาติ"] },
            { id: "5-4", time: "15.00", emoji: "🚌", title: "ออกจากอุทยาน → ตูเจียนเยี่ยน (都江堰)", desc: "ออก 15:00 ต่อรถไป Dujiangyan เช็คอิน Echarm Hotel", lat: 30.9965, lng: 103.6052, rating: 4.5, reviews: "เดินทาง", location: "Bifengxia → Dujiangyan", hours: "ถึง ~18:00", fee: "Taxi 50-100 หยวน", highlight: "พักค้างคืน Dujiangyan", transport: "🚕 Taxi/DiDi จาก Bifengxia", protip: "Echarm Hotel ใกล้เมืองเก่า Dujiangyan เดินเล่นได้เลย", tags: ["เดินทาง", "ที่พัก"] },
            { id: "5-5", time: "18.00", emoji: "🌉", title: "สะพานน้ำสีฟ้า (南桥 + Dujiangyan Weir)", desc: "ระบบชลประทาน 2,000 ปี UNESCO + สะพาน Nanqiao ไฟสวยงามมาก", lat: 30.9994, lng: 103.6068, rating: 4.8, reviews: "5,100 รีวิว", location: "Dujiangyan", hours: "ไฟเปิด 18:00-22:00", fee: "90 หยวน (อุทยาน)", highlight: "ระบบน้ำโบราณ + สะพานสีสัน", transport: "🚶 เดินจาก Echarm ~15 นาที", protip: "เข้าตอนค่ำดีที่สุด มีไฟสีสวยมาก น้ำไหลผ่านระบบโบราณตลอด", insider: true, tags: ["🌟 UNESCO", "ถ่ายรูป"] },
            { id: "5-6", time: "20.00", emoji: "🍜", title: "กินข้าวเย็น เมืองเก่า Dujiangyan", desc: "ร้านอาหารย่านเมืองเก่า ราคาถูกมาก บรรยากาศโบราณ", lat: 30.9979, lng: 103.6078, rating: 4.5, reviews: "Local", location: "เมืองเก่า Dujiangyan", hours: "17:00-22:00", fee: "50-100 หยวน", highlight: "อาหารเสฉวนราคาคุ้ม", transport: "🚶 เดินในย่านเก่า", protip: "ลอง 钵钵鸡 (บ๋อบ๋อจี๋) สุกี้เย็นเอาไม้จิ้มสะสม เด็ดมาก!", tags: ["อาหาร", "เมืองเก่า"] }
        ],
        rec: [
            { id: "r5-1", time: "ในอุทยาน", emoji: "🐼", title: "ฐานแพนด้า Bifengxia (碧峰峡熊猫基地)", desc: "ฐานแพนด้าในอุทยาน ถ้าเวลาพอแวะดูก่อนออกจากอุทยาน", lat: 30.0813, lng: 103.0298, rating: 4.9, reviews: "5,800 รีวิว", location: "ใน Bifengxia", hours: "08:00-17:00", fee: "รวมค่าเข้า", highlight: "แพนด้าหลายตัว", transport: "🚌 รถบัสในอุทยาน", protip: "เช้า 09:00-11:00 เวลากินข้าวแพนด้า ตื่นเต้นสุด คนน้อยกว่าด้วย", insider: false, tags: ["แพนด้า"] }
        ]
    },
    // ── DAY 6 ── 5/3/69 🐼🚅 ──────────────────────
    {
        title: "Day 6: Panda Valley · กลับเฉิงตู 🐼",
        center: [30.66, 104.07],
        trip: [
            { id: "6-1", time: "07.00", emoji: "🐼", title: "DiDi → Panda Valley (都江堰熊猫谷)", desc: "นั่ง DiDi ไป Panda Valley ระยะใกล้ ~10-15 นาทีจากโรงแรม", lat: 30.9953, lng: 103.5893, rating: 4.9, reviews: "4,800 รีวิว", location: "Dujiangyan Panda Valley", hours: "08:00-17:30", fee: "55 หยวน", highlight: "แพนด้า outdoor ใกล้ชิดสุด", transport: "🚕 DiDi จาก Echarm Hotel ~15 นาที", protip: "มาก่อน 09:00 แพนด้ายังตื่นและเคลื่อนไหว ช่วงสาย~บ่ายแพนด้านอน", tags: ["🌟 ไฮไลท์", "แพนด้า"] },
            { id: "6-2", time: "09.00", emoji: "🤳", title: "ถ่ายรูป Panda Selfie", desc: "Zone selfie กับแพนด้า จ่ายเพิ่มพิเศษ ถ่ายระยะใกล้ชิดสุดในโลก", lat: 30.9953, lng: 103.5893, rating: 5.0, reviews: "Bucket List", location: "Panda Valley", hours: "เช้า", fee: "~1,500-1,800 หยวน", highlight: "รูปกับแพนด้าจริงๆ", transport: "🐼 อยู่ในอุทยาน", protip: "จองล่วงหน้าหรือถามเจ้าหน้าที่ตอนซื้อตั๋ว มีจำนวนจำกัดมาก", insider: true, tags: ["🌟 Bucket List"] },
            { id: "6-3", time: "11.00", emoji: "🧳", title: "กลับโรงแรม เก็บกระเป๋า เช็คเอาต์", desc: "กลับ Echarm Hotel เช็คเอาต์ เตรียมเดินทางกลับเฉิงตู", lat: 30.9965, lng: 103.6052, rating: 4.5, reviews: "ที่พัก", location: "Echarm Hotel Dujiangyan", hours: "Check-out 12:00", fee: "-", highlight: "เก็บของ", transport: "🚕 DiDi กลับโรงแรม", protip: "ฝากกระเป๋าได้ถ้าเช็คเอาต์แล้วแต่ยังไม่เดินทาง", tags: ["เดินทาง"] },
            { id: "6-4", time: "13.00", emoji: "🚆", title: "รถไฟ/รถบัส กลับเฉิงตู", desc: "รถไฟ Dujiangyan–Chengdu ~30-40 นาที สะดวกและถูกมาก", lat: 30.6575, lng: 104.0655, rating: 4.7, reviews: "เดินทาง", location: "Dujiangyan → เฉิงตู", hours: "~30-40 นาที", fee: "15-30 หยวน", highlight: "เดินทางสะดวก", transport: "🚆 จาก都江堰站 ลง犀浦 ต่อ MRT เข้าเมือง", protip: "สถานีรถไฟ Dujiangyan เดินจาก Dujiangyan Scenic Area ได้เลย", tags: ["เดินทาง"] },
            { id: "6-5", time: "15.00", emoji: "🏛️", title: "ตึกแฝด + น้ำพุไม้ไผ่", desc: "ถ่ายรูปตึกแฝด (339 TV Tower area) และน้ำพุไม้ไผ่ สัญลักษณ์เฉิงตู", lat: 30.6641, lng: 104.0727, rating: 4.6, reviews: "4,100 รีวิว", location: "ใจกลางเฉิงตู", hours: "ตลอดวัน ไฟเปิด ~18:00", fee: "ฟรี", highlight: "ตึกคู่ + น้ำพุไม้ไผ่ฮิต", transport: "🚇 MRT เฉิงตู", protip: "น้ำพุไม้ไผ่แถว Tianfu Square ถ่ายรูปสวยตอนพลบค่ำ", tags: ["ถ่ายรูป", "สัญลักษณ์"] },
            { id: "6-6", time: "18.00", emoji: "🏨", title: "เช็คอิน + กินข้าวคืนสุดท้าย เฉิงตู", desc: "กลับโรงแรมเก่าที่ฝากกระเป๋าไว้ กินหม่าล่ารอบสุดท้ายแถว Taikoo Li", lat: 30.6545, lng: 104.0819, rating: 4.8, reviews: "ที่พัก", location: "ย่าน Taikoo Li", hours: "เช็คอิน", fee: "-", highlight: "คืนสุดท้ายก่อนกลับ", transport: "🚇 MRT สาย 3 ลง春熙路", protip: "กินหม่าล่ารอบสุดท้าย ร้าน 海底捞 Taikoo Li สะดวกและอร่อย", tags: ["ที่พัก", "อาหาร"] }
        ],
        rec: [
            { id: "r6-1", time: "เพิ่มเติม", emoji: "🐼", title: "ฐานวิจัยแพนด้าเฉิงตู (成都大熊猫繁育研究基地)", desc: "ฐานแพนด้าใหญ่ที่สุดในโลก ถ้ามีเวลาแวะได้วันนี้", lat: 30.7382, lng: 104.1469, rating: 4.9, reviews: "12,000 รีวิว", location: "เหนือเฉิงตู", hours: "07:30-18:00", fee: "55 หยวน", highlight: "แพนด้าเยอะที่สุด", transport: "🚕 DiDi ~30 นาที", protip: "ไปก่อน 09:00 แพนด้ากินข้าว ตื่นเต้นสุด คนน้อยกว่าด้วย", insider: false, tags: ["แพนด้า", "Bonus"] }
        ]
    },
    // ── DAY 7 ── 6/3/69 ✈️ ──────────────────────
    {
        title: "Day 7: กลับฉงชิ่ง · ขึ้นเครื่องกลับบ้าน ✈️",
        center: [29.72, 106.64],
        trip: [
            { id: "7-1", time: "เช้า", emoji: "🚆", title: "รถไฟกลับฉงชิ่ง", desc: "G-Train เฉิงตู → ฉงชิ่ง ~1.5-2 ชม. ถึงช่วงสาย", lat: 29.6087, lng: 106.5571, rating: 4.5, reviews: "เดินทาง", location: "เฉิงตู → ฉงชิ่ง", hours: "เช้า", fee: "100-180 หยวน", highlight: "กลับฉงชิ่งก่อนบิน", transport: "🚆 G-Train จาก Chengdu East", protip: "ซื้อตั๋วล่วงหน้าบน 12306 หรือ Trip.com เลือกรถที่ถึงฉงชิ่งก่อน 13:00 สบายใจที่สุด", tags: ["เดินทาง"] },
            { id: "7-2", time: "กลางวัน", emoji: "🛍️", title: "ซื้อของฝาก ฉงชิ่ง", desc: "แวะซื้อของฝากแถว Jiefangbei หรือในสนามบิน: หม่าล่าซอง ชา ขนม", lat: 29.5574, lng: 106.5768, rating: 4.5, reviews: "ช้อปปิ้ง", location: "Jiefangbei / สนามบิน", hours: "10:00-16:00", fee: "ตามสั่ง", highlight: "ของฝากกลับบ้าน", transport: "🚇 MRT หรือ DiDi", protip: "ซื้อ 老干妈 / หม่าล่าซาลาเปา / ชาฉงชิ่ง ใส่กระเป๋าโหลดได้ ร้านในสนามบินก็มีครบ", tags: ["ช้อปปิ้ง", "ของฝาก"] },
            { id: "7-3", time: "15.00", emoji: "🛫", title: "ไปสนามบิน CKG เช็คอิน", desc: "เดินทางไปสนามบิน เช็คอิน โหลดกระเป๋า รอขึ้นเครื่อง 18:00-19:00", lat: 29.7196, lng: 106.6416, rating: 4.0, reviews: "สนามบิน", location: "CKG Airport", hours: "เช็คอินก่อน 3 ชม.", fee: "-", highlight: "เช็คอินให้ทัน", transport: "🚇 MRT สาย 10 ตรงไปสนามบิน ~45 นาที", protip: "ออกจาก Jiefangbei ก่อน 14:00 เพื่อให้ถึงสนามบินสบายใจ", tags: ["เดินทาง"] },
            { id: "7-4", time: "18.00-19.00", emoji: "✈️", title: "ขึ้นเครื่อง กลับไทย 🏠", desc: "ขึ้นเครื่อง บินกลับไทย ถึง ~23:00 จบทริปสุดฟิน!", lat: 29.7196, lng: 106.6416, rating: 5.0, reviews: "End of Trip", location: "CKG → BKK", hours: "18:00-19:00", fee: "-", highlight: "จบทริปแบบ Happy", transport: "✈️ ขึ้นเครื่อง", protip: "ถึงไทย ~23:00 ของที่อยากหิ้วขึ้นเครื่องซื้อที่ Duty Free ได้ ราคาดีกว่าข้างนอก", insider: true, tags: ["🏠 กลับบ้าน"] }
        ],
        rec: []
    }
];




// ═══════════════════════════════════════════════════
// State
// ═══════════════════════════════════════════════════
const grads = [
    'linear-gradient(135deg,#667eea,#764ba2)',
    'linear-gradient(135deg,#f093fb,#f5576c)',
    'linear-gradient(135deg,#4facfe,#00f2fe)',
    'linear-gradient(135deg,#43e97b,#38f9d7)',
    'linear-gradient(135deg,#fa709a,#fee140)',
    'linear-gradient(135deg,#a18cd1,#fbc2eb)',
    'linear-gradient(135deg,#ffecd2,#fcb69f)',
    'linear-gradient(135deg,#6a11cb,#2575fc)',
];

let currentDay = 0;
let markers = {};
let routeLine = null;
let draggedItem = null;
let _globalTripMeta = {
    tripName: "Chongqing Trip",
    startDate: null,
    endDate: null,
    dayCount: DAYS.length
};
const allData = {};
const listEl = document.getElementById('itinerary-list');
const recEl = document.getElementById('recommendation-list');

// Read saved day from URL hash
function getHashParams() {
    const h = window.location.hash.replace('#', '');
    const p = {};
    h.split('&').forEach(s => { const [k, v] = s.split('='); if (k) p[k] = v; });
    return p;
}

// ── Mobile View Switch ────────────────────────────
function switchMobileView(view) {
    if (view === 'map') {
        document.body.classList.add('show-map');
        document.getElementById('nav-map').classList.add('active');
        document.getElementById('nav-list').classList.remove('active');
        setTimeout(() => map.invalidateSize(), 100);
    } else {
        document.body.classList.remove('show-map');
        document.getElementById('nav-list').classList.add('active');
        document.getElementById('nav-map').classList.remove('active');
    }
}

// ── Map ───────────────────────────────────────────
const map = L.map('map', { zoomControl: false }).setView([29.558, 106.577], 13);
L.control.zoom({ position: 'bottomright' }).addTo(map);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { attribution: '&copy; OSM &copy; CARTO' }).addTo(map);

// ── Helpers ───────────────────────────────────────
function stars(r) { return '★'.repeat(Math.floor(r)) + (r % 1 ? '½' : '') + '☆'.repeat(5 - Math.ceil(r)); }
function showToast(msg, ms = 2200) { const t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), ms); }
function flashSave() { const b = document.getElementById('save-badge'); b.classList.add('show'); setTimeout(() => b.classList.remove('show'), 1800); }

// ── Firebase Sync ─────────────────────────────────
let _remoteData = {};
let _saveTimer = null;
let _activeListener = null;
let _isApplyingRemote = false;

// Trash state for current day
let trashState = {};

function fbPath() {
    const sid = window._SESSION_ID || 'default';
    return `sessions/${sid}/day${currentDay}`;
}

function fbPhotosPath() {
    const sid = window._SESSION_ID || 'default';
    return `sessions/${sid}/photos_day${currentDay}`;
}

function fbMetaPath() {
    const sid = window._SESSION_ID || 'default';
    return `sessions/${sid}/meta`;
}

// ── Trip Settings (Dates) ─────────────────────────
function openTripSettings() {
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
    switchDay(currentDay >= _globalTripMeta.dayCount ? _globalTripMeta.dayCount - 1 : currentDay);
    showToast('บันทึกการตั้งค่าแล้ว');
}

function saveMetaToFirebase() {
    try {
        localStorage.setItem('cq_trip_meta', JSON.stringify(_globalTripMeta));
    } catch (e) { console.warn("Local storage meta save failed", e); }

    if (navigator.onLine && window._fbRef) {
        clearTimeout(window._metaSaveTimer);
        window._metaSaveTimer = setTimeout(() => {
            window._fbSet(window._fbRef(fbMetaPath()), _globalTripMeta)
                .catch(e => {
                    console.error("Save meta error:", e);
                    document.getElementById('offline-badge').style.display = 'block';
                });
        }, 600);
    } else {
        document.getElementById('offline-badge').style.display = 'block';
    }
}

function startMetaListener() {
    try {
        const localMeta = localStorage.getItem('cq_trip_meta');
        if (localMeta) {
            _globalTripMeta = { ..._globalTripMeta, ...JSON.parse(localMeta) };
            document.title = _globalTripMeta.tripName;
            // The tabs are built in init() after this
        }
    } catch (e) { console.warn("Local storage meta read failed", e); }

    if (!navigator.onLine) {
        document.getElementById('offline-badge').style.display = 'block';
        return;
    }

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
                switchDay(_globalTripMeta.dayCount - 1);
            } else {
                document.getElementById('day-title').textContent = getDayTitle(currentDay);
            }
            try {
                localStorage.setItem('cq_trip_meta', JSON.stringify(_globalTripMeta));
            } catch (e) { }
        }
    });
}

function collectState() {
    const state = { order: {}, edits: {}, links: {}, visited: {}, expenses: {}, customItems: {}, deleted: {}, trash: {}, photos: {} };
    state.order.main = [...listEl.querySelectorAll('.trip-item')].map(e => e.dataset.id);
    state.order.rec = [...recEl.querySelectorAll('.trip-item')].map(e => e.dataset.id);

    // Track deleted original items
    const allIds = new Set([...state.order.main, ...state.order.rec]);
    const dayData = currentDay < DAYS.length ? DAYS[currentDay] : { trip: [], rec: [] };
    [...dayData.trip, ...dayData.rec].forEach(item => {
        if (!allIds.has(item.id)) {
            state.deleted[item.id] = true;
        }
    });

    // Save trash state
    state.trash = trashState;

    document.querySelectorAll('.trip-item').forEach(card => {
        const id = card.dataset.id;
        const editable = {};
        card.querySelectorAll('[contenteditable="true"]').forEach((el, i) => {
            editable[i] = el.innerText;
        });
        state.edits[id] = editable;

        const linkInput = card.querySelector('.map-link-input');
        if (linkInput) {
            state.links[id] = linkInput.value;
        }

        if (card.classList.contains('visited')) {
            state.visited[id] = true;
        }

        if (allData[id] && allData[id].expense) {
            state.expenses[id] = allData[id].expense;
        }

        if (card.classList.contains('custom-item')) {
            state.customItems[id] = allData[id];
        }

        if (allData[id] && allData[id].photos && allData[id].photos.length > 0) {
            state.photos[id] = allData[id].photos;
        }
    });
    return state;
}

function applyState(state) {
    if (!state || !state.order) return;
    _isApplyingRemote = true;

    // Delete items that are marked as deleted
    if (state.deleted) {
        Object.keys(state.deleted).forEach(id => {
            const card = listEl.querySelector(`[data-id="${id}"]`) || recEl.querySelector(`[data-id="${id}"]`);
            if (card) card.remove();
        });
    }

    // Create custom items if they don't exist
    if (state.customItems) {
        Object.keys(state.customItems).forEach(id => {
            if (!allData[id]) {
                allData[id] = state.customItems[id];
                // Check if it should be in rec
                const isRec = state.order.rec && state.order.rec.includes(id);
                const card = createCard(allData[id], isRec, Object.keys(allData).length);
                card.classList.add('custom-item');
                if (isRec) recEl.appendChild(card);
                else listEl.appendChild(card);
            }
        });
    }

    // Apply edits and links and visited state
    if (state.edits) {
        document.querySelectorAll('.trip-item').forEach(card => {
            const id = card.dataset.id;
            if (state.edits[id]) {
                card.querySelectorAll('[contenteditable="true"]').forEach((el, i) => {
                    if (state.edits[id][i] !== undefined && el.innerText !== state.edits[id][i]) {
                        el.innerText = state.edits[id][i];
                    }
                    // Also update the allData object with edited time/title for trash display
                    if (i === 0 && state.edits[id][i]) allData[id].time = state.edits[id][i];
                    if (i === 1 && state.edits[id][i]) allData[id].title = state.edits[id][i];
                });
            }
            if (state.links && state.links[id] !== undefined) {
                const linkInput = card.querySelector('.map-link-input');
                if (linkInput && linkInput.value !== state.links[id]) {
                    linkInput.value = state.links[id];
                    updateMapLink(id, state.links[id]);
                }
            }

            const isVisited = state.visited && state.visited[id];
            allData[id].visited = isVisited;
            card.classList.toggle('visited', isVisited);
            const btnVisit = card.querySelector('.btn-visit');
            if (btnVisit) {
                btnVisit.innerHTML = isVisited ? '✅ ไปแล้ว' : '◻️ ยังไม่ไป';
            }

            if (state.expenses && state.expenses[id]) {
                allData[id].expense = state.expenses[id];
                const expBadge = card.querySelector('.expense-badge');
                if (expBadge) {
                    expBadge.textContent = `💰 ¥${state.expenses[id].amount}`;
                    expBadge.classList.add('has-value');
                }
            } else if (allData[id]) {
                delete allData[id].expense;
                const expBadge = card.querySelector('.expense-badge');
                if (expBadge) {
                    expBadge.textContent = `💰 ลงบัญชี`;
                    expBadge.classList.remove('has-value');
                }
            }

            if (state.photos && state.photos[id]) {
                allData[id].photos = state.photos[id];
                updatePhotoThumbnails(id);
            }
        });
    }
    // Process items from remote state
    const processItems = (type) => {
        if (!state.order || !state.order[type]) return;
        const currentDayData = currentDay < DAYS.length ? DAYS[currentDay] : { trip: [], rec: [] };
        state.order[type].forEach((id, i) => {
            const el = document.querySelector(`.trip-item[data-id="${id}"]`);
            if (el) {
                (type === 'main' ? listEl : recEl).appendChild(el);
                return;
            }
            // Handle restored original items or new custom items
            let item = currentDayData.trip.find(t => t.id === id) || currentDayData.rec.find(t => t.id === id);
            if (!item && state.customItems && state.customItems[id]) {
                item = state.customItems[id];
            }
            if (item && !state.deleted?.[id]) {
                allData[item.id] = item;
                const card = createCard(item, type === 'rec', i);
                if (item.custom) card.classList.add('custom-item');
                (type === 'main' ? listEl : recEl).appendChild(card);
            }
        });
    };

    // Apply order
    processItems('main');
    processItems('rec');

    // Restore trash state
    trashState = state.trash || {};
    updateTrashUI();

    updateMapState();
    _isApplyingRemote = false;
}

function saveOrder() {
    if (_isApplyingRemote) return;
    flashSave();
    clearTimeout(_saveTimer);
    _saveTimer = setTimeout(() => {
        const state = collectState();

        // Always save to localStorage first as fallback
        try {
            localStorage.setItem(`cq_trip_day_${currentDay}`, JSON.stringify(state));
        } catch (e) { console.warn("Local storage save failed", e); }

        // Try Firebase if online
        if (navigator.onLine && window._fbRef && window._fbUpdate) {
            const fbState = { ...state };
            delete fbState.photos; // Omit huge base64 payload to make sync instant

            window._fbUpdate(window._fbRef(fbPath()), fbState)
                .then(() => { document.getElementById('save-badge').textContent = '✅ Sync แล้ว'; })
                .catch(() => {
                    document.getElementById('save-badge').textContent = '❌ บันทึกไม่ได้ (รอ Sync)';
                    document.getElementById('offline-badge').style.display = 'block';
                });
        } else {
            document.getElementById('save-badge').textContent = '💾 เซฟลงเครื่องแล้ว';
            document.getElementById('offline-badge').style.display = 'block';
        }
    }, 600);
}

function startListener() {
    // Try to load from localStorage immediately for fast boot / offline support
    try {
        const localData = localStorage.getItem(`cq_trip_day_${currentDay}`);
        if (localData) {
            applyState(JSON.parse(localData));
        }
    } catch (e) { console.warn("Local storage read failed", e); }

    if (!navigator.onLine) {
        document.getElementById('offline-badge').style.display = 'block';
        return; // Work purely offline for now
    } else {
        document.getElementById('offline-badge').style.display = 'none';
    }

    if (!window._fbRef) return;

    // Listen to main data
    if (_activeListener) { window._fbOff(_activeListener); }
    const r = window._fbRef(fbPath());
    _activeListener = r;
    window._fbOnValue(r, (snapshot) => {
        const data = snapshot.val();
        if (data) applyState(data);
    });

    // Listen to Photos separately to prevent massive base64 payloads on structural changes
    if (window._activePhotoListener) { window._fbOff(window._activePhotoListener); }
    const rPhotos = window._fbRef(fbPhotosPath());
    window._activePhotoListener = rPhotos;
    window._fbOnValue(rPhotos, (snapshot) => {
        const photosData = snapshot.val();
        if (photosData) {
            Object.keys(photosData).forEach(id => {
                if (allData[id] && JSON.stringify(allData[id].photos) !== JSON.stringify(photosData[id])) {
                    allData[id].photos = photosData[id];
                    updatePhotoThumbnails(id);
                }
            });
        }
    });
}

// ── Map State ─────────────────────────────────────
function updateMapState() {
    const ai = [...listEl.querySelectorAll('.trip-item')];
    const ri = [...recEl.querySelectorAll('.trip-item')];
    const ll = [];
    ai.forEach((item, idx) => {
        const d = allData[item.dataset.id];
        item.classList.remove('rec-item');
        const isVisited = item.classList.contains('visited');
        const markerClass = isVisited ? 'cute-marker visited-marker' : 'cute-marker';
        markers[item.dataset.id].setIcon(L.divIcon({ className: 'custom-icon', html: `<div class="${markerClass}"><div class="route-number">${isVisited ? '✓' : idx + 1}</div>${d.emoji}</div>`, iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -14] }));
        markers[item.dataset.id].setZIndexOffset(1000);
        ll.push([d.lat, d.lng]);
    });
    ri.forEach(item => {
        const d = allData[item.dataset.id];
        item.classList.add('rec-item');
        const isVisited = item.classList.contains('visited');
        const markerClass = isVisited ? 'cute-marker rec-marker visited-marker' : 'cute-marker rec-marker';
        markers[item.dataset.id].setIcon(L.divIcon({ className: 'custom-icon', html: `<div class="${markerClass}"><div class="route-number">${isVisited ? '✓' : '⭐'}</div>${d.emoji}</div>`, iconSize: [34, 34], iconAnchor: [17, 17], popupAnchor: [0, -14] }));
        markers[item.dataset.id].setZIndexOffset(0);
    });
    if (routeLine) map.removeLayer(routeLine);
    if (ll.length > 1) routeLine = L.polyline(ll, { color: '#10b981', weight: 4, opacity: .8, dashArray: '8,8' }).addTo(map);
}

// ── Card ──────────────────────────────────────────
function createCard(item, isRec, gi) {
    const div = document.createElement('div');
    div.className = `trip-item ${isRec ? 'rec-item' : ''} ${item.visited ? 'visited' : ''}`;
    div.setAttribute('draggable', true);
    div.dataset.id = item.id;
    const pClass = item.insider ? 'ib insider' : 'ib alert';
    div.innerHTML = `
    <div class="drag-handle" title="ลากสลับ">☰</div>
    <div class="time-badge" contenteditable="true">${escapeHtml(item.time || '00.00')}</div>
    <div class="title" contenteditable="true">${escapeHtml(item.title || 'สถานที่ใหม่')}</div>
    <div class="rating">${stars(item.rating || 0)}<span style="color:#10b981;font-weight:700;"> ${item.rating || 0}</span><span class="reviews">(${item.reviews || '0 รีวิว'})</span></div>
    <div class="img-ph" style="background:${grads[gi % grads.length]}"><span class="ie">${item.emoji || '📍'}</span><span class="il">${escapeHtml((item.title || 'สถานที่ใหม่').length > 28 ? (item.title || 'สถานที่ใหม่').slice(0, 28) + '…' : (item.title || 'สถานที่ใหม่'))}</span></div>
    <div class="desc" contenteditable="true">${escapeHtml(item.desc || 'รายละเอียด')}</div>
    <div class="dg">
        <div class="di"><span class="dl">📍 ย่าน</span><span class="dv" contenteditable="true">${escapeHtml(item.location || '-')}</span></div>
        <div class="di"><span class="dl">⏰ เวลาทำการ</span><span class="dv" contenteditable="true">${escapeHtml(item.hours || '-')}</span></div>
        <div class="di"><span class="dl">💰 ค่าเข้า/ใช้จ่าย</span><span class="dv" contenteditable="true">${escapeHtml(item.fee || '-')}</span></div>
        <div class="di"><span class="dl">✨ ไฮไลท์</span><span class="dv" contenteditable="true">${escapeHtml(item.highlight || '-')}</span></div>
    </div>
    <div class="${pClass}">💡 <b>Pro Tip:</b> <span contenteditable="true">${escapeHtml(item.protip || '-')}</span></div>
    <div class="ib">🚌 <b>การเดินทาง:</b> <span contenteditable="true">${escapeHtml(item.transport || '-')}</span></div>
    <div class="tags">${(item.tags || []).map(t => `<span class="tag ${t === 'Insider' ? 'pro' : ''}">${t}</span>`).join('')}</div>
    <div class="photos-container">
        ${(item.photos || []).map((p, pIdx) => `<img src="${p}" class="photo-thumb" onclick="openPhotoModal('${item.id}', ${pIdx})">`).join('')}
        <div class="btn-add-photo" onclick="document.getElementById('file-${item.id}').click()">+</div>
        <input type="file" id="file-${item.id}" accept="image/*" style="display:none;" onchange="handlePhotoUpload('${item.id}', this)">
    </div>
    <div class="map-link-wrap">
        <a href="${item.mapUrl || '#'}" target="_blank" class="btn-map" onclick="event.stopPropagation(); if(this.getAttribute('href')==='#') { event.preventDefault(); showToast('กรุณาใส่ลิงก์แผนที่ก่อน'); }">📍 เปิดแผนที่</a>
        <input type="text" class="map-link-input" placeholder="วางลิงก์แผนที่ (Amap/Google)..." value="${item.mapUrl || ''}" onclick="event.stopPropagation()" oninput="updateMapLink('${item.id}', this.value)">
    </div>
    <div class="card-actions">
        <button class="expense-badge" onclick="openExpenseModal('${item.id}', event)" title="ลงบัญชีค่าใช้จ่าย">💰 ${item.expense ? '¥' + item.expense.amount : 'ลงบัญชี'}</button>
        <button class="btn-visit" onclick="toggleVisit('${item.id}', event)" title="ทำเครื่องหมายว่าไปมาแล้ว">${item.visited ? '✅ ไปแล้ว' : '◻️ ยังไม่ไป'}</button>
        <button class="del-btn" onclick="deleteItem('${item.id}', event)" title="ลบสถานที่">🗑️ ลบ</button>
    </div>
  `;
    // Marker
    const mk = L.marker([item.lat, item.lng]).addTo(map);
    mk.bindPopup(`<b style="font-family:Prompt">${escapeHtml(item.title)}</b>`);
    mk.on('click', () => {
        // Determine if we are on mobile map view
        if (document.body.classList.contains('show-map')) {
            switchMobileView('list');
            setTimeout(() => scrollToCard(item.id), 300);
        } else {
            scrollToCard(item.id);
        }
    });
    markers[item.id] = mk;
    // Save edits on blur and check for time shifts
    div.querySelectorAll('[contenteditable="true"]').forEach((el, index) => {
        let originalTime = '';

        if (index === 0) { // Time badge
            el.addEventListener('focus', () => {
                originalTime = el.innerText.trim();
            });
        }

        el.addEventListener('blur', () => {
            if (!_isApplyingRemote) {
                saveOrder();

                // Check if time was edited to trigger Auto-Shift
                if (index === 0 && el.innerText.trim() !== originalTime) {
                    checkTimeShift(item.id, originalTime, el.innerText.trim());
                }
            }
        });
    });
    // Click
    div.addEventListener('click', e => {
        if (e.target.isContentEditable || e.target.classList.contains('drag-handle')) return;
        scrollToCard(item.id, false); // false means don't scroll, just activate map
    });
    // Desktop DnD
    div.addEventListener('dragstart', e => {
        if (e.target.isContentEditable) { e.preventDefault(); return; }
        setTimeout(() => div.classList.add('dragging'), 0);
        draggedItem = div;
    });
    div.addEventListener('dragend', () => { div.classList.remove('dragging'); draggedItem = null; updateMapState(); saveOrder(); });
    // Touch DnD
    let tc = null;
    div.querySelector('.drag-handle').addEventListener('touchstart', e => {
        e.preventDefault();
        draggedItem = div;
        tc = div.cloneNode(true);
        const r = div.getBoundingClientRect();
        tc.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${div.offsetWidth}px;opacity:.7;pointer-events:none;z-index:9999;transform:rotate(1.5deg) scale(1.02);box-shadow:0 12px 30px rgba(0,0,0,.2);transition:none;border-radius:11px;`;
        document.body.appendChild(tc); div.classList.add('dragging');
    }, { passive: false });
    div.querySelector('.drag-handle').addEventListener('touchmove', e => {
        e.preventDefault();
        if (!tc) return;
        const t = e.touches[0];
        tc.style.top = (t.clientY - 40) + 'px'; tc.style.left = (t.clientX - tc.offsetWidth / 2) + 'px';
        tc.style.display = 'none';
        const el = document.elementFromPoint(t.clientX, t.clientY);
        tc.style.display = '';
        const tgt = el ? el.closest('.trip-item') : null;
        const tz = el ? el.closest('.drop-zone') : null;
        if (tgt && tgt !== div) { const bx = tgt.getBoundingClientRect(); tgt.parentNode.insertBefore(div, t.clientY > bx.top + bx.height / 2 ? tgt.nextSibling : tgt); }
        else if (tz && !tz.children.length) tz.appendChild(div);
    }, { passive: false });
    div.querySelector('.drag-handle').addEventListener('touchend', () => {
        if (tc) { tc.remove(); tc = null; } div.classList.remove('dragging'); draggedItem = null; updateMapState(); saveOrder();
    });
    return div;
}

// ── Switch Day ────────────────────────────────────
function switchDay(d) {
    currentDay = d;
    // Update tabs UI
    document.querySelectorAll('.day-tab').forEach((t, i) => t.classList.toggle('active', i === d));
    document.getElementById('day-title').textContent = getDayTitle(d);
    // Remove old markers
    Object.values(markers).forEach(m => map.removeLayer(m));
    markers = {}; allData_day = {};
    trashState = {}; // Reset trash for new day
    updateTrashUI();
    updateWeatherWidget(d);
    if (routeLine) { map.removeLayer(routeLine); routeLine = null; }
    listEl.innerHTML = ''; recEl.innerHTML = '';

    // Register data
    const day = d < DAYS.length ? DAYS[d] : { trip: [], rec: [] };
    [...day.trip, ...day.rec].forEach(it => allData[it.id] = it);

    // Render all cards in default order
    let gi = 0;
    day.trip.forEach(it => listEl.appendChild(createCard(it, false, gi++)));
    day.rec.forEach(it => recEl.appendChild(createCard(it, true, gi++)));
    updateMapState();

    // Start Firebase real-time listener for this day
    if (window._firebaseReady) {
        startListener();
    } else {
        document.addEventListener('firebase-ready', () => startListener(), { once: true });
    }
    setTimeout(() => { map.invalidateSize(); showOverview(); }, 200);
    // Reset search
    clearSearch();
}

let allData_day = {};

// ── Drop zones ────────────────────────────────────
function setupDrop(c) {
    c.addEventListener('dragover', e => { e.preventDefault(); const a = getAfter(c, e.clientY); if (draggedItem) a ? c.insertBefore(draggedItem, a) : c.appendChild(draggedItem); });
}
function getAfter(c, y) {
    return [...c.querySelectorAll('.trip-item:not(.dragging)')].reduce((cl, ch) => {
        const bx = ch.getBoundingClientRect(); const of = y - bx.top - bx.height / 2;
        return (of < 0 && of > cl.offset) ? { offset: of, element: ch } : cl;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}
setupDrop(listEl); setupDrop(recEl);

// ── Add / Remove / Visit / Trash Items ────────────────────────────
function toggleVisit(id, event) {
    event.stopPropagation();
    const card = document.querySelector(`.trip-item[data-id="${id}"]`);
    if (card) {
        const isVisited = !card.classList.contains('visited');
        card.classList.toggle('visited', isVisited);
        allData[id].visited = isVisited;

        const btn = card.querySelector('.btn-visit');
        if (btn) {
            btn.textContent = isVisited ? '✅ ไปแล้ว' : '◻️ ยังไม่ไป';
        }

        updateMapState();
        if (!_isApplyingRemote) saveOrder();
    }
}

function deleteItem(id, event) {
    event.stopPropagation();
    if (confirm('ยืนยันการลบสถานที่นี้? (สามารถกู้คืนได้จากถังขยะ)')) {
        const card = document.querySelector(`.trip-item[data-id="${id}"]`);
        if (card) {
            // Save to trash before removing
            const itemData = allData[id];
            // Capture current text from DOM if it was edited but not synced to allData yet
            const timeEl = card.querySelector('.time-badge');
            const titleEl = card.querySelector('.title');

            trashState[id] = {
                id: itemData.id,
                time: timeEl ? timeEl.innerText : itemData.time,
                title: titleEl ? titleEl.innerText : itemData.title,
                emoji: itemData.emoji || '📍',
                photos: itemData.photos || [],
                deletedAt: Date.now()
            };

            card.remove();
        }
        if (markers[id]) {
            map.removeLayer(markers[id]);
            delete markers[id];
        }
        updateTrashUI();
        updateMapState();
        saveOrder();
    }
}

function updateTrashUI() {
    const trashCount = Object.keys(trashState).length;
    const badge = document.getElementById('trash-count');

    if (trashCount > 0) {
        badge.style.display = 'inline-block';
        badge.textContent = trashCount;
    } else {
        badge.style.display = 'none';
    }

    // Update modal list if open
    const trashList = document.getElementById('trash-list');
    if (trashList && document.getElementById('trash-modal').style.display === 'flex') {
        renderTrashList();
    }
}

function openTrashModal() {
    renderTrashList();
    document.getElementById('trash-modal').style.display = 'flex';
}

function renderTrashList() {
    const trashList = document.getElementById('trash-list');
    trashList.innerHTML = '';

    const items = Object.values(trashState).sort((a, b) => b.deletedAt - a.deletedAt);

    if (items.length === 0) {
        trashList.innerHTML = '<div class="no-results">ไม่มีสถานที่ในถังขยะ</div>';
        return;
    }

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'trash-item';
        div.innerHTML = `
                    <div class="trash-item-info">
                        <span class="trash-item-title">${item.emoji} ${escapeHtml(item.title)}</span>
                        <span class="trash-item-time">เวลา: ${escapeHtml(item.time)}</span>
                    </div>
                    <button class="btn-restore" onclick="restoreItem('${item.id}')">↩️ กู้คืน</button>
                `;
        trashList.appendChild(div);
    });
}

function restoreItem(id) {
    if (!trashState[id] || !allData[id]) return;

    // Remove from trash
    delete trashState[id];

    // Create card and add to wishlist (recommendations)
    const isRec = true;
    const card = createCard(allData[id], isRec, Object.keys(allData).length);

    // If it was a custom item, make sure it has the class
    if (allData[id].isCustom) {
        card.classList.add('custom-item');
    }

    recEl.appendChild(card);

    // Update UI
    updateTrashUI();
    updateMapState();
    saveOrder();

    // Close modal and open wishlist if empty
    if (Object.keys(trashState).length === 0) {
        document.getElementById('trash-modal').style.display = 'none';
    } else {
        renderTrashList();
    }

    if (recEl.style.display !== 'block') {
        toggleRecs();
    }

    showToast('✅ กู้คืนสถานที่แล้ว (อยู่ในแท็บ Wishlist)');

    // Scroll to the restored item
    setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 300);
}

function addNewItem(type = 'main') {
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
        highlight: "-",
        transport: "-",
        protip: "-",
        tags: ["เพิ่มเอง"],
        mapUrl: "",
        isCustom: true
    };
    allData[id] = newItem;
    const card = createCard(newItem, type === 'rec', Object.keys(allData).length);
    card.classList.add('custom-item');
    if (type === 'rec') {
        recEl.appendChild(card);
        // Ensure rec list is open
        if (recEl.style.display !== 'block') toggleRecs();
    } else {
        listEl.appendChild(card);
    }
    updateMapState();
    saveOrder();
    // Scroll to it
    setTimeout(() => card.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
}

function updateMapLink(id, value) {
    allData[id].mapUrl = value;
    const card = document.querySelector(`.trip-item[data-id="${id}"]`);
    if (card) {
        const a = card.querySelector('.btn-map');
        if (a) a.href = value || '#';
    }
    if (!_isApplyingRemote) saveOrder();
}

// ── Photo Handling ────────────────────────────────
function openPhotoModal(id, pIdx) {
    const item = allData[id];
    if (!item || !item.photos || !item.photos[pIdx]) return;
    document.getElementById('photo-modal-img').src = item.photos[pIdx];
    document.getElementById('photo-modal').style.display = 'flex';
}

function handlePhotoUpload(id, input) {
    const file = input.files[0];
    if (!file) return;

    // Reset input
    input.value = '';

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            // Compress Image
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 800;
            const MAX_HEIGHT = 800;
            let width = img.width;
            let height = img.height;

            if (width > height) {
                if (width > MAX_WIDTH) {
                    height *= MAX_WIDTH / width;
                    width = MAX_WIDTH;
                }
            } else {
                if (height > MAX_HEIGHT) {
                    width *= MAX_HEIGHT / height;
                    height = MAX_HEIGHT;
                }
            }

            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            // Convert back to Base64 (0.6 quality for smaller size)
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.6);

            // Add to data
            if (!allData[id].photos) allData[id].photos = [];
            allData[id].photos.push(compressedBase64);

            // Re-render thumbnail UI
            updatePhotoThumbnails(id);

            // Save to LocalStorage / Firebase
            if (!_isApplyingRemote) {
                saveOrder(); // This triggers local save and structural sync without photos

                // Upload this photo explicitly to the specialized photos node
                if (navigator.onLine && window._fbRef && window._fbSet) {
                    window._fbSet(window._fbRef(fbPhotosPath() + '/' + id), allData[id].photos);
                }
            }

            showToast('✅ แนบรูปภาพแล้ว');
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function updatePhotoThumbnails(id) {
    const card = document.querySelector(`.trip-item[data-id="${id}"]`);
    if (!card) return;
    const container = card.querySelector('.photos-container');
    if (!container) return;

    const photos = allData[id].photos || [];

    // Build new HTML for photos container
    let html = photos.map((p, pIdx) => `<img src="${p}" class="photo-thumb" onclick="openPhotoModal('${id}', ${pIdx})">`).join('');

    // Add the '+' button and input
    html += `
        <div class="btn-add-photo" onclick="document.getElementById('file-${id}').click()">+</div>
        <input type="file" id="file-${id}" accept="image/*" style="display:none;" onchange="handlePhotoUpload('${id}', this)">
    `;

    container.innerHTML = html;
}

// ── Auto-Shift Time ────────────────────────────
let pendingTimeShift = { diffMinutes: 0, afterId: null };

function parseTimeToMinutes(timeStr) {
    // Handle formats like "09.00", "09:00", "9.00"
    const match = timeStr.match(/(\d{1,2})[:.](\d{2})/);
    if (match) {
        return parseInt(match[1]) * 60 + parseInt(match[2]);
    }
    return null;
}

function formatMinutesToTime(minutes) {
    let h = Math.floor(minutes / 60) % 24;
    let m = minutes % 60;
    // Pad with zero
    h = h < 10 ? '0' + h : h;
    m = m < 10 ? '0' + m : m;
    return `${h}.${m}`;
}

function checkTimeShift(id, oldTime, newTime) {
    const oldMins = parseTimeToMinutes(oldTime);
    const newMins = parseTimeToMinutes(newTime);

    if (oldMins === null || newMins === null || oldMins === newMins) return;

    const diff = newMins - oldMins;
    // Only suggest shift if difference is at least 15 mins
    if (Math.abs(diff) < 15) return;

    // Check if there are items after this one in the main list
    const mainItems = [...listEl.querySelectorAll('.trip-item')];
    const currentIndex = mainItems.findIndex(el => el.dataset.id === id);

    if (currentIndex !== -1 && currentIndex < mainItems.length - 1) {
        // Show toast
        pendingTimeShift = { diffMinutes: diff, afterId: id, startIndex: currentIndex + 1 };

        const diffText = diff > 0 ? `ช้าไป +${diff} นาที` : `เร็วขึ้น ${diff} นาที`;
        document.getElementById('time-shift-text').textContent = diffText;
        document.getElementById('time-shift-toast').classList.add('show');

        // Auto hide after 8 seconds
        setTimeout(() => {
            if (pendingTimeShift.afterId === id) closeTimeShift();
        }, 8000);
    }
}

function closeTimeShift() {
    document.getElementById('time-shift-toast').classList.remove('show');
    pendingTimeShift = { diffMinutes: 0, afterId: null };
}

function applyTimeShift() {
    if (!pendingTimeShift.afterId) return;

    const mainItems = [...listEl.querySelectorAll('.trip-item')];
    let shiftedCount = 0;

    for (let i = pendingTimeShift.startIndex; i < mainItems.length; i++) {
        const card = mainItems[i];
        const timeEl = card.querySelector('.time-badge');
        if (timeEl) {
            const currentMins = parseTimeToMinutes(timeEl.innerText);
            if (currentMins !== null) {
                const newMins = currentMins + pendingTimeShift.diffMinutes;
                timeEl.innerText = formatMinutesToTime(newMins);
                shiftedCount++;
            }
        }
    }

    if (shiftedCount > 0) {
        showToast(`✅ ปรับเวลาให้สถานที่ที่เหลือ ${shiftedCount} แห่งแล้ว`);
        saveOrder();
    }

    closeTimeShift();
}

// ── Search ────────────────────────────────────────
function filterCards(q) {
    const cl = document.getElementById('search-clear');
    cl.style.display = q ? 'block' : 'none';
    const lq = q.toLowerCase();
    let noMain = true, noRec = true;
    [...listEl.querySelectorAll('.trip-item')].forEach(el => {
        const d = allData[el.dataset.id];
        const match = !q || [d.title, d.desc, d.location, ...d.tags].join(' ').toLowerCase().includes(lq);
        el.classList.toggle('hidden', !match);
        if (match) noMain = false;
    });
    [...recEl.querySelectorAll('.trip-item')].forEach(el => {
        const d = allData[el.dataset.id];
        const match = !q || [d.title, d.desc, d.location, ...d.tags].join(' ').toLowerCase().includes(lq);
        el.classList.toggle('hidden', !match);
        if (match) noRec = false;
    });
    // No-results msg
    let nm = listEl.querySelector('.no-results');
    if (noMain && q) { if (!nm) { nm = document.createElement('div'); nm.className = 'no-results'; listEl.appendChild(nm); } nm.textContent = `ไม่พบ "${q}" ในแพลนหลัก`; }
    else if (nm) nm.remove();
}
function clearSearch() { const i = document.getElementById('search'); i.value = ''; filterCards(''); }

// ── Copy & Share ──────────────────────────────────
function copyItinerary() {
    const items = [...listEl.querySelectorAll('.trip-item:not(.hidden)')];
    if (!items.length) { showToast('ไม่มีรายการ'); return; }
    let txt = `🗺️ ${DAYS[currentDay].title}\n${'─'.repeat(36)}\n`;
    items.forEach((el, i) => {
        const d = allData[el.dataset.id];
        const t = el.querySelector('.time-badge')?.innerText || d.time;
        const ti = el.querySelector('.title')?.innerText || d.title;
        txt += `\n${i + 1}. [${t}] ${ti}\n   📍 ${d.location} | 💴 ${d.fee}\n`;
    });
    txt += '\n─ สร้างจาก Chongqing Trip Planner';
    navigator.clipboard.writeText(txt).then(() => {
        showToast('✅ คัดลอกแพลนแล้ว!');
        const btn = document.getElementById('copy-btn');
        btn.classList.add('copied'); btn.textContent = '✅ คัดลอกแล้ว';
        setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = '📋 คัดลอก'; }, 2500);
    }).catch(() => showToast('❌ ลองใน Chrome'));
}

function shareLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        showToast('🔗 คัดลอกลิงก์แล้ว! ส่งให้เพื่อนได้เลย');
        const btn = document.getElementById('share-btn');
        btn.textContent = '✅ คัดลอกลิงก์';
        setTimeout(() => btn.innerHTML = '🔗 แชร์', 2500);
    }).catch(() => showToast('❌ ลองใน Chrome'));
}

// ── Smart Routing & Transit Summary ────────────────
function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function optimizeRoute() {
    const mainItems = [...listEl.querySelectorAll('.trip-item')];
    if (mainItems.length <= 2) {
        showToast('ต้องมีสถานที่อย่างน้อย 3 แห่งเพื่อเรียงเส้นทาง');
        return;
    }

    if (!confirm('ระบบจะจัดเรียงสถานที่ใหม่โดยคำนวณจากระยะทางที่ใกล้ที่สุด (สถานที่แรกและสถานที่สุดท้ายจะอยู่ที่เดิม) ยืนยันหรือไม่?')) return;

    // Keep first and last item fixed
    const firstItem = mainItems[0];
    const lastItem = mainItems[mainItems.length - 1];

    // Items to sort
    let remainingItems = mainItems.slice(1, mainItems.length - 1);
    let sortedItems = [firstItem];
    let currentItem = firstItem;

    while (remainingItems.length > 0) {
        const currentData = allData[currentItem.dataset.id];

        // Find nearest
        let nearestIdx = 0;
        let minDistance = Infinity;

        remainingItems.forEach((item, idx) => {
            const itemData = allData[item.dataset.id];
            const dist = haversineDistance(currentData.lat, currentData.lng, itemData.lat, itemData.lng);
            if (dist < minDistance) {
                minDistance = dist;
                nearestIdx = idx;
            }
        });

        const nearestItem = remainingItems[nearestIdx];
        sortedItems.push(nearestItem);
        currentItem = nearestItem;
        remainingItems.splice(nearestIdx, 1);
    }

    sortedItems.push(lastItem);

    // Reorder DOM
    sortedItems.forEach(item => listEl.appendChild(item));

    updateMapState();
    saveOrder();
    showToast('✨ จัดเรียงเส้นทางใหม่เรียบร้อยแล้ว');
}

function showTransitSummary() {
    const mainItems = [...listEl.querySelectorAll('.trip-item')];
    const transitList = document.getElementById('transit-list');
    transitList.innerHTML = '';

    if (mainItems.length === 0) {
        transitList.innerHTML = '<p>ไม่มีแผนการเดินทางในวันนี้</p>';
    } else {
        let html = '';
        mainItems.forEach((card, idx) => {
            const id = card.dataset.id;
            const data = allData[id];
            const time = card.querySelector('.time-badge')?.innerText || data.time;
            const title = card.querySelector('.title')?.innerText || data.title;

            // Try to get transport from DOM first, then fallback to data
            let transport = data.transport;
            const transportEl = Array.from(card.querySelectorAll('.ib')).find(el => el.innerText.includes('การเดินทาง:'));
            if (transportEl) {
                transport = transportEl.innerText.replace('การเดินทาง:', '').trim();
            }

            html += `
                        <div style="display:flex; gap:10px;">
                            <div style="font-weight:bold; color:var(--primary); width:45px;">${escapeHtml(time)}</div>
                            <div>
                                <div style="font-weight:bold;">${escapeHtml(data.emoji)} ${escapeHtml(title)}</div>
                                <div style="color:#64748b; margin-top:2px; font-size:0.8rem; background:#f1f5f9; padding:4px 8px; border-radius:4px; display:inline-block;">${escapeHtml(transport)}</div>
                            </div>
                        </div>
                    `;

            if (idx < mainItems.length - 1) {
                html += `<div style="border-left: 2px dashed #cbd5e1; height: 15px; margin-left: 22px;"></div>`;
            }
        });
        transitList.innerHTML = html;
    }

    document.getElementById('transit-modal').style.display = 'flex';
}

// ── Overview & toggle ─────────────────────────────
function showOverview() {
    if (window.innerWidth <= 768) {
        switchMobileView('map');
    }
    map.invalidateSize();
    const g = new L.featureGroup(Object.values(markers));
    if (g.getBounds().isValid()) map.flyToBounds(g.getBounds().pad(.1), { duration: 1.5 });
}
function toggleRecs() {
    const r = document.getElementById('recommendation-list');
    const ic = document.getElementById('rec-icon');
    const open = r.style.display === 'block';
    r.style.display = open ? 'none' : 'block'; ic.textContent = open ? '▼' : '▲';
}

// ── Shared Expense Splitter ──────────────────────
let expensesData = {}; // Store expenses globally

function openExpenseModal(id, event) {
    event.stopPropagation();
    const item = allData[id];

    document.getElementById('expense-modal-title').textContent = `💰 ค่าใช้จ่าย: ${escapeHtml(item.title)}`;
    document.getElementById('expense-item-id').value = id;

    const exp = item.expense || { amount: '', payer: 'Me', splitWith: ['Me', 'FriendA', 'FriendB'] };

    document.getElementById('expense-amount').value = exp.amount;
    document.getElementById('expense-payer').value = exp.payer;

    document.querySelectorAll('.expense-split').forEach(cb => {
        cb.checked = exp.splitWith.includes(cb.value);
    });

    document.getElementById('expense-modal').style.display = 'flex';
}

function saveExpense() {
    const id = document.getElementById('expense-item-id').value;
    const amount = parseFloat(document.getElementById('expense-amount').value);
    const payer = document.getElementById('expense-payer').value;

    const splitWith = [];
    document.querySelectorAll('.expense-split:checked').forEach(cb => {
        splitWith.push(cb.value);
    });

    if (isNaN(amount) || amount <= 0) {
        // Remove expense if empty
        if (allData[id].expense) {
            delete allData[id].expense;
        }
    } else {
        if (splitWith.length === 0) {
            showToast('❌ กรุณาเลือกคนที่จะหารด้วย');
            return;
        }

        allData[id].expense = {
            amount: amount,
            payer: payer,
            splitWith: splitWith
        };
    }

    // Update UI on card
    const card = document.querySelector(`.trip-item[data-id="${id}"]`);
    if (card) {
        const badge = card.querySelector('.expense-badge');
        if (badge) {
            if (allData[id].expense) {
                badge.textContent = `💰 ¥${amount}`;
                badge.classList.add('has-value');
            } else {
                badge.textContent = `💰 ลงบัญชี`;
                badge.classList.remove('has-value');
            }
        }
    }

    document.getElementById('expense-modal').style.display = 'none';
    if (!_isApplyingRemote) saveOrder();
    showToast('✅ บันทึกค่าใช้จ่ายแล้ว');
}

function showExpenseSummary() {
    // Calculate totals
    let totalTrip = 0;
    const paidBy = { 'Me': 0, 'FriendA': 0, 'FriendB': 0 };
    const shouldPay = { 'Me': 0, 'FriendA': 0, 'FriendB': 0 };

    // Go through all days and all items
    Object.values(allData).forEach(item => {
        if (item.expense && item.expense.amount > 0) {
            const amount = parseFloat(item.expense.amount);
            totalTrip += amount;

            paidBy[item.expense.payer] += amount;

            const splitCount = item.expense.splitWith.length;
            const perPerson = amount / splitCount;

            item.expense.splitWith.forEach(person => {
                shouldPay[person] += perPerson;
            });
        }
    });

    // Calculate balances (positive means they need to receive money, negative means they owe)
    const balances = {
        'Me': paidBy['Me'] - shouldPay['Me'],
        'FriendA': paidBy['FriendA'] - shouldPay['FriendA'],
        'FriendB': paidBy['FriendB'] - shouldPay['FriendB']
    };

    // Setup HTML
    const transitList = document.getElementById('transit-list'); // Reusing the transit modal structure
    document.querySelector('#transit-modal h2').innerText = '💰 สรุปค่าใช้จ่ายทริป';

    let html = `
                <div style="background:#f1f5f9; padding:15px; border-radius:8px; margin-bottom:15px; text-align:center;">
                    <div style="color:#64748b; font-size:0.8rem;">รวมค่าใช้จ่ายทั้งหมด</div>
                    <div style="font-size:1.8rem; font-weight:bold; color:var(--primary);">¥${totalTrip.toFixed(2)}</div>
                    <div style="color:#64748b; font-size:0.75rem; margin-top:5px;">(~ ${(totalTrip * 4.8).toLocaleString()} บาท)</div>
                </div>
                
                <h3 style="font-size:1rem; margin-bottom:10px;">ใครจ่ายไปเท่าไหร่</h3>
            `;

    const names = { 'Me': 'ฉัน', 'FriendA': 'เพื่อน A', 'FriendB': 'เพื่อน B' };

    Object.keys(paidBy).forEach(person => {
        if (shouldPay[person] > 0 || paidBy[person] > 0) {
            html += `
                        <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid #e2e8f0;">
                            <span>${names[person]}</span>
                            <span>จ่ายไป ¥${paidBy[person].toFixed(2)} <span style="color:#94a3b8; font-size:0.8rem;">(ส่วนตัว ¥${shouldPay[person].toFixed(2)})</span></span>
                        </div>
                    `;
        }
    });

    html += `<h3 style="font-size:1rem; margin:15px 0 10px;">สรุปการเคลียร์เงิน</h3>`;

    let hasDebts = false;
    Object.keys(balances).forEach(person => {
        const bal = balances[person];
        if (Math.abs(bal) > 0.01) { // Ignore rounding errors
            hasDebts = true;
            if (bal < 0) {
                html += `
                            <div style="color:#ef4444; padding:6px 0;">
                                🔴 ${names[person]} <b>ต้องจ่ายเพิ่ม</b> ¥${Math.abs(bal).toFixed(2)}
                            </div>
                        `;
            } else {
                html += `
                            <div style="color:#10b981; padding:6px 0;">
                                🟢 ${names[person]} <b>ได้เงินคืน</b> ¥${bal.toFixed(2)}
                            </div>
                        `;
            }
        }
    });

    if (!hasDebts && totalTrip > 0) {
        html += `<div style="text-align:center; padding:10px; color:#10b981; font-weight:bold;">🎉 เคลียร์เงินกันครบถ้วนแล้ว!</div>`;
    } else if (totalTrip === 0) {
        html += `<div style="text-align:center; padding:10px; color:#64748b;">ยังไม่มีการลงบัญชีค่าใช้จ่าย</div>`;
    }

    transitList.innerHTML = html;
    document.getElementById('transit-modal').style.display = 'flex';
}

// ── Weather Widget ────────────────────────────────
function getWeatherCodeDetail(code) {
    const w = {
        0: { icon: '☀️', desc: 'ฟ้าโปร่ง' },
        1: { icon: '🌤️', desc: 'เมฆบางส่วน' },
        2: { icon: '⛅', desc: 'มีเมฆประปราย' },
        3: { icon: '☁️', desc: 'มีเมฆมาก' },
        45: { icon: '🌫️', desc: 'มีหมอก' },
        48: { icon: '🌫️', desc: 'หมอกน้ำค้างแข็ง' },
        51: { icon: '🌧️', desc: 'ฝนปรอยๆ เบาๆ' },
        53: { icon: '🌧️', desc: 'ฝนปรอยๆ ปานกลาง' },
        55: { icon: '🌧️', desc: 'ฝนปรอยๆ หนัก' },
        61: { icon: '☔', desc: 'ฝนตกเบาๆ' },
        63: { icon: '☔', desc: 'ฝนตกปานกลาง' },
        65: { icon: '☔', desc: 'ฝนตกหนัก' },
        71: { icon: '❄️', desc: 'หิมะตกเบาๆ' },
        73: { icon: '❄️', desc: 'หิมะตกปานกลาง' },
        75: { icon: '❄️', desc: 'หิมะตกหนัก' },
        80: { icon: '🌦️', desc: 'ฝนซู่เบาๆ' },
        81: { icon: '🌦️', desc: 'ฝนซู่ปริมาณปานกลาง' },
        82: { icon: '⛈️', desc: 'ฝนซู่อย่างรุนแรง' },
        95: { icon: '⛈️', desc: 'พายุฝนฟ้าคะนอง' },
        96: { icon: '⛈️❄️', desc: 'พายุฟ้าคะนองและลูกเห็บ' },
        99: { icon: '⛈️❄️', desc: 'พายุฟ้าคะนองลูกเห็บหนัก' }
    };
    return w[code] || { icon: '🌡️', desc: 'ไม่ทราบสภาพอากาศ' };
}

async function updateWeatherWidget(dayIndex) {
    const widget = document.getElementById('weather-widget');
    if (!widget) return;

    // Default to mock data if no dates are set or it's out of range
    const currentDayData = dayIndex < DAYS.length ? DAYS[dayIndex] : null;
    if (!currentDayData || !currentDayData.center) {
        widget.innerHTML = `<span style="font-size:0.8rem; color:#64748b;">รอระบุวัน/สถานที่</span>`;
        return;
    }

    if (!_globalTripMeta.startDate) {
        // Mock fallback if dates not set
        const MOCK_WEATHER = [
            { icon: '🌤️', temp: '16°C', desc: 'ตั้งวันที่เพื่อดูพยากรณ์' },
            { icon: '🌧️', temp: '14°C', desc: 'ตั้งวันที่เพื่อดูพยากรณ์' }
        ];
        const mw = MOCK_WEATHER[dayIndex % MOCK_WEATHER.length];
        widget.innerHTML = `
            <span class="weather-icon">${mw.icon}</span>
            <span class="weather-temp">${mw.temp}</span>
            <span>${mw.desc}</span>
        `;
        return;
    }

    try {
        const targetDate = new Date(_globalTripMeta.startDate);
        targetDate.setDate(targetDate.getDate() + dayIndex);
        const isoDate = targetDate.toISOString().split('T')[0];

        const [lat, lng] = currentDayData.center;

        // Fetch from Open-Meteo
        widget.innerHTML = `<span style="font-size:0.8rem; color:#64748b;">⏳ กำลังดึงข้อมูลอากาศ...</span>`;

        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Asia/Shanghai&start_date=${isoDate}&end_date=${isoDate}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('API Error');
        const data = await res.json();

        if (data && data.daily && data.daily.time && data.daily.time.length > 0) {
            const code = data.daily.weather_code[0];
            const tMin = Math.round(data.daily.temperature_2m_min[0]);
            const tMax = Math.round(data.daily.temperature_2m_max[0]);

            const wInfo = getWeatherCodeDetail(code);

            widget.innerHTML = `
                <span class="weather-icon">${wInfo.icon}</span>
                <span class="weather-temp" title="Min: ${tMin}°C, Max: ${tMax}°C">${tMax}°C</span>
                <span>${wInfo.desc}</span>
            `;
        } else {
            widget.innerHTML = `<span style="font-size:0.8rem; color:#64748b;">❌ ไม่พบข้อมูลอากาศ (วันที่น่าจะไกลไป)</span>`;
        }
    } catch (e) {
        console.error("Weather fetch failed:", e);
        widget.innerHTML = `<span style="font-size:0.8rem; color:#ef4444;">⚠️ ดึงข้อมูลไม่ได้ (offline)</span>`;
    }
}

// ── Init ──────────────────────────────────────────
async function init() {
    startMetaListener();
    buildTabs();
    switchDay(0);
}

// ── PWA Setup ─────────────────────────────────────
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').then(registration => {
            console.log('SW registered: ', registration);
        }).catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
    });
}

// Generate day tabs dynamically from DAYS array
const tabContainer = document.getElementById('day-tabs-container');
const dayEmojis = ['🌉', '⛩️', '🏔️', '🚅', '🏞️', '🐼', '✈️'];

function getDayTitle(d) {
    let baseTitle = `Day ${d + 1}`;

    if (_globalTripMeta.startDate) {
        const sDate = new Date(_globalTripMeta.startDate);
        sDate.setDate(sDate.getDate() + d);
        const dateStr = sDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
        baseTitle += ` (${dateStr})`;
    }

    if (d < DAYS.length) {
        const originalText = DAYS[d].title.split(': ')[1];
        if (originalText) {
            return `${baseTitle}: ${originalText}`;
        }
        return DAYS[d].title;
    }

    return `${baseTitle}: อิสระ`;
}

function buildTabs() {
    tabContainer.innerHTML = '';
    for (let i = 0; i < _globalTripMeta.dayCount; i++) {
        const btn = document.createElement('button');
        btn.className = `day-tab ${i === currentDay ? 'active' : ''}`;

        let tabText = `Day ${i + 1}`;
        if (_globalTripMeta.startDate) {
            const sDate = new Date(_globalTripMeta.startDate);
            sDate.setDate(sDate.getDate() + i);
            tabText = sDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
        }

        btn.innerText = `${tabText} ${dayEmojis[i] || '📅'}`;
        btn.onclick = () => switchDay(i);
        tabContainer.appendChild(btn);
    }
}

// ── Wallet / Budget Analytics ─────────────────────
function openWalletModal() {
    document.getElementById('wallet-modal').style.display = 'flex';
    calculateBudgetSummary();
}

function calculateBudgetSummary() {
    let grandTotal = 0;
    const balances = {}; // Positive means they paid more than their share (owed money), negative means they owe money
    const paidTotals = {}; // Track visually who physically paid what amount

    // 1. Traverse every single day's local storage state to gather global expenses
    for (let day = 0; day < _globalTripMeta.dayCount; day++) {
        try {
            const localData = localStorage.getItem(`cq_trip_day_${day}`);
            if (localData) {
                const state = JSON.parse(localData);
                if (state && state.expenses) {
                    Object.values(state.expenses).forEach(exp => {
                        const amount = parseFloat(exp.amount || 0);
                        if (amount <= 0) return;

                        grandTotal += amount;
                        const payer = exp.payer || 'Me';

                        // Initialize payer tracking
                        if (!paidTotals[payer]) paidTotals[payer] = 0;
                        if (!balances[payer]) balances[payer] = 0;

                        paidTotals[payer] += amount;
                        balances[payer] += amount; // Payer's balance goes UP (they are owed this amount)

                        // Deduct from the splitters
                        const splitKeys = Object.keys(exp.splits || {});
                        if (splitKeys.length > 0) {
                            // Advanced Split (Specific amounts)
                            splitKeys.forEach(person => {
                                const owedAmount = parseFloat(exp.splits[person] || 0);
                                if (!balances[person]) balances[person] = 0;
                                balances[person] -= owedAmount; // Splitter's balance goes DOWN (they owe this amount)
                            });
                        } else {
                            // Equal Split fallback
                            const participants = ['Me', 'Earth']; // Default assumed group if no advanced split
                            const splitAmount = amount / participants.length;
                            participants.forEach(person => {
                                if (!balances[person]) balances[person] = 0;
                                balances[person] -= splitAmount;
                            });
                        }
                    });
                }
            }
        } catch (e) {
            console.error('Wallet parse error for day', day, e);
        }
    }

    // 2. Render Grand Total
    document.getElementById('wallet-grand-total').textContent = `¥ ${grandTotal.toFixed(2)}`;

    // 3. Render Payer Bars
    const payersContainer = document.getElementById('wallet-payers');
    payersContainer.innerHTML = '';

    if (Object.keys(paidTotals).length === 0) {
        payersContainer.innerHTML = '<div style="color:var(--mu); font-size:0.9rem;">ยังไม่มีการบันทึกค่าใช้จ่าย</div>';
    } else {
        Object.keys(paidTotals).sort((a, b) => paidTotals[b] - paidTotals[a]).forEach(person => {
            const p = paidTotals[person];
            const pct = (p / grandTotal) * 100;
            payersContainer.innerHTML += `
                <div style="background:white; border:1px solid var(--bd); padding:10px; border-radius:8px;">
                    <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                        <strong>${person}</strong>
                        <span style="color:var(--primary); font-weight:bold;">¥ ${p.toFixed(2)}</span>
                    </div>
                    <div style="width:100%; background:#e2e8f0; height:8px; border-radius:4px; overflow:hidden;">
                        <div style="width:${pct}%; background:var(--primary); height:100%; border-radius:4px;"></div>
                    </div>
                </div>
            `;
        });
    }

    // 4. Calculate minimal cash flow settlements (Who owes Who)
    const debtors = [];
    const creditors = [];

    Object.keys(balances).forEach(person => {
        const bal = balances[person];
        if (bal < -0.01) debtors.push({ name: person, amount: Math.abs(bal) });
        else if (bal > 0.01) creditors.push({ name: person, amount: bal });
    });

    const settlementsContainer = document.getElementById('wallet-settlements');
    settlementsContainer.innerHTML = '';

    if (debtors.length === 0) {
        settlementsContainer.innerHTML = '<div style="color:var(--mu); font-size:0.9rem; text-align:center;">🎉 บิลเคลียร์หมดแล้ว ทุกคนแฟร์!</div>';
    } else {
        // Simple Greedy Settlement matching
        debtors.sort((a, b) => b.amount - a.amount);
        creditors.sort((a, b) => b.amount - a.amount);

        let dIdx = 0;
        let cIdx = 0;

        while (dIdx < debtors.length && cIdx < creditors.length) {
            const debtor = debtors[dIdx];
            const creditor = creditors[cIdx];
            const settleAmount = Math.min(debtor.amount, creditor.amount);

            settlementsContainer.innerHTML += `
                <div style="display:flex; align-items:center; justify-content:space-between; background:white; padding:10px 12px; border-radius:6px; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="background:#ef4444; color:white; padding:4px 8px; border-radius:4px; font-size:0.8rem; font-weight:bold;">${debtor.name}</span>
                        <span style="color:var(--mu);">👉</span>
                        <span style="background:#10b981; color:white; padding:4px 8px; border-radius:4px; font-size:0.8rem; font-weight:bold;">${creditor.name}</span>
                    </div>
                    <div style="font-weight:bold; color:var(--tx);">¥ ${settleAmount.toFixed(2)}</div>
                </div>
            `;

            debtor.amount -= settleAmount;
            creditor.amount -= settleAmount;

            if (debtor.amount < 0.01) dIdx++;
            if (creditor.amount < 0.01) cIdx++;
        }
    }
}

init();

window.addEventListener('resize', () => map.invalidateSize());

// ── Scroll to Card ────────────────────────────────
function scrollToCard(id, doScroll = true) {
    const card = document.querySelector(`.trip-item[data-id="${id}"]`);
    if (card) {
        // Determine which list it is in (main or rec)
        const isRec = card.classList.contains('rec-item');
        if (isRec) {
            const r = document.getElementById('recommendation-list');
            if (r.style.display !== 'block') toggleRecs();
        }

        if (doScroll) {
            // Smooth scroll
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Add flash highlight effect
        document.querySelectorAll('.trip-item').forEach(el => el.classList.remove('active'));
        card.classList.add('active');

        if (doScroll) {
            // Temporary flashing style using animation
            card.style.animation = 'none';
            card.offsetHeight; /* trigger reflow */
            card.style.animation = 'flashHighlight 1.5s ease';
        }

        // Sync Map
        const d = allData[id];
        if (d && markers[id]) {
            map.flyTo([d.lat, d.lng], 16, { duration: 1.5 });
            markers[id].openPopup();
        }
    }
}
