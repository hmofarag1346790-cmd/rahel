// ==========================================
// 1. المتغيرات العامة والبيانات (Global Data)
// ==========================================
console.log("تم تحميل ملف script.js بنجاح!");

let isReceiptVerified = false;
let mapInstance = null;
let currentMapInputId = '';
let selectedAddress = '';
let mapDebounceTimer = null;

const originalBusData = [
    { id: 1, name: "جو باص (Go Bus)", class: "Elite Plus", price: 320, time: "08:00 ص", arrival: "11:00 ص", duration: "3 ساعات", durMin: 180, colorClass: "gobus-border", icon: "fa-bus" },
    { id: 2, name: "بلو باص (Blue Bus)", class: "Business Class", price: 280, time: "09:30 ص", arrival: "12:45 م", duration: "3.15 ساعة", durMin: 195, colorClass: "bluebus-border", icon: "fa-bus-alt" },
    { id: 3, name: "سوبر جيت (SuperJet)", class: "مكيف فاخر", price: 150, time: "11:00 ص", arrival: "02:30 م", duration: "3.5 ساعة", durMin: 210, colorClass: "superjet-border", icon: "fa-shuttle-van" },
    { id: 4, name: "سويفل (SWVL)", class: "City to City", price: 120, time: "07:15 ص", arrival: "10:30 ص", duration: "3.15 ساعة", durMin: 195, colorClass: "swvl-border", icon: "fa-van-shuttle" },
    { id: 5, name: "شرق الدلتا", class: "مكيف", price: 95, time: "06:00 ص", arrival: "10:00 ص", duration: "4 ساعات", durMin: 240, colorClass: "eastdelta-border", icon: "fa-bus" },
    { id: 6, name: "غرب ووسط الدلتا", class: "عادي مكيف", price: 85, time: "10:00 ص", arrival: "02:15 م", duration: "4.15 ساعة", durMin: 255, colorClass: "westdelta-border", icon: "fa-bus" }
];

const citiesData = [
    { id: 'cairo', name: 'القاهرة' }, { id: 'giza', name: 'الجيزة' }, { id: 'alex', name: 'الإسكندرية' },
    { id: 'qalyubia', name: 'القليوبية' }, { id: 'monufia', name: 'المنوفية' }, { id: 'gharbia', name: 'الغربية' },
    { id: 'dakahlia', name: 'الدقهلية' }, { id: 'kafr_elsheikh', name: 'كفر الشيخ' }, { id: 'damietta', name: 'دمياط' },
    { id: 'sharqia', name: 'الشرقية' }, { id: 'beheira', name: 'البحيرة' },
    { id: 'portsaid', name: 'بورسعيد' }, { id: 'ismailia', name: 'الإسماعيلية' }, { id: 'suez', name: 'السويس' },
    { id: 'hurghada', name: 'الغردقة' }, { id: 'sharm', name: 'شرم الشيخ' }, { id: 'dahab', name: 'دهب' },
    { id: 'beni_suef', name: 'بني سويف' }, { id: 'fayoum', name: 'الفيوم' }, { id: 'minya', name: 'المنيا' },
    { id: 'asyut', name: 'أسيوط' }, { id: 'sohag', name: 'سوهاج' }, { id: 'qena', name: 'قنا' },
    { id: 'luxor', name: 'الأقصر' }, { id: 'aswan', name: 'أسوان' }, { id: 'matrouh', name: 'مطروح' }, { id: 'new_valley', name: 'الوادي الجديد' }
];

const trainStationsData = [
    { id: 'cairo_ramses', name: 'القاهرة (محطة مصر - رمسيس)' }, { id: 'giza_st', name: 'الجيزة' }, { id: 'hawamdeya', name: 'الحوامدية' }, { id: 'badrashin', name: 'البدرشين' }, { id: 'ayat', name: 'العياط' },
    { id: 'alex_st', name: 'الإسكندرية (محطة مصر)' }, { id: 'sidi_gaber', name: 'سيدي جابر' }, { id: 'abu_qir', name: 'أبو قير' }, { id: 'matrouh_st', name: 'مرسى مطروح' },
    { id: 'banha_st', name: 'بنها' }, { id: 'toukh_st', name: 'طوخ' }, { id: 'quesna_st', name: 'قويسنا' }, { id: 'shebin_st', name: 'شبين الكوم' }, { id: 'birket_elsaba_st', name: 'بركة السبع' },
    { id: 'tanta_st', name: 'طنطا' }, { id: 'kafr_elzayat_st', name: 'كفر الزيات' }, { id: 'mahalla_st', name: 'المحلة الكبرى' }, { id: 'samanoud_st', name: 'سمنود' },
    { id: 'etay_elbaroud_st', name: 'إيتاي البارود' }, { id: 'damanhour_st', name: 'دمنهور' }, { id: 'abu_hommos_st', name: 'أبو حمص' }, { id: 'kafr_elsheikh_st', name: 'كفر الشيخ' }, { id: 'desouk_st', name: 'دسوق' },
    { id: 'mansoura_st', name: 'المنصورة' }, { id: 'talkha_st', name: 'شربين' }, { id: 'shirbin_st', name: 'شربين' }, { id: 'damietta_st', name: 'دمياط' },
    { id: 'zagazig_st', name: 'الزقازيق' }, { id: 'minya_alqamh_st', name: 'منيا القمح' }, { id: 'abu_hammad_st', name: 'أبو حماد' }, { id: 'bilbeis_st', name: 'بلبيس' },
    { id: 'ismailia_st', name: 'الإسماعيلية' }, { id: 'portsaid_st', name: 'بورسعيد' }, { id: 'suez_st', name: 'السويس' },
    { id: 'wasta_st', name: 'الواسطى' }, { id: 'beni_suef_st', name: 'بني سويف' }, { id: 'biba_st', name: 'ببا' }, { id: 'fashn_st', name: 'الفشن' },
    { id: 'maghagha_st', name: 'مغاغة' }, { id: 'bani_mazar_st', name: 'بني مزار' }, { id: 'matay_st', name: 'مطاي' }, { id: 'samalout_st', name: 'سمالوط' }, { id: 'minya_st', name: 'المنيا' }, { id: 'abu_qurqas_st', name: 'أبو قرقاص' }, { id: 'mallawi_st', name: 'ملوي' }, { id: 'deir_mawas_st', name: 'دير مواس' },
    { id: 'dayrout_st', name: 'ديروط' }, { id: 'qusiya_st', name: 'القوصية' }, { id: 'manfalut_st', name: 'منفلوط' }, { id: 'asyut_st', name: 'أسيوط' }, { id: 'abu_tig_st', name: 'أبو تيج' }, { id: 'sedfa_st', name: 'صدفا' },
    { id: 'tema_st', name: 'طما' }, { id: 'tahta_st', name: 'طهطا' }, { id: 'maragha_st', name: 'المراغة' }, { id: 'sohag_st', name: 'سوهاج' }, { id: 'menshawy_st', name: 'المنشأة' }, { id: 'girga_st', name: 'جرجا' }, { id: 'balyana_st', name: 'البلينا' },
    { id: 'abu_tesht_st', name: 'أبو تشت' }, { id: 'naga_hammadi_st', name: 'نجع حمادي' }, { id: 'farshout_st', name: 'فرشوط' }, { id: 'qena_st', name: 'قنا' }, { id: 'qus_st', name: 'قوص' },
    { id: 'luxor_st', name: 'الأقصر' }, { id: 'esna_st', name: 'إسنا' },
    { id: 'edfu_st', name: 'إدفو' }, { id: 'kom_ombo_st', name: 'كوم أمبو' }, { id: 'daraw_st', name: 'دراو' }, { id: 'aswan_st', name: 'أسوان' }
];

const busStationsData = [
    { id: 'abdel_moniem', name: 'عبد المنعم رياض' }, { id: 'almaza', name: 'ألماظة' }, { id: 'nasr_city', name: 'محطة مدينة نصر' }, { id: 'sekka_club', name: 'مكتب نادي السكة' },
    { id: 'fifth_set', name: 'التجمع الخامس' }, { id: 'hyper_one', name: 'هايبر وان' }, { id: 'aboud_bus', name: 'موقف عبود' }, { id: 'moneeb_bus', name: 'موقف المنيب' }, { id: 'mashaal_bus', name: 'موقف مشعل' },
    { id: 'moharam_bek', name: 'موقف محرم بك' }, { id: 'sidi_gaber_bus', name: 'موقف سيدي جابر' }, { id: 'mandara_bus', name: 'موقف المندرة' }, { id: 'matrouh_bus', name: 'موقف مطروح' },
    { id: 'banha_bus', name: 'موقف بنها' }, { id: 'shebin_bus', name: 'موقف شبين الكوم' }, { id: 'tanta_bus', name: 'موقف سبرباي (طنطا)' }, { id: 'damanhour_bus', name: 'موقف دمنهور' },
    { id: 'mansoura_bus', name: 'موقف المنصورة' }, { id: 'kafr_elsheikh_bus', name: 'موقف كفر الشيخ' }, { id: 'damietta_bus', name: 'موقف دمياط' }, { id: 'zagazig_bus', name: 'موقف الأحرار (الزقازيق)' },
    { id: 'ismailia_bus', name: 'موقف الإسماعيلية' }, { id: 'portsaid_bus', name: 'موقف بورسعيد' }, { id: 'suez_bus', name: 'موقف السويس' },
    { id: 'hurghada_bus', name: 'موقف الغردقة' }, { id: 'sharm_bus', name: 'موقف شرم الشيخ' }, { id: 'dahab_bus', name: 'موقف دهب' }, { id: 'tor_bus', name: 'موقف الطور' }, { id: 'porto_sokhna', name: 'بورتو السخنة' },
    { id: 'beni_suef_bus', name: 'موقف بني سويف' }, { id: 'fayoum_bus', name: 'موقف الفيوم' }, { id: 'minya_bus', name: 'موقف المنيا' }, { id: 'asyut_bus', name: 'موقف أسيوط' },
    { id: 'sohag_bus', name: 'موقف سوهاج' }, { id: 'qena_bus', name: 'موقف قنا' }, { id: 'luxor_bus', name: 'موقف الأقصر' }, { id: 'aswan_bus', name: 'موقف أسوان' }, { id: 'new_valley_bus', name: 'موقف الخارجة (الوادي الجديد)' }
];

window.allTrainsData = [
    { id: "2025", name: "تالجو الفاخر", type: "type-talgo", price: 250, time: "07:00 ص", arrival: "10:00 ص", duration: "3 ساعات" },
    { id: "901", name: "VIP نفاث", type: "type-vip", price: 180, time: "08:45 ص", arrival: "12:15 م", duration: "3.5 ساعة" },
    { id: "1109", name: "روسي مكيف", type: "type-ac", price: 105, time: "10:15 ص", arrival: "02:15 م", duration: "4 ساعات" },
    { id: "2023", name: "تالجو الملكي", type: "type-talgo", price: 250, time: "02:00 م", arrival: "05:00 م", duration: "3 ساعات" },
    { id: "917", name: "VIP مباشر", type: "type-vip", price: 180, time: "04:30 م", arrival: "07:45 م", duration: "3.1 ساعة" },
    { id: "164", name: "روسي سريع", type: "type-russian", price: 75, time: "06:00 م", arrival: "10:30 م", duration: "4.5 ساعة" }
];


// ==========================================
// 2. نظام تسجيل الدخول الموحد والتحقق المسبق
// ==========================================

// دالة إظهار الرسائل المنبثقة
window.showMessage = function (text, color) {
    let box = document.getElementById('msg-box');
    if (!box) {
        box = document.createElement('div');
        box.id = 'msg-box';
        document.body.appendChild(box);
        box.style.position = 'fixed';
        box.style.top = '20px';
        box.style.left = '50%';
        box.style.transform = 'translateX(-50%)';
        box.style.padding = '15px 30px';
        box.style.borderRadius = '10px';
        box.style.color = 'white';
        box.style.fontWeight = '700';
        box.style.zIndex = '9999';
        box.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
    }
    box.innerText = text;
    box.style.backgroundColor = color || '#3b82f6';
    box.style.display = 'block';
    setTimeout(() => { box.style.display = 'none'; }, 4000);
};

// --- الدالة الجديدة: التحقق من تسجيل الدخول قبل الحجز أو البحث ---
window.checkLoginBeforeBooking = function () {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    if (!isLoggedIn) {
        // إظهار رسالة خطأ للمستخدم
        window.showMessage('عفواً، يجب تسجيل الدخول أولاً لتتمكن من البحث أو الحجز!', '#ef4444');

        // تحويل المستخدم لصفحة تسجيل الدخول بعد ثانية ونصف
        setTimeout(() => {
            window.location.href = '/Home/Login';
        }, 1500);

        return false; // إيقاف العملية
    }

    return true; // السماح باستكمال العملية
};
// -----------------------------------------------------------------

// دالة تحديث النافبار (هتشتغل في كل الصفحات لوحدها)
function updateNavbarUI() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const savedUserName = localStorage.getItem('rahel_userName') || 'مستخدم';
    const savedUserImage = localStorage.getItem('rahel_userImage');
    const firstName = savedUserName.split(' ')[0];

    const guestNavDesktop = document.getElementById('guest-nav-desktop');
    const userNavDesktop = document.getElementById('user-nav-desktop');
    const guestNavMobile = document.getElementById('guest-nav-mobile');
    const userNavMobile = document.getElementById('user-nav-mobile');

    if (isLoggedIn) {
        if (guestNavDesktop) guestNavDesktop.style.display = 'none';
        if (userNavDesktop) { userNavDesktop.style.display = 'flex'; userNavDesktop.classList.remove('hidden'); }
        if (guestNavMobile) guestNavMobile.style.display = 'none';
        if (userNavMobile) { userNavMobile.style.display = 'flex'; userNavMobile.classList.remove('hidden'); }

        if (document.getElementById('desktop-user-name')) document.getElementById('desktop-user-name').innerText = `أهلاً، ${firstName}`;
        if (document.getElementById('mobile-user-name')) document.getElementById('mobile-user-name').innerText = savedUserName;

        let avatarUrl = savedUserImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(firstName)}&background=2563eb&color=fff&font-family=Cairo`;
        if (document.getElementById('desktop-user-img')) document.getElementById('desktop-user-img').src = avatarUrl;
        if (document.getElementById('mobile-user-img')) document.getElementById('mobile-user-img').src = avatarUrl;
    } else {
        if (guestNavDesktop) { guestNavDesktop.style.display = 'flex'; }
        if (userNavDesktop) userNavDesktop.style.display = 'none';
        if (guestNavMobile) { guestNavMobile.style.display = 'flex'; }
        if (userNavMobile) userNavMobile.style.display = 'none';
    }
}

// دالة تسجيل الخروج العامة
window.logout = function () {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('rahel_userName');
    localStorage.removeItem('rahel_userImage');
    window.location.href = '/Home/Index'; // يرجعه للرئيسية بعد الخروج
};

// إظهار الباسورد 
window.togglePassword = function () {
    const passField = document.getElementById('passwordField') || document.getElementById('password');
    if (!passField) return;
    if (passField.type === 'password') {
        passField.type = 'text';
    } else {
        passField.type = 'password';
    }
};

window.togglePass = window.togglePassword; // لتوحيد الاسماء في الصفحات المختلفة


// ==========================================
// 3. تهيئة الصفحة المركزية (يتم تشغيلها تلقائياً)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // تشغيل تحديث النافبار
    updateNavbarUI();

    if (typeof lucide !== "undefined") lucide.createIcons();

    // تشغيل الكود الخاص بصفحة (إنشاء حساب)
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nameEl = document.getElementById('fullName');
            const passEl = document.getElementById('password');
            const confirmPassEl = document.getElementById('confirmPassword');

            if (!nameEl || !passEl || !confirmPassEl) return;

            if (passEl.value !== confirmPassEl.value) {
                document.getElementById('confirmWrapper').classList.add('error');
                const err = document.getElementById('confirmError');
                if (err) err.style.display = 'block';
                return;
            }

            // الحفظ
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('rahel_userName', nameEl.value);
            // صورة افتراضية كأنه رفع صورة
            localStorage.setItem('rahel_userImage', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80');

            window.showMessage(`أهلاً بك يا ${nameEl.value}! تم إنشاء الحساب بنجاح.`, '#10b981');
            setTimeout(() => window.location.href = '/Home/Index', 1500);
        });
    }

    // تشغيل الكود الخاص بصفحة (تسجيل الدخول العادي)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            // بناخد الايميل كأنه اسمه عشان الديمو
            const emailInput = document.querySelector('input[type="email"]');
            const email = emailInput ? emailInput.value : 'مستخدم';
            const name = email.split('@')[0];

            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('rahel_userName', name);
            // صورة تانية عشان نأكد انه سجل دخول
            localStorage.setItem('rahel_userImage', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80');

            window.showMessage(`تم تسجيل الدخول بنجاح! جاري التحويل...`, '#10b981');
            setTimeout(() => window.location.href = '/Home/Index', 1500);
        });
    }


    // باقي تهيئة الصفحات الأخرى (زي ما كانت عندك)
    if (document.getElementById('bus-list')) loadBusResults();
    if (document.getElementById('passengers-container')) {
        generatePassengerForms();
        updatePaymentUI();
        loadBookingSummary();
    }
    if (document.getElementById('cars-list')) loadCarBookingData();
    if (document.getElementById('tickets-wrapper')) loadFinalTickets();
    if (document.getElementById('trainsList')) renderTrainList();

    const driverForm = document.getElementById('driverForm');
    if (driverForm) {
        driverForm.addEventListener('submit', function (e) {
            e.preventDefault();
            window.showModal();
        });
    }

    const driverLoginForm = document.getElementById('driverLoginForm');
    if (driverLoginForm) {
        driverLoginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = document.getElementById('loginBtn');
            btn.disabled = true;
            btn.innerHTML = 'جاري التحميل...';
            setTimeout(() => {
                window.location.href = "/Home/DriverDashboard";
            }, 1500);
        });
    }

    const vfcashReceipt = document.getElementById('vfcash-receipt');
    if (vfcashReceipt) {
        vfcashReceipt.addEventListener('change', window.handleReceiptUpload);
    }
});


// ==========================================
// 4. باقي دوال الموقع (الأتوبيسات والقطارات وغيرها)
// ==========================================
window.setupNumericInput = function (elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    el.addEventListener('input', function (e) {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
};

window.triggerToast = function (msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    document.getElementById('toast-msg').innerText = msg;
    toast.classList.remove('translate-x-[-150%]');
    setTimeout(() => {
        toast.classList.add('translate-x-[-150%]');
    }, 3000);
};

window.renderBusList = function (data) {
    const listContainer = document.getElementById('bus-list');
    if (!listContainer) return;
    listContainer.innerHTML = "";

    if (data.length === 0) {
        listContainer.innerHTML = `
            <div class="text-center py-24 bg-white rounded-[3rem] shadow-sm border border-gray-100 animate-pulse">
                <i class="fas fa-search text-gray-200 text-7xl mb-6"></i>
                <p class="text-gray-400 font-black text-xl">لا توجد رحلات متوفرة حالياً</p>
            </div>`;
        return;
    }

    data.forEach((bus, index) => {
        const card = `
            <div class="bg-white rounded-[2.5rem] overflow-hidden bus-card shadow-sm flex flex-col md:flex-row items-stretch ${bus.colorClass}" style="animation: slideUp 0.5s ease-out ${index * 0.05}s forwards; opacity: 0;">
                <div class="p-8 md:w-1/4 bg-gray-50/50 flex flex-col items-center justify-center border-l border-gray-100">
                    <div class="w-20 h-20 bg-white rounded-[2rem] shadow-sm flex items-center justify-center mb-4 border border-gray-50">
                        <i class="fas ${bus.icon} text-4xl ${getIconColor(bus.colorClass)}"></i>
                    </div>
                    <h3 class="font-black text-gray-800 text-center text-lg">${bus.name}</h3>
                    <span class="px-3 py-1 bg-gray-200/50 rounded-full text-[10px] font-black text-gray-500 uppercase mt-2">${bus.class}</span>
                </div>

                <div class="p-10 md:w-1/2 flex items-center justify-around gap-6 text-center">
                    <div class="flex flex-col items-center">
                        <p class="text-3xl font-black text-gray-800 leading-none">${bus.time}</p>
                        <p class="text-xs font-black text-gray-400 mt-3 uppercase tracking-tighter">وقت التحرك</p>
                    </div>
                    <div class="flex-1 px-4 relative flex flex-col items-center">
                        <div class="h-1 bg-gray-100 w-full relative rounded-full">
                            <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-50 px-4 py-1 text-[11px] font-black text-emerald-600 border border-emerald-100 rounded-full whitespace-nowrap shadow-sm">
                                مدة الرحلة: ${bus.duration}
                            </div>
                            <i class="fas fa-chevron-left absolute -left-1 -top-1.5 text-gray-300 text-xs"></i>
                        </div>
                        <div class="flex gap-1 mt-4">
                            <i class="fas fa-wifi text-[10px] text-gray-300"></i>
                            <i class="fas fa-bolt text-[10px] text-gray-300"></i>
                            <i class="fas fa-couch text-[10px] text-gray-300"></i>
                        </div>
                    </div>
                    <div class="flex flex-col items-center">
                        <p class="text-3xl font-black text-gray-800 leading-none">${bus.arrival}</p>
                        <p class="text-xs font-black text-gray-400 mt-3 uppercase tracking-tighter">وقت الوصول</p>
                    </div>
                </div>

                <div class="p-10 md:w-1/4 bg-gray-50/50 flex flex-col items-center justify-center gap-4">
                    <div class="text-center">
                        <span class="text-4xl font-black text-emerald-600">${bus.price}</span>
                        <span class="text-sm font-black text-gray-400 mr-1 uppercase">ج.م</span>
                    </div>
                    <button onclick="window.bookBus(${bus.id})" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg active:scale-95 text-lg hover:shadow-blue-200">
                        احجز الآن
                    </button>
                </div>
            </div>
        `;
        listContainer.innerHTML += card;
    });
};

function getIconColor(className) {
    if (className.includes('gobus')) return 'text-amber-500';
    if (className.includes('bluebus')) return 'text-blue-500';
    if (className.includes('superjet')) return 'text-emerald-500';
    if (className.includes('swvl')) return 'text-red-500';
    if (className.includes('eastdelta')) return 'text-indigo-500';
    if (className.includes('westdelta')) return 'text-violet-500';
    return 'text-gray-500';
}

window.filterResults = function (type, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('filter-btn-active'));
    btn.classList.add('filter-btn-active');

    let filtered = [...originalBusData];
    if (type === 'cheapest') filtered.sort((a, b) => a.price - b.price);
    else if (type === 'fastest') filtered.sort((a, b) => a.durMin - b.durMin);
    else if (type === 'morning') filtered = filtered.filter(bus => bus.time.includes('ص')).sort((a, b) => parseInt(a.time) - parseInt(b.time));

    window.renderBusList(filtered);
};

window.loadBusResults = function () {
    const fromCity = localStorage.getItem('bookingFromCity') || "القاهرة";
    const toCity = localStorage.getItem('bookingToCity') || "الإسكندرية";
    const fromStation = localStorage.getItem('bookingFromStationName') || "محطة رمسيس";
    const toStation = localStorage.getItem('bookingToStationName') || "سيدي جابر";
    const date = localStorage.getItem('bookingDate') || "2026-05-15";

    if (document.getElementById('from-city-display')) document.getElementById('from-city-display').innerText = fromCity;
    if (document.getElementById('from-station-display')) document.getElementById('from-station-display').innerText = fromStation;
    if (document.getElementById('to-city-display')) document.getElementById('to-city-display').innerText = toCity;
    if (document.getElementById('to-station-display')) document.getElementById('to-station-display').innerText = toStation;
    if (document.getElementById('date-display')) document.getElementById('date-display').innerText = date;

    window.renderBusList(originalBusData);
};

// --- تطبيق الحماية على حجز الأتوبيس ---
window.bookBus = function (id) {
    if (!window.checkLoginBeforeBooking()) return; // التحقق من تسجيل الدخول

    const selectedBus = originalBusData.find(b => b.id === id);
    localStorage.setItem('selectedBus', JSON.stringify(selectedBus));
    window.location.href = "/Home/BusTicket";
};

// ==========================================
// دوال الركاب والدفع
// ==========================================
window.generatePassengerForms = function () {
    const container = document.getElementById('passengers-container');
    if (!container) return;
    const count = parseInt(localStorage.getItem('passengerCount')) || 1;
    container.innerHTML = '';

    for (let i = 1; i <= count; i++) {
        const passengerHtml = `
            <div class="bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl shadow-blue-900/5 border border-gray-100 passenger-form-block" data-index="${i}">
                <div class="flex items-center gap-4 mb-10 border-b pb-6">
                    <div class="bg-blue-50 p-3 rounded-2xl text-blue-600">
                        <i data-lucide="user" class="w-8 h-8"></i>
                    </div>
                    <div>
                        <h2 class="text-2xl font-black text-gray-800">بيانات المسافر ${i}</h2>
                        <p class="text-gray-400 font-bold text-sm">يرجى إدخال البيانات الرسمية للمسافر رقم ${i}</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="md:col-span-2 space-y-3">
                        <label class="font-black text-gray-700 text-sm flex items-center gap-2 mr-2">الاسم الكامل (رباعي) <span class="text-red-500">*</span></label>
                        <input type="text" id="userName_${i}" class="passenger-name w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-3xl outline-none focus:border-blue-500 focus:bg-white transition-all font-bold text-lg" placeholder="مثال: محمد أحمد علي حسن">
                        <p id="error-name_${i}" class="error-msg flex items-center gap-1"><i data-lucide="alert-circle" class="w-4 h-4"></i> يرجى إدخال الاسم الرباعي لهذا المسافر</p>
                    </div>

                    <div class="space-y-3">
                        <label class="font-black text-gray-700 text-sm flex items-center gap-2 mr-2">الرقم القومي (14 رقم) <span class="text-red-500">*</span></label>
                        <input type="text" id="nationalId_${i}" inputmode="numeric" maxlength="14" class="passenger-id w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-3xl text-left outline-none focus:border-blue-500 transition-all font-bold text-xl tracking-[4px]" dir="ltr" placeholder="2XXXXXXXXXXXXX">
                        <p id="error-id_${i}" class="error-msg flex items-center gap-1"><i data-lucide="alert-circle" class="w-4 h-4"></i> الرقم القومي يجب أن يكون 14 رقماً</p>
                    </div>

                    <div class="space-y-3">
                        <label class="font-black text-gray-700 text-sm flex items-center gap-2 mr-2">رقم الهاتف <span class="text-red-500">*</span></label>
                        <input type="text" id="userPhone_${i}" inputmode="numeric" maxlength="11" class="passenger-phone w-full bg-gray-50 border-2 border-gray-100 p-5 rounded-3xl text-left outline-none focus:border-blue-500 transition-all font-bold text-xl tracking-[2px]" dir="ltr" placeholder="01XXXXXXXXX">
                        <p id="error-phone_${i}" class="error-msg flex items-center gap-1"><i data-lucide="alert-circle" class="w-4 h-4"></i> أدخل رقم موبايل صحيح (11 رقم)</p>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', passengerHtml);
    }
    if (typeof lucide !== "undefined") lucide.createIcons();

    for (let i = 1; i <= count; i++) {
        window.setupNumericInput(`nationalId_${i}`);
        window.setupNumericInput(`userPhone_${i}`);
    }
    window.setupNumericInput('vfcash-sender');
    window.setupNumericInput('cardNumber');
    window.setupNumericInput('cardCvv');
};

window.updatePaymentUI = function () {
    const paymentElement = document.querySelector('input[name="payment"]:checked');
    if (!paymentElement) return;
    const method = paymentElement.value;

    if (document.getElementById('card-details-form')) document.getElementById('card-details-form').style.display = (method === 'card') ? 'block' : 'none';
    if (document.getElementById('vfcash-info-box')) document.getElementById('vfcash-info-box').style.display = (method === 'vfcash') ? 'block' : 'none';

    const sumPayment = document.getElementById('sum-payment');
    if (sumPayment) {
        sumPayment.innerText = (method === 'card') ? 'بطاقة بنكية' : 'فودافون كاش';
        sumPayment.className = (method === 'card') ? 'text-blue-400 font-black' : 'text-red-400 font-black';
    }
};

window.loadBookingSummary = function () {
    const bookingType = localStorage.getItem('bookingType');
    let from, to;

    if (bookingType === 'train' || bookingType === 'car') {
        from = localStorage.getItem('bookingFromName') || "القاهرة";
        to = localStorage.getItem('bookingToName') || "الإسكندرية";
    } else {
        from = localStorage.getItem('bookingFromCity') || "القاهرة";
        to = localStorage.getItem('bookingToCity') || "الإسكندرية";
    }

    const passengers = localStorage.getItem('passengerCount') || "1";
    const date = localStorage.getItem('bookingDate') || "2026-05-01";
    const isRoundTrip = localStorage.getItem('isRoundTrip') === 'true';
    const returnDate = localStorage.getItem('returnDate');

    if (document.getElementById('sum-route')) {
        if (isRoundTrip) {
            document.getElementById('sum-route').innerText = `${from} ➔ ${to} (ذهاب وعودة)`;
            document.getElementById('sum-date').innerText = `الذهاب: ${date} | العودة: ${returnDate}`;
        } else {
            document.getElementById('sum-route').innerText = `${from} ➔ ${to}`;
            document.getElementById('sum-date').innerText = `التاريخ المختار: ${date}`;
        }
    }

    let totalPrice = 0;
    const selectedBusStr = localStorage.getItem('selectedBus');
    const selectedTrainStr = localStorage.getItem('selectedTrain');

    const numPass = parseInt(passengers) || 1;
    const randomCarriage = Math.floor(Math.random() * 5) + 1;
    const startSeat = Math.floor(Math.random() * 40) + 1;
    let seatsArr = [];
    for (let i = 0; i < numPass; i++) { seatsArr.push(startSeat + i); }

    localStorage.setItem('bookingCarriage', randomCarriage);
    localStorage.setItem('bookingSeats', JSON.stringify(seatsArr));

    if (document.getElementById('sum-passengers')) {
        document.getElementById('sum-passengers').innerText = `${passengers} مسافر`;
    }

    if (bookingType === 'bus' && selectedBusStr) {
        const bus = JSON.parse(selectedBusStr);
        const targetEl = document.getElementById('sum-bus-type') || document.getElementById('sum-train-type');
        if (targetEl) targetEl.innerText = `${bus.name} (#${bus.id})`;

        if (document.getElementById('transport-label')) document.getElementById('transport-label').innerText = 'الأتوبيس:';
        totalPrice = parseInt(bus.price) * parseInt(passengers);

        if (document.getElementById('sum-carriage-container')) document.getElementById('sum-carriage-container').style.display = 'none';

        if (document.getElementById('sum-seat-container')) {
            document.getElementById('sum-seat-container').style.display = 'flex';
            document.getElementById('sum-seat-container').children[0].innerText = seatsArr.length > 1 ? 'أرقام المقاعد:' : 'رقم المقعد:';
        }
        if (document.getElementById('sum-seat')) document.getElementById('sum-seat').innerText = seatsArr.join('، ');

    } else if (bookingType === 'train' && selectedTrainStr) {
        const train = JSON.parse(selectedTrainStr);
        const targetEl = document.getElementById('sum-train-type') || document.getElementById('sum-bus-type');
        if (targetEl) targetEl.innerText = `${train.name} (#${train.id})`;

        if (document.getElementById('transport-label')) document.getElementById('transport-label').innerText = 'القطار:';
        totalPrice = parseInt(train.price) * parseInt(passengers);

        if (document.getElementById('sum-carriage-container')) document.getElementById('sum-carriage-container').style.display = 'flex';
        if (document.getElementById('sum-carriage')) document.getElementById('sum-carriage').innerText = `عربة رقم ${randomCarriage}`;

        if (document.getElementById('sum-seat-container')) {
            document.getElementById('sum-seat-container').style.display = 'flex';
            document.getElementById('sum-seat-container').children[0].innerText = seatsArr.length > 1 ? 'أرقام المقاعد:' : 'رقم المقعد:';
        }
        if (document.getElementById('sum-seat')) document.getElementById('sum-seat').innerText = seatsArr.join('، ');

    } else if (bookingType === 'car') {
        if (document.getElementById('sum-passengers')) document.getElementById('sum-passengers').innerText = `${passengers} مسافر`;
        if (document.getElementById('sum-carriage-container')) document.getElementById('sum-carriage-container').style.display = 'none';
        if (document.getElementById('sum-seat-container')) document.getElementById('sum-seat-container').style.display = 'none';
        if (document.getElementById('transport-label')) document.getElementById('transport-label').innerText = 'السيارة:';
        if (document.getElementById('sum-train-type')) document.getElementById('sum-train-type').innerText = 'ملاكي خاص';
    }

    if (isRoundTrip) totalPrice *= 2;

    if (document.getElementById('sum-price')) document.getElementById('sum-price').innerText = totalPrice.toLocaleString();
};

window.handleReceiptUpload = function (e) {
    const file = e.target.files[0];
    const placeholder = document.getElementById('receipt-placeholder');
    const previewArea = document.getElementById('receipt-preview-area');
    const receiptImg = document.getElementById('receipt-img');
    const statusMsg = document.getElementById('receipt-status-msg');
    const uploadZone = document.getElementById('receipt-upload-zone');

    if (file && placeholder && previewArea) {
        document.getElementById('error-receipt').style.display = 'none';
        uploadZone.classList.remove('input-error');

        const reader = new FileReader();
        reader.onload = function (event) {
            receiptImg.src = event.target.result;
            placeholder.classList.add('hidden');
            previewArea.classList.remove('hidden');

            isReceiptVerified = false;
            statusMsg.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري مطابقة بيانات التحويل...';
            statusMsg.className = 'flex items-center gap-2 font-bold px-4 py-2 rounded-full bg-orange-100 text-orange-600 verifying-pulse';
            uploadZone.classList.add('border-orange-300');
            uploadZone.classList.remove('border-red-300', 'border-emerald-400');

            setTimeout(() => {
                isReceiptVerified = true;
                statusMsg.innerHTML = '<i data-lucide="check-circle-2" class="w-5 h-5"></i> تم التحقق بنجاح';
                statusMsg.className = 'flex items-center gap-2 font-bold px-4 py-2 rounded-full bg-emerald-100 text-emerald-700';
                uploadZone.classList.remove('border-orange-300');
                uploadZone.classList.add('border-emerald-400', 'bg-emerald-50/30');
                if (typeof lucide !== "undefined") lucide.createIcons();
            }, 2500);
        };
        reader.readAsDataURL(file);
    }
};

window.validateInputs = function () {
    let isValid = true;
    const count = parseInt(localStorage.getItem('passengerCount')) || 1;

    for (let i = 1; i <= count; i++) {
        const name = document.getElementById(`userName_${i}`);
        const nid = document.getElementById(`nationalId_${i}`);
        const phone = document.getElementById(`userPhone_${i}`);

        if (name && name.value.trim().split(/\s+/).length < 4) {
            name.classList.add('input-error');
            document.getElementById(`error-name_${i}`).style.display = 'flex';
            isValid = false;
        } else if (name) {
            name.classList.remove('input-error');
            document.getElementById(`error-name_${i}`).style.display = 'none';
        }

        if (nid && nid.value.length !== 14) {
            nid.classList.add('input-error');
            document.getElementById(`error-id_${i}`).style.display = 'flex';
            isValid = false;
        } else if (nid) {
            nid.classList.remove('input-error');
            document.getElementById(`error-id_${i}`).style.display = 'none';
        }

        const phoneRegex = /^01[0125][0-9]{8}$/;
        if (phone && !phoneRegex.test(phone.value)) {
            phone.classList.add('input-error');
            document.getElementById(`error-phone_${i}`).style.display = 'flex';
            isValid = false;
        } else if (phone) {
            phone.classList.remove('input-error');
            document.getElementById(`error-phone_${i}`).style.display = 'none';
        }
    }

    const methodEl = document.querySelector('input[name="payment"]:checked');
    if (methodEl) {
        const method = methodEl.value;
        if (method === 'vfcash') {
            const vfSender = document.getElementById('vfcash-sender');
            if (vfSender && vfSender.value.length !== 11) {
                vfSender.classList.add('input-error');
                document.getElementById('error-vfcash').style.display = 'flex';
                isValid = false;
            } else if (vfSender) {
                vfSender.classList.remove('input-error');
                document.getElementById('error-vfcash').style.display = 'none';
            }

            if (!isReceiptVerified && document.getElementById('receipt-upload-zone')) {
                document.getElementById('receipt-upload-zone').classList.add('input-error');
                document.getElementById('error-receipt').style.display = 'flex';
                isValid = false;
            } else if (document.getElementById('receipt-upload-zone')) {
                document.getElementById('receipt-upload-zone').classList.remove('input-error');
                document.getElementById('error-receipt').style.display = 'none';
            }

        } else if (method === 'card') {
            const cardNum = document.getElementById('cardNumber');
            if (cardNum && cardNum.value.length !== 16) {
                cardNum.classList.add('input-error');
                document.getElementById('error-card').style.display = 'flex';
                isValid = false;
            } else if (cardNum) {
                cardNum.classList.remove('input-error');
                document.getElementById('error-card').style.display = 'none';
            }
        }
    }

    return isValid;
};

window.processFinalStep = function () {
    if (window.validateInputs()) {
        const count = parseInt(localStorage.getItem('passengerCount')) || 1;
        const passengersData = [];

        for (let i = 1; i <= count; i++) {
            passengersData.push({
                name: document.getElementById(`userName_${i}`).value,
                nationalId: document.getElementById(`nationalId_${i}`).value,
                phone: document.getElementById(`userPhone_${i}`).value
            });
        }

        localStorage.setItem('final_passengers_list', JSON.stringify(passengersData));
        localStorage.setItem('final_payment_method', document.querySelector('input[name="payment"]:checked').value);

        if (localStorage.getItem('bookingType') === 'trein') {
            window.location.href = "/Home/Ticket";
        } else {
            window.location.href = "/Home/FinalBusTicket";
        }
    } else {
        const firstError = document.querySelector('.input-error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
};

// ==========================================
// دوال السيارات الملاكي 
// ==========================================
function sortRidesByTime(rides) {
    return rides.sort((a, b) => {
        let parseTime = (t) => {
            let [time, modifier] = t.split(' ');
            let [hours, minutes] = time.split(':');
            if (hours === '12') hours = '00';
            if (modifier === 'م') hours = parseInt(hours, 10) + 12;
            return parseInt(hours, 10) * 60 + parseInt(minutes, 10);
        };
        return parseTime(a.time) - parseTime(b.time);
    });
}

function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) stars += '<i class="fas fa-star text-yellow-400"></i>';
        else if (i - rating <= 0.5) stars += '<i class="fas fa-star-half-alt text-yellow-400"></i>';
        else stars += '<i class="far fa-star text-gray-300"></i>';
    }
    return stars;
}

function renderSeats(total, available) {
    let seatsHtml = '';
    const booked = total - available;
    for (let i = 0; i < available; i++) seatsHtml += '<i class="fas fa-couch seat-icon available text-lg" title="مقعد متاح"></i>';
    for (let i = 0; i < booked; i++) seatsHtml += '<i class="fas fa-user text-gray-300 text-lg" title="محجوز"></i>';
    return seatsHtml;
}

window.renderCarsList = function (basePrice) {
    const carRidesData = [
        { id: 103, driverName: "كريم حسن", phone: "01012345678", rating: 4.5, reviews: 56, driverImage: "https://randomuser.me/api/portraits/men/85.jpg", carModel: "نيسان صني", carColor: "أبيض", carYear: "2019", time: "01:15 م", pricePerSeat: parseInt(basePrice) + 10, totalSeats: 4, availableSeats: 3, notes: "مساحة شنطة كبيرة" },
        { id: 101, driverName: "أحمد محمود", phone: "01123456789", rating: 4.8, reviews: 124, driverImage: "https://randomuser.me/api/portraits/men/32.jpg", carModel: "هيونداي إلنترا", carColor: "فضّي", carYear: "2021", time: "08:30 ص", pricePerSeat: parseInt(basePrice), totalSeats: 4, availableSeats: 2, notes: "ممنوع التدخين - تكييف يعمل" },
        { id: 102, driverName: "مصطفى كمال", phone: "01234567890", rating: 4.9, reviews: 89, driverImage: "https://randomuser.me/api/portraits/men/44.jpg", carModel: "كيا سيراتو", carColor: "أسود", carYear: "2023", time: "10:00 ص", pricePerSeat: parseInt(basePrice) - 5, totalSeats: 3, availableSeats: 1, notes: "رحلة سريعة - لا يوجد توقف" }
    ];

    const container = document.getElementById('cars-list');
    if (!container) return;

    if (document.getElementById('results-count')) document.getElementById('results-count').innerText = carRidesData.length;

    if (carRidesData.length === 0) {
        container.innerHTML = `<div class="text-center py-20 bg-white rounded-3xl border border-gray-100"><i class="fas fa-car-crash text-gray-200 text-6xl mb-4"></i><h3 class="text-xl font-black text-gray-600">لا توجد سيارات متاحة في هذا المسار حالياً</h3></div>`;
        return;
    }

    const sortedRides = sortRidesByTime([...carRidesData]);
    container.innerHTML = `<div class="absolute top-10 bottom-10 right-[39px] md:right-[47px] border-r-2 border-dashed border-gray-300 z-0"></div>`;

    sortedRides.forEach((ride, index) => {
        let priceColorClass = "text-emerald-600";
        let priceIcon = '<i class="fas fa-check-circle text-emerald-500 text-sm ml-1"></i>';

        if (ride.pricePerSeat > parseInt(basePrice)) {
            priceColorClass = "text-orange-500";
            priceIcon = '<i class="fas fa-arrow-up text-orange-400 text-xs ml-1"></i>';
        }

        const card = `
            <div class="flex items-start gap-3 md:gap-6 relative z-10" style="animation: slideUp 0.5s ease-out ${index * 0.15}s forwards; opacity: 0;">
                <div class="flex flex-col items-center shrink-0 pt-6 w-20 md:w-24">
                    <div class="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full border-4 border-red-500 flex items-center justify-center shadow-md z-10 relative">
                        <i class="fas fa-car-side text-red-500 text-xs md:text-sm"></i>
                    </div>
                    <div class="mt-2 bg-red-50 border border-red-100 text-red-700 text-[10px] md:text-xs font-black px-2 py-1 md:px-3 rounded-full whitespace-nowrap shadow-sm">
                        ${ride.time}
                    </div>
                </div>

                <div class="flex-1 bg-white rounded-3xl overflow-hidden car-card shadow-sm border border-gray-100 flex flex-col md:flex-row items-stretch">
                    <div class="p-6 md:w-1/4 bg-gray-50 flex flex-col items-center justify-center text-center border-l border-gray-100">
                        <img src="${ride.driverImage}" alt="${ride.driverName}" class="driver-avatar mb-3">
                        <h4 class="font-black text-gray-800 text-lg">${ride.driverName}</h4>
                        <div class="flex items-center gap-1 text-sm mt-1">
                            <span class="font-bold text-gray-600">${ride.rating}</span>
                            <div class="text-xs">${renderStars(ride.rating)}</div>
                            <span class="text-xs text-gray-400">(${ride.reviews})</span>
                        </div>
                    </div>

                    <div class="p-6 md:w-1/2 flex flex-col justify-center">
                        <div class="flex justify-between items-start mb-4">
                            <div>
                                <h3 class="text-xl font-black text-gray-800 flex items-center gap-2">
                                    <i class="fas fa-car-side text-red-500"></i> ${ride.carModel} <span class="text-sm font-bold text-gray-400">(${ride.carYear})</span>
                                </h3>
                                <p class="text-sm font-bold text-gray-500 mt-1">اللون: ${ride.carColor}</p>
                            </div>
                            <div class="text-left hidden md:block">
                                <p class="text-xs font-black text-gray-400 uppercase mb-1">وقت التحرك</p>
                                <p class="text-xl font-black text-blue-600">${ride.time}</p>
                            </div>
                        </div>
                        
                        <div class="bg-blue-50 p-3 rounded-2xl flex items-center justify-between mt-2">
                            <div class="flex items-center gap-2">
                                <p class="text-xs font-black text-blue-800 uppercase">المقاعد المتاحة:</p>
                                <div class="flex gap-1">${renderSeats(ride.totalSeats, ride.availableSeats)}</div>
                            </div>
                            <div class="text-xs font-bold text-blue-600 flex items-center gap-1">
                                <i class="fas fa-info-circle"></i> ${ride.notes}
                            </div>
                        </div>
                    </div>

                    <div class="p-6 md:w-1/4 flex flex-col items-center justify-center gap-4 bg-white border-r border-dashed border-gray-200">
                        <div class="text-center">
                            <p class="text-xs font-black text-gray-400 uppercase mb-1">عرض السائق</p>
                            <div class="flex items-baseline justify-center gap-1">
                                ${priceIcon}
                                <span class="text-4xl font-black ${priceColorClass}">${ride.pricePerSeat}</span>
                                <span class="text-sm font-black text-gray-400">ج.م</span>
                            </div>
                        </div>
                        <button onclick="window.requestCarRide('${ride.driverName}', '${ride.phone}')" class="w-full bg-black hover:bg-gray-800 text-white font-black py-3 rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2">
                            اقبل العرض <i class="fas fa-check text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', card);
    });
};

window.loadCarBookingData = function () {
    const from = localStorage.getItem('bookingFromName') || "القاهرة";
    const to = localStorage.getItem('bookingToName') || "الإسكندرية";
    const date = localStorage.getItem('bookingDate') || "غير محدد";
    const requestedPrice = localStorage.getItem('bookingPrice') || "104";

    if (document.getElementById('from-display')) document.getElementById('from-display').innerText = from;
    if (document.getElementById('to-display')) document.getElementById('to-display').innerText = to;
    if (document.getElementById('date-display')) document.getElementById('date-display').innerText = `تاريخ السفر: ${date}`;
    if (document.getElementById('requested-price-display')) document.getElementById('requested-price-display').innerText = requestedPrice;

    window.renderCarsList(requestedPrice);
};

// --- تطبيق الحماية على حجز السيارات الملاكي ---
window.requestCarRide = function (driverName, driverPhone) {
    if (!window.checkLoginBeforeBooking()) return; // التحقق من تسجيل الدخول

    const existingModal = document.getElementById('contact-driver-modal');
    if (existingModal) existingModal.remove();

    let waPhone = driverPhone.startsWith('0') ? '2' + driverPhone : driverPhone;

    const modalHtml = `
        <div id="contact-driver-modal" class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm transition-opacity">
            <div class="bg-white p-8 rounded-[2rem] shadow-2xl max-w-md w-full text-center mx-4 transform transition-transform scale-100">
                <div class="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border-4 border-white outline outline-4 outline-emerald-50">
                    <i class="fas fa-check text-4xl"></i>
                </div>
                <h3 class="text-3xl font-black text-gray-800 mb-2">تم قبول العرض!</h3>
                <p class="text-gray-500 mb-6 font-bold text-sm">يمكنك الآن التواصل مباشرة مع الكابتن لتأكيد مكان اللقاء.</p>
                
                <div class="bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-6 flex flex-col items-center justify-center gap-2 shadow-sm">
                    <span class="text-xs font-black text-gray-400 uppercase">الكابتن: ${driverName}</span>
                    <div class="flex items-center gap-3 mt-1">
                        <i class="fas fa-phone-alt text-blue-500"></i>
                        <span class="text-3xl font-black tracking-[3px] text-gray-800" dir="ltr">${driverPhone}</span>
                    </div>
                </div>

                <div class="flex gap-4 mb-4">
                    <a href="tel:${driverPhone}" class="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-200 active:scale-95">
                        <i class="fas fa-phone"></i> اتصال مباشر
                    </a>
                    <a href="https://wa.me/${waPhone}" target="_blank" class="flex-1 bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-black transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-green-200 active:scale-95">
                        <i class="fab fa-whatsapp text-lg"></i> واتساب
                    </a>
                </div>
                <button onclick="document.getElementById('contact-driver-modal').remove()" class="w-full text-gray-400 hover:text-gray-700 font-bold py-3 transition-colors text-sm">
                    إغلاق النافذة
                </button>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
};

// ==========================================
// واجهة السائق
// ==========================================
window.previewVehicleImage = function (event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            const previewContainer = document.getElementById('vehicle-image-preview');
            if (previewContainer) {
                previewContainer.style.backgroundImage = `url(${e.target.result})`;
                previewContainer.innerHTML = '';
            }
            window.triggerToast('تم عرض معاينة صورة السيارة بنجاح');
        }
        reader.readAsDataURL(file);
    }
};

window.openWalletModal = function () {
    const modal = document.getElementById('wallet-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        if (typeof lucide !== "undefined") lucide.createIcons();
    }
};

window.closeWalletModal = function () {
    const modal = document.getElementById('wallet-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
};

window.showPage = function (pageId) {
    document.querySelectorAll('.page-content').forEach(p => p.classList.remove('active'));
    const page = document.getElementById(pageId + '-page');
    if (page) page.classList.add('active');

    document.querySelectorAll('.sidebar-item').forEach(btn => {
        btn.classList.remove('active');
        btn.classList.add('text-gray-400');
    });
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
        event.currentTarget.classList.remove('text-gray-400');
        window.triggerToast(`تم فتح ${event.currentTarget.textContent.trim()}`);
    }
};

window.toggleOnlineStatus = function () {
    const toggle = document.getElementById('status-toggle');
    const text = document.getElementById('status-text');
    const simulateBtn = document.querySelector('button[onclick="window.simulateNewRequest()"]');

    if (toggle && toggle.checked) {
        text.innerText = "متصل";
        text.className = "text-sm font-bold text-emerald-600 w-12 text-center";
        window.triggerToast("أنت الآن متصل ومستعد لاستقبال الطلبات");
        if (simulateBtn) { simulateBtn.disabled = false; simulateBtn.classList.remove('opacity-50', 'cursor-not-allowed'); }
    } else if (toggle) {
        text.innerText = "مشغول";
        text.className = "text-sm font-bold text-gray-400 w-12 text-center";
        window.triggerToast("أنت الآن غير متصل (تم إيقاف استقبال الطلبات)");
        if (simulateBtn) { simulateBtn.disabled = true; simulateBtn.classList.add('opacity-50', 'cursor-not-allowed'); }
    }
};

window.simulateNewRequest = function () {
    const sound = document.getElementById('notification-sound');
    if (sound) {
        sound.volume = 0.5;
        sound.play().catch(e => console.log("Audio play prevented by browser."));
    }

    window.triggerToast("🔔 طلب جديد متاح! أسرع بالقبول");

    const container = document.getElementById('request-container');
    if (!container) return;

    container.innerHTML = `
        <div id="active-card" class="bg-white p-8 rounded-5xl border-2 border-primary shadow-2xl shadow-primary/20 relative group animate-[slideUp_0.5s_ease-out]">
            <div class="absolute top-4 left-4 bg-primary/10 text-primary text-[10px] font-black px-3 py-1 rounded-full animate-pulse">متاح فوراً</div>
            <h3 class="text-2xl font-black mb-6 mt-2">طلب سيارة ملاكي</h3>
            <div class="space-y-4 mb-8">
                <div class="flex items-start gap-4">
                    <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center mt-1"><i data-lucide="circle-dot" class="w-4 h-4 text-primary"></i></div>
                    <div><p class="text-xs font-bold text-gray-400">نقطة الانطلاق (موقع العميل)</p><p class="text-sm font-bold">مول العرب، بوابة ٣</p></div>
                </div>
                <div class="h-6 w-0.5 bg-gray-100 mr-4 border-r-2 border-dotted"></div>
                <div class="flex items-start gap-4">
                    <div class="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center mt-1"><i data-lucide="map-pin" class="w-4 h-4 text-red-500"></i></div>
                    <div><p class="text-xs font-bold text-gray-400">نقطة الوصول</p><p class="text-sm font-bold">ميدان الحصري، ٦ أكتوبر</p></div>
                </div>
            </div>
            <div class="flex items-center justify-between p-4 bg-gray-50 rounded-3xl mb-8">
                <div><p class="text-[10px] font-bold text-gray-400">السعر التقديري</p><p class="text-2xl font-black text-dark">٨٥.٠٠ <span class="text-xs font-normal">ج.م</span></p></div>
                <div class="text-left"><p class="text-[10px] font-bold text-gray-400">المسافة</p><p class="text-xl font-black text-primary">٤.٥ كم</p></div>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <button onclick="window.acceptAction()" class="bg-primary text-white py-4 rounded-2xl font-black hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95">قبول الرحلة</button>
                <button onclick="window.rejectAction()" class="bg-gray-100 text-gray-500 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all">تجاهل</button>
            </div>
        </div>
    `;
    if (typeof lucide !== "undefined") lucide.createIcons();
};

window.resetToEmptyState = function () {
    const container = document.getElementById('request-container');
    if (!container) return;
    container.innerHTML = `
        <div id="empty-state" class="bg-white p-10 rounded-5xl border border-gray-100 flex flex-col items-center justify-center text-center h-full min-h-[400px] animate-[slideUp_0.5s_ease-out]">
            <div class="relative w-24 h-24 mb-6">
                <div class="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                <div class="absolute inset-2 bg-primary/40 rounded-full animate-pulse"></div>
                <div class="absolute inset-4 bg-primary text-white rounded-full flex items-center justify-center z-10 shadow-lg"><i data-lucide="radar" class="w-8 h-8"></i></div>
            </div>
            <h3 class="font-black text-xl mb-2">جاري البحث عن طلبات...</h3>
            <p class="text-gray-400 text-sm">أنت متصل الآن. ستتلقى إشعارات فور توفر رحلات قريبة منك.</p>
            <button onclick="window.simulateNewRequest()" class="mt-8 bg-dark text-white px-6 py-3 rounded-2xl font-bold hover:scale-105 transition-transform flex items-center gap-2 shadow-xl shadow-dark/20">
                <i data-lucide="smartphone-nfc" class="w-4 h-4 text-primary"></i> محاكاة ضغطة "احجز" من العميل
            </button>
        </div>
    `;
    if (typeof lucide !== "undefined") lucide.createIcons();
};

window.acceptAction = function () {
    window.triggerToast("تم قبول الطلب! جاري تجهيز المسار...");
    const activeCard = document.getElementById('active-card');
    if (activeCard) {
        activeCard.classList.add('opacity-50', 'pointer-events-none', 'scale-95');
        setTimeout(() => {
            activeCard.innerHTML = `
                <div class="text-center py-10">
                    <div class="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce"><i data-lucide="check" class="w-8 h-8"></i></div>
                    <h3 class="font-black text-xl italic">أنت الآن في مهمة نشطة!</h3>
                    <p class="text-sm text-gray-400 mt-2">توجه إلى موقع العميل لبدء الرحلة</p>
                    <button onclick="window.resetToEmptyState()" class="mt-6 bg-gray-100 text-gray-600 px-6 py-2 rounded-xl font-bold hover:bg-gray-200 transition-colors text-sm">إنهاء الرحلة (العودة للرادار)</button>
                </div>
            `;
            if (typeof lucide !== "undefined") lucide.createIcons();
            activeCard.classList.remove('opacity-50', 'scale-95');
        }, 600);
    }
};

window.rejectAction = function () {
    window.triggerToast("تم تجاهل الطلب واستئناف البحث");
    window.resetToEmptyState();
};

window.showModal = function () {
    if (document.getElementById('modal')) document.getElementById('modal').classList.remove('hidden');
};
window.hideModal = function () {
    if (document.getElementById('modal')) document.getElementById('modal').classList.add('hidden');
};

// ==========================================
// التذاكر النهائية
// ==========================================
window.loadFinalTickets = function () {
    const passengersListStr = localStorage.getItem('final_passengers_list');
    let passengers = [];
    try { passengers = passengersListStr ? JSON.parse(passengersListStr) : []; } catch (e) { passengers = []; }
    if (passengers.length === 0) passengers.push({ name: "مسافر افتراضي", nationalId: "غير متوفر" });

    const from = localStorage.getItem('bookingFromName') || localStorage.getItem('bookingFromCity') || "محطة القيام";
    const to = localStorage.getItem('bookingToName') || localStorage.getItem('bookingToCity') || "محطة الوصول";
    const date = localStorage.getItem('bookingDate') || "غير محدد";
    const isRoundTrip = localStorage.getItem('isRoundTrip') === 'true';
    const returnDate = localStorage.getItem('returnDate');
    const dateText = isRoundTrip ? `${date} (عودة: ${returnDate})` : date;
    const tripTypeText = isRoundTrip ? 'ذهاب وعودة' : 'ذهاب فقط';

    const bookingType = localStorage.getItem('bookingType');
    const payment = localStorage.getItem('final_payment_method') || "vfcash";

    // سحب رقم العربة من الذاكرة هنا
    const carriageNum = localStorage.getItem('bookingCarriage') || "--";

    const seatsStr = localStorage.getItem('bookingSeats');
    let seatsArr = [];
    try { seatsArr = seatsStr ? JSON.parse(seatsStr) : []; } catch (e) { }

    let tripData = { name: "--", class: "--", id: "---", time: "--:--", arrival: "--:--", price: 0 };
    let iconClass = 'fas fa-ticket-alt text-blue-300';

    if (bookingType === 'train') {
        const trainStr = localStorage.getItem('selectedTrain');
        if (trainStr) try { tripData = JSON.parse(trainStr); iconClass = 'fas fa-train text-blue-300'; } catch (e) { }
    } else {
        const busStr = localStorage.getItem('selectedBus');
        if (busStr) try { tripData = JSON.parse(busStr); iconClass = 'fas fa-bus text-blue-300'; } catch (e) { }
    }

    let ticketPrice = parseInt(tripData.price);
    if (isRoundTrip) ticketPrice *= 2;

    const wrapper = document.getElementById('tickets-wrapper');
    if (!wrapper) return;
    wrapper.innerHTML = '';

    passengers.forEach((passenger, index) => {
        const ticketID = (bookingType === 'train' ? "TRN-" : "BUS-") + Math.floor(100000 + Math.random() * 900000);
        const seatNum = seatsArr[index] || (Math.floor(Math.random() * 40) + 1);

        const ticketHtml = `
            <div class="ticket-card overflow-hidden mb-8">
                <div class="ticket-header-gradient p-6 text-white relative text-right">
                    <div class="flex justify-between items-start relative z-10">
                        <div class="text-right">
                            <p class="text-[9px] font-black uppercase opacity-70 tracking-[0.2em] mb-1 font-mono">Official Boarding Pass</p>
                            <h2 class="text-2xl font-black font-mono tracking-tighter">${ticketID}</h2>
                        </div>
                        <div class="bg-white/10 p-2 rounded-xl border border-white/20 glass-badge">
                            <i class="${iconClass} text-xl"></i>
                        </div>
                    </div>
                </div>

                <div class="p-6 md:p-8 space-y-6 text-right">
                    <div class="grid grid-cols-1 gap-4 border-b border-slate-100 pb-6">
                        <div class="flex items-center gap-3">
                            <i data-lucide="user" class="w-5 h-5 text-blue-600"></i>
                            <div>
                                <p class="text-gray-400 font-bold text-[9px] uppercase tracking-widest">اسم المسافر (${index + 1})</p>
                                <p class="text-lg font-black text-slate-800">${passenger.name}</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-3">
                            <i data-lucide="id-card" class="w-5 h-5 text-slate-500"></i>
                            <div>
                                <p class="text-gray-400 font-bold text-[9px] uppercase tracking-widest">الرقم القومي</p>
                                <p class="text-md font-black text-slate-700 tracking-[1.5px]" dir="ltr">${passenger.nationalId}</p>
                            </div>
                        </div>
                    </div>

                    <div class="bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
                        <div class="flex items-center justify-between gap-4 mb-4">
                            <div class="text-right">
                                <p class="text-gray-400 font-bold text-[9px] uppercase">المغادرة من</p>
                                <p class="font-black text-slate-800 text-sm">${from}</p>
                            </div>
                            <div class="flex-1 flex flex-col items-center">
                                <div class="h-[2px] bg-slate-200 w-full relative">
                                    <i data-lucide="arrow-left" class="w-4 h-4 text-blue-500 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-50 px-1"></i>
                                </div>
                            </div>
                            <div class="text-left">
                                <p class="text-gray-400 font-bold text-[9px] uppercase">الوصول إلى</p>
                                <p class="font-black text-slate-800 text-sm">${to}</p>
                            </div>
                        </div>
                        
                        <div class="flex justify-between items-center bg-white rounded-xl p-3 shadow-sm border border-slate-100">
                            <div class="text-center flex-1">
                                <p class="text-[8px] text-gray-400 font-bold uppercase mb-0.5">وقت التحرك</p>
                                <p class="text-xl font-black text-blue-600">${tripData.time}</p>
                            </div>
                            <div class="text-center border-r border-slate-100 flex-1">
                                <p class="text-[8px] text-gray-400 font-bold uppercase mb-0.5">الوصول المتوقع</p>
                                <p class="text-xl font-black text-blue-600">${tripData.arrival || '--:--'}</p>
                            </div>
                            
                            ${bookingType === 'trein' ? `
                            <div class="text-center border-r border-slate-100 flex-1">
                                <p class="text-[8px] text-gray-400 font-bold uppercase mb-0.5">رقم العربة</p>
                                <p class="text-xl font-black text-purple-600" dir="ltr">${carriageNum}</p>
                            </div>
                            ` : ''}

                            <div class="text-center border-r border-slate-100 flex-1">
                                <p class="text-[8px] text-gray-400 font-bold uppercase mb-0.5">رقم المقعد</p>
                                <p class="text-xl font-black text-emerald-600" dir="ltr">${seatNum}</p>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                            <p class="text-gray-400 font-bold text-[9px] uppercase mb-1 flex items-center gap-1"><i data-lucide="calendar" class="w-3 h-3"></i> التاريخ</p>
                            <p class="font-black text-slate-700 text-sm" style="direction: ltr; display: inline-block;">${dateText}</p>
                        </div>
                        <div class="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 text-left">
                            <p class="text-gray-400 font-bold text-[9px] uppercase mb-1 flex items-center justify-end gap-1">الرحلة <i data-lucide="info" class="w-3 h-3"></i></p>
                            <p class="font-black text-slate-700 text-sm">${tripData.name}</p>
                            <p class="text-[10px] text-gray-500 font-bold mt-1">${tripData.class}</p>
                        </div>
                    </div>

                    <div class="flex justify-between items-center pt-4 border-t border-slate-100">
                        <div class="text-right">
                            <p class="text-gray-400 font-bold text-[9px] uppercase mb-1">الحالة</p>
                            <span class="bg-blue-50 text-blue-700 px-4 py-1 rounded-xl text-[10px] font-black uppercase">مدفوع - ${(payment === 'vfcash') ? 'محفظة' : 'بطاقة'} | ${tripTypeText}</span>
                        </div>
                        <div class="text-left">
                            <p class="text-gray-400 font-bold text-[9px] uppercase mb-0.5 text-left">سعر التذكرة</p>
                            <p class="text-2xl font-black text-blue-600 text-left">${ticketPrice.toLocaleString()} <small class="text-[10px] font-bold">ج.م</small></p>
                        </div>
                    </div>
                </div>

                <div class="ticket-cut-effect"></div>

                <div class="p-8 bg-slate-50/50 text-center space-y-4">
                    <div class="inline-block p-4 bg-white border-2 border-slate-100 rounded-[2rem] shadow-sm mb-2">
                        <div class="w-24 h-24 bg-slate-900 flex items-center justify-center rounded-2xl relative overflow-hidden">
                            <svg class="text-white w-16 h-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                                <rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/>
                                <path d="M12 2v4m4 6h6m-10 4h4m-4 4h4m4-4v4m4-8v8M12 12v2m0 4v2m4-10v2M12 3h.01M3 12h.01M12 16h.01M16 12h.01"/>
                            </svg>
                        </div>
                    </div>
                    <p class="text-[8px] text-slate-400 font-black uppercase tracking-[4px]">QR VALIDATION</p>
                    
                    <button onclick="window.print()" class="individual-print-btn no-print w-full mt-4 bg-white border border-slate-200 text-slate-600 font-bold py-3 rounded-2xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm">
                        <i data-lucide="printer" class="w-4 h-4 text-blue-600"></i>
                        طباعة هذه التذكرة
                    </button>
                </div>
            </div>
        `;
        wrapper.insertAdjacentHTML('beforeend', ticketHtml);
    });

    if (typeof lucide !== "undefined") lucide.createIcons();
};

// ==========================================
// القوائم المنسدلة والبحث التفاعلي والخريطة
// ==========================================
document.addEventListener('click', function (e) {
    if (!e.target.closest('.custom-select-wrapper')) {
        document.querySelectorAll('.custom-dropdown-list').forEach(el => el.classList.add('hidden'));
    }
});

window.toggleCustomDropdown = function (id) {
    const dropdown = document.getElementById(id + '-dropdown');
    if (!dropdown) return;
    const isHidden = dropdown.classList.contains('hidden');
    document.querySelectorAll('.custom-dropdown-list').forEach(el => el.classList.add('hidden'));
    if (isHidden) {
        dropdown.classList.remove('hidden');
        if (document.getElementById(id + '-search')) document.getElementById(id + '-search').focus();
    }
};

window.filterCustomOptions = function (inputId, listId) {
    let filter = document.getElementById(inputId).value.toLowerCase();
    let lis = document.getElementById(listId).getElementsByTagName('li');
    for (let i = 0; i < lis.length; i++) {
        let txtValue = lis[i].textContent || lis[i].innerText;
        lis[i].style.display = (txtValue.toLowerCase().indexOf(filter) > -1) ? "" : "none";
    }
};

window.selectCustomOption = function (targetId, value, text, linkedId) {
    const displayEl = document.getElementById(targetId + '-display');
    displayEl.innerText = text;
    displayEl.classList.remove('text-gray-400');
    displayEl.classList.add('text-gray-800');

    if (displayEl.closest('.custom-select-wrapper')) {
        displayEl.closest('.custom-select-wrapper').classList.remove('bg-red-50', 'border-red-400');
    }

    document.getElementById(targetId + '-value').value = value;
    document.getElementById(targetId + '-dropdown').classList.add('hidden');

    if (linkedId && linkedId !== 'null') {
        let listElement = document.getElementById(linkedId + '-list');
        if (listElement) {
            let lis = listElement.getElementsByTagName('li');
            for (let i = 0; i < lis.length; i++) {
                lis[i].classList.remove('disabled-option');
                if (lis[i].getAttribute('data-value') === value) lis[i].classList.add('disabled-option');
            }
        }
    }
};

function generateListItems(dataArray, targetId, linkedId) {
    return dataArray.map(item => {
        const linkStr = linkedId ? `'${linkedId}'` : 'null';
        return `<li data-value="${item.id}" class="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm font-bold text-gray-700 transition-colors" onclick="window.selectCustomOption('${targetId}', '${item.id}', '${item.name}', ${linkStr})">${item.name}</li>`;
    }).join('');
}

function buildSearchableDropdown(id, placeholder, dataArray, icon, linkedId = null) {
    const listHTML = generateListItems(dataArray, id, linkedId);
    return `
        <div class="custom-select-wrapper relative w-full transition-all rounded-2xl border-2 border-transparent">
            <div class="flex items-center justify-between px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-2xl cursor-pointer hover:border-blue-300 transition-all" onclick="window.toggleCustomDropdown('${id}')">
                <div class="flex items-center gap-3 w-full"><i class="${icon} text-blue-500"></i><span id="${id}-display" class="font-bold text-gray-400 truncate w-full select-none">${placeholder}</span></div>
                <i class="fas fa-chevron-down text-gray-400 text-xs"></i>
            </div>
            <div id="${id}-dropdown" class="custom-dropdown-list hidden absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-50 overflow-hidden">
                <div class="p-2 border-b border-gray-100 sticky top-0 bg-white"><input type="text" id="${id}-search" placeholder="بحث..." class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500 text-sm font-bold" onkeyup="window.filterCustomOptions('${id}-search', '${id}-list')"></div>
                <ul id="${id}-list" class="max-h-52 overflow-y-auto custom-scroll py-1">${listHTML}</ul>
            </div>
            <input type="hidden" id="${id}-value" value="">
        </div>
    `;
}

function buildFusedDropdown(labelRight, labelLeft, idCity, idStation, cities, stations, iconCity, iconStation, linkedStationId = null, linkedCityId = null) {
    const cityListHTML = generateListItems(cities, idCity, linkedCityId);
    const stationListHTML = generateListItems(stations, idStation, linkedStationId);
    return `
        <div class="mb-2">
            <div class="flex justify-between mb-2 px-2">
                <label class="text-xs font-black text-gray-500 w-1/2 text-right">${labelRight}</label>
                <label class="text-xs font-black text-gray-500 w-1/2 text-right pr-2">${labelLeft}</label>
            </div>
            <div class="flex flex-row bg-white border-2 border-gray-100 rounded-full shadow-sm relative group focus-within:border-emerald-400 transition-all">
                <div class="w-1/2 border-l-2 border-gray-100 relative custom-select-wrapper rounded-r-full transition-colors duration-300">
                    <div class="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 rounded-r-full transition-all" onclick="window.toggleCustomDropdown('${idCity}')"><span id="${idCity}-display" class="font-bold text-gray-800 truncate select-none text-sm">اختر المدينة</span><i class="${iconCity} text-gray-600"></i></div>
                    <div id="${idCity}-dropdown" class="custom-dropdown-list hidden absolute top-full right-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden"><div class="p-2 border-b border-gray-100 sticky top-0 bg-white"><input type="text" id="${idCity}-search" placeholder="بحث..." class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-emerald-500 text-sm font-bold" onkeyup="window.filterCustomOptions('${idCity}-search', '${idCity}-list')"></div><ul id="${idCity}-list" class="max-h-48 overflow-y-auto custom-scroll py-1">${cityListHTML}</ul></div>
                    <input type="hidden" id="${idCity}-value" value="">
                </div>
                <div class="w-1/2 relative custom-select-wrapper rounded-l-full transition-colors duration-300">
                    <div class="flex items-center justify-between px-4 py-3 cursor-pointer hover:bg-gray-50 rounded-l-full transition-all" onclick="window.toggleCustomDropdown('${idStation}')"><span id="${idStation}-display" class="font-bold text-gray-800 truncate select-none text-sm">تحديد المحطة الدقيقة</span><i class="${iconStation} text-gray-400 text-xs"></i></div>
                    <div id="${idStation}-dropdown" class="custom-dropdown-list hidden absolute top-full left-0 mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 overflow-hidden"><div class="p-2 border-b border-gray-100 sticky top-0 bg-white"><input type="text" id="${idStation}-search" placeholder="بحث..." class="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-emerald-500 text-sm font-bold" onkeyup="window.filterCustomOptions('${idStation}-search', '${idStation}-list')"></div><ul id="${idStation}-list" class="max-h-48 overflow-y-auto custom-scroll py-1">${stationListHTML}</ul></div>
                    <input type="hidden" id="${idStation}-value" value="">
                </div>
            </div>
        </div>
    `;
}

window.showDefaultHero = function () {
    document.getElementById('search-form-container').classList.add('hidden');
    document.getElementById('start-button-container').classList.remove('hidden');
};

function getStationName(id, dataArray) {
    const station = dataArray.find(s => s.id === id);
    return station ? station.name : id;
}

window.toggleReturnDate = function (mode) {
    const inputName = mode === 'bus' ? 'bus-trip-type' : 'trip-type';
    const isRoundTrip = document.querySelector(`input[name="${inputName}"][value="round-trip"]`).checked;

    const returnContainer = document.getElementById(`${mode}ReturnDateContainer`);
    const gridContainer = document.getElementById(`${mode}GridContainer`);

    if (returnContainer && gridContainer) {
        if (isRoundTrip) {
            returnContainer.classList.remove('hidden');
            gridContainer.classList.remove('md:grid-cols-3');
            gridContainer.classList.add('md:grid-cols-4');
        }
        else {
            returnContainer.classList.add('hidden');
            gridContainer.classList.remove('md:grid-cols-4');
            gridContainer.classList.add('md:grid-cols-3');
        }
    }
};

window.openMap = function (inputId, titleText) {
    currentMapInputId = inputId;
    document.getElementById('map-modal-title').innerText = 'تحديد ' + titleText;
    const modal = document.getElementById('map-modal');
    const content = document.getElementById('map-modal-content');
    modal.classList.remove('hidden');
    setTimeout(() => { modal.classList.remove('opacity-0'); content.classList.remove('scale-95'); }, 10);

    if (!mapInstance && typeof L !== 'undefined') {
        const egyptBounds = L.latLngBounds([21.5, 24.5], [32.0, 37.0]);
        mapInstance = L.map('leaflet-map', { zoomControl: false, maxBounds: egyptBounds, maxBoundsViscosity: 1.0, minZoom: 5 }).setView([30.0444, 31.2357], 15);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(mapInstance);
        L.control.zoom({ position: 'topright' }).addTo(mapInstance);
        mapInstance.on('movestart', () => { document.getElementById('map-pin-label').innerText = 'جاري التحديد...'; document.getElementById('map-address-text').innerText = 'جاري البحث...'; });
        mapInstance.on('moveend', () => { clearTimeout(mapDebounceTimer); document.getElementById('map-pin-label').innerText = 'تم التحديد'; mapDebounceTimer = setTimeout(window.fetchAddressFromCenter, 500); });
    }
    setTimeout(() => { if (mapInstance) mapInstance.invalidateSize(); window.fetchAddressFromCenter(); }, 300);
};

window.closeMap = function () {
    const modal = document.getElementById('map-modal');
    const content = document.getElementById('map-modal-content');
    modal.classList.add('opacity-0'); content.classList.add('scale-95');
    setTimeout(() => { modal.classList.add('hidden'); }, 300);
};

window.fetchAddressFromCenter = function () {
    if (!mapInstance) return;
    const center = mapInstance.getCenter();
    fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${center.lat}&lon=${center.lng}&accept-language=ar`)
        .then(response => response.json())
        .then(data => {
            if (data && data.address) {
                let parts = [];
                if (data.address.road) parts.push(data.address.road);
                if (data.address.suburb) parts.push(data.address.suburb);
                if (data.address.city || data.address.town || data.address.state) parts.push(data.address.city || data.address.town || data.address.state);
                selectedAddress = parts.length > 0 ? parts.join('، ') : data.display_name.split(',').slice(0, 3).join('،');
            } else { selectedAddress = 'موقع غير معروف (' + center.lat.toFixed(4) + ',' + center.lng.toFixed(4) + ')'; }
            document.getElementById('map-address-text').innerText = selectedAddress;
        })
        .catch(err => { selectedAddress = 'موقع محدد على الخريطة'; document.getElementById('map-address-text').innerText = selectedAddress; });
};

window.confirmMapLocation = function () {
    if (currentMapInputId && selectedAddress) document.getElementById(currentMapInputId).value = selectedAddress;
    window.closeMap();
};

window.locateMe = function () {
    if (navigator.geolocation && mapInstance) {
        document.getElementById('map-address-text').innerText = 'جاري تحديد موقعك الجغرافي...';
        navigator.geolocation.getCurrentPosition(position => { mapInstance.setView([position.coords.latitude, position.coords.longitude], 16); }, err => { alert('يرجى السماح بصلاحيات الموقع.'); document.getElementById('map-address-text').innerText = 'فشل تحديد الموقع'; });
    }
};

// --- تطبيق الحماية على البحث عن القطارات ---
window.validateTrainSearch = function () {
    if (!window.checkLoginBeforeBooking()) return; // التحقق من تسجيل الدخول

    const fromVal = document.getElementById('trainFrom-value').value;
    const toVal = document.getElementById('trainTo-value').value;
    const dateInput = document.getElementById('trainDate').value;
    const passengers = document.querySelector('.pass-count').innerText;

    ['trainFrom', 'trainTo'].forEach(id => {
        const el = document.getElementById(id + '-display');
        if (el && el.closest('.custom-select-wrapper')) {
            el.closest('.custom-select-wrapper').classList.remove('bg-red-50', 'border-red-400');
        }
    });

    let hasError = false;
    if (!fromVal) { document.getElementById('trainFrom-display').closest('.custom-select-wrapper').classList.add('bg-red-50', 'border-red-400'); hasError = true; }
    if (!toVal) { document.getElementById('trainTo-display').closest('.custom-select-wrapper').classList.add('bg-red-50', 'border-red-400'); hasError = true; }

    if (hasError) {
        window.showMessage('يرجى تحديد محطة الانطلاق والوصول من القائمة!', '#ef4444');
        return;
    }

    if (fromVal === toVal) { window.showMessage('خطأ: لا يمكن اختيار نفس المحطة للذهاب والعودة!', '#ef4444'); return; }

    const isRoundTrip = document.querySelector('input[name="trip-type"][value="round-trip"]').checked;
    localStorage.setItem('isRoundTrip', isRoundTrip);
    if (isRoundTrip) localStorage.setItem('returnDate', document.getElementById('trainReturnDate').value);
    else localStorage.removeItem('returnDate');

    localStorage.setItem('bookingType', 'Trein');
    localStorage.setItem('bookingFromName', getStationName(fromVal, trainStationsData));
    localStorage.setItem('bookingToName', getStationName(toVal, trainStationsData));
    localStorage.setItem('bookingDate', dateInput);
    localStorage.setItem('passengerCount', passengers);

    window.location.href = '/Home/Trein';
};

// --- تطبيق الحماية على البحث عن الأتوبيسات ---
window.validateBusSearch = function () {
    if (!window.checkLoginBeforeBooking()) return; // التحقق من تسجيل الدخول

    const fromCity = document.getElementById('busFromCity-value').value;
    const toCity = document.getElementById('busToCity-value').value;
    const fromStation = document.getElementById('busFromStation-value').value;
    const toStation = document.getElementById('busToStation-value').value;
    const dateInput = document.getElementById('travelDate').value;
    const passengers = document.getElementById('ticketCountDisp').innerText;

    ['busFromCity', 'busToCity', 'busFromStation', 'busToStation'].forEach(id => {
        const el = document.getElementById(id + '-display');
        if (el && el.closest('.custom-select-wrapper')) {
            el.closest('.custom-select-wrapper').classList.remove('bg-red-50');
        }
    });

    let hasError = false;
    if (!fromCity) { document.getElementById('busFromCity-display').closest('.custom-select-wrapper').classList.add('bg-red-50'); hasError = true; }
    if (!fromStation) { document.getElementById('busFromStation-display').closest('.custom-select-wrapper').classList.add('bg-red-50'); hasError = true; }
    if (!toCity) { document.getElementById('busToCity-display').closest('.custom-select-wrapper').classList.add('bg-red-50'); hasError = true; }
    if (!toStation) { document.getElementById('busToStation-display').closest('.custom-select-wrapper').classList.add('bg-red-50'); hasError = true; }

    if (hasError) {
        window.showMessage('يرجى اختيار المدينة والمحطة!', '#ef4444');
        return;
    }

    if (fromCity === toCity) { window.showMessage('خطأ: لا يمكن اختيار نفس المدينة!', '#ef4444'); return; }
    if (fromStation === toStation) { window.showMessage('خطأ: لا يمكن اختيار نفس المحطة!', '#ef4444'); return; }

    const isRoundTrip = document.querySelector('input[name="bus-trip-type"][value="round-trip"]').checked;
    localStorage.setItem('isRoundTrip', isRoundTrip);
    if (isRoundTrip) localStorage.setItem('returnDate', document.getElementById('busReturnDate').value);
    else localStorage.removeItem('returnDate');

    localStorage.setItem('bookingType', 'bus');
    localStorage.setItem('bookingFromCity', citiesData.find(c => c.id === fromCity)?.name);
    localStorage.setItem('bookingToCity', citiesData.find(c => c.id === toCity)?.name);
    localStorage.setItem('bookingFromStationName', getStationName(fromStation, busStationsData));
    localStorage.setItem('bookingToStationName', getStationName(toStation, busStationsData));
    localStorage.setItem('bookingDate', dateInput);
    localStorage.setItem('passengerCount', passengers);

    window.location.href = '/Home/BusResults';
};

// --- تطبيق الحماية على البحث عن السيارات ---
window.validateCarSearch = function () {
    if (!window.checkLoginBeforeBooking()) return; // التحقق من تسجيل الدخول

    const carFrom = document.getElementById('carFrom').value;
    const carTo = document.getElementById('carTo').value;
    const carDate = document.getElementById('carDate').value;
    const carPrice = document.getElementById('carPrice') ? document.getElementById('carPrice').value : '104';

    if (!carFrom || !carTo) { window.showMessage('يرجى كتابة نقطة الانطلاق ووجهة الوصول!', '#ef4444'); return; }

    localStorage.setItem('bookingType', 'car');
    localStorage.setItem('bookingFromName', carFrom);
    localStorage.setItem('bookingToName', carTo);
    localStorage.setItem('bookingDate', carDate);
    localStorage.setItem('bookingPrice', carPrice);

    window.location.href = '/Home/CarResults';
};

window.updateSearchFields = function (mode) {
    const searchContainer = document.getElementById('search-form-container');
    const startBtn = document.getElementById('start-button-container');
    const dynamicForm = document.getElementById('dynamic-form-content');
    const modeLabel = document.getElementById('current-mode-label');

    if (!searchContainer || !startBtn || !dynamicForm) {
        localStorage.setItem('selectedCategory', mode);
        if (!window.location.href.includes('/Home/Index'))
            window.location.href = '/Home/Index#booking-section';
        return;
    }

    startBtn.classList.add('hidden');
    searchContainer.classList.remove('hidden');

    const element = document.getElementById('booking-section');
    if (element) window.scrollTo({ top: element.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });

    document.querySelectorAll('.card-hover').forEach(card => card.classList.remove('active-tab'));
    const selectedCard = document.getElementById(`card-${mode}`);
    if (selectedCard) selectedCard.classList.add('active-tab');

    const today = new Date().toISOString().split('T')[0];

    if (mode === 'car') {
        modeLabel.className = "bg-red-50 text-red-700 px-6 py-2 rounded-full text-sm font-black flex items-center gap-2";
        modeLabel.innerHTML = `<i class="fas fa-car"></i> طلب رحلة خاصة (ملاكي)`;
        dynamicForm.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch text-right">
                <div class="md:col-span-1 hidden md:flex justify-center"><div class="uber-path-visual"><div class="dot-start"></div><div class="line-dashed"></div><div class="dot-end"></div></div></div>
                <div class="md:col-span-8 space-y-6">
                    <div class="flex flex-col gap-2">
                        <label class="text-sm font-black text-gray-400 mr-2">نقطة الانطلاق</label>
                        <div class="flex items-center bg-[#f9fafb] border-2 border-[#f1f5f9] focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-md rounded-[1.25rem] px-2 py-1.5 transition-all">
                            <div class="px-3"><i class="fas fa-location-dot text-blue-500 text-xl"></i></div>
                            <input id="carFrom" placeholder="أين أنت الآن؟" class="w-full bg-transparent font-bold outline-none text-lg py-2">
                            <button type="button" onclick="window.openMap('carFrom', 'نقطة الانطلاق')" class="bg-blue-50 hover:bg-blue-100 text-blue-600 w-11 h-11 rounded-[1rem] flex flex-shrink-0 items-center justify-center transition-colors cursor-pointer mr-2 shadow-sm border border-blue-100"><i class="fas fa-map-marked-alt text-lg"></i></button>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2">
                        <label class="text-sm font-black text-gray-400 mr-2">وجهة الوصول</label>
                        <div class="flex items-center bg-[#f9fafb] border-2 border-[#f1f5f9] focus-within:border-red-500 focus-within:bg-white focus-within:shadow-md rounded-[1.25rem] px-2 py-1.5 transition-all">
                            <div class="px-3"><i class="fas fa-map-pin text-red-500 text-xl"></i></div>
                            <input id="carTo" placeholder="إلى أين تريد الذهاب؟" class="w-full bg-transparent font-bold outline-none text-lg py-2">
                            <button type="button" onclick="window.openMap('carTo', 'وجهة الوصول')" class="bg-red-50 hover:bg-red-100 text-red-600 w-11 h-11 rounded-[1rem] flex flex-shrink-0 items-center justify-center transition-colors cursor-pointer mr-2 shadow-sm border border-red-100"><i class="fas fa-map-marked-alt text-lg"></i></button>
                        </div>
                    </div>
                </div>
                <div class="md:col-span-3 flex flex-col justify-between gap-4">
                    <div class="flex flex-col gap-2">
                        <label class="text-sm font-black text-gray-400 mr-2">تاريخ السفر</label>
                        <div class="input-group-custom"><i class="fas fa-calendar-day text-orange-500"></i><input type="date" id="carDate" min="${today}" value="${today}" class="w-full bg-transparent font-bold outline-none cursor-pointer"></div>
                    </div>
                    <div class="bg-[#1e1e1e] rounded-[28px] p-6 w-full flex flex-col justify-center shadow-xl border border-[#2e2e2e] my-2">
                        <label class="text-center text-[#9ca3af] text-sm font-bold mb-5 tracking-wide">السعر المقترح للمشوار</label>
                        <div class="flex items-center justify-center w-full gap-4">
                            <button type="button" onclick="let input=document.getElementById('carPrice'); let val=parseInt(input.value||0)-5; if(val<10) val=10; input.value=val;" class="flex-shrink-0 w-[48px] h-[48px] rounded-full bg-[#333333] text-white flex items-center justify-center text-2xl pb-1">−</button>
                            <div class="w-[130px] bg-transparent border-2 border-[#404040] rounded-[20px] flex items-center justify-center px-2 py-2.5" dir="ltr">
                                <span class="text-[#9ca3af] font-black text-[13px] mr-1 mt-0.5">EGP</span>
                                <input type="number" id="carPrice" value="104" min="10" class="bg-transparent text-white text-[24px] font-black text-center w-[55px] outline-none no-spinners p-0" style="-moz-appearance: textfield;">
                            </div>
                            <button type="button" onclick="let input=document.getElementById('carPrice'); input.value=parseInt(input.value||0)+5;" class="flex-shrink-0 w-[48px] h-[48px] rounded-full bg-[#333333] text-white flex items-center justify-center text-2xl pb-1">+</button>
                        </div>
                    </div>
                    <button onclick="window.validateCarSearch()" class="w-full bg-black hover:bg-gray-900 text-white font-black py-4 rounded-[22px] shadow-lg transition-all flex items-center justify-center gap-3 text-xl">اطلب الآن <i class="fas fa-bolt text-yellow-400"></i></button>
                </div>
            </div>`;
    } else if (mode === 'bus') {
        modeLabel.className = "bg-emerald-50 text-emerald-700 px-6 py-2 rounded-full text-sm font-black flex items-center gap-2";
        modeLabel.innerHTML = `<i class="fas fa-bus"></i> تخصيص المسار والمحطات (أتوبيسات)`;
        dynamicForm.innerHTML = `
            <div class="space-y-6 text-right">
                <div class="flex items-center gap-6 justify-center md:justify-start">
                    <label class="flex items-center gap-2 cursor-pointer font-bold text-gray-700"><input type="radio" name="bus-trip-type" value="one-way" checked class="w-5 h-5 accent-emerald-600" onchange="window.toggleReturnDate('bus')"> ذهاب فقط</label>
                    <label class="flex items-center gap-2 cursor-pointer font-bold text-gray-700"><input type="radio" name="bus-trip-type" value="round-trip" class="w-5 h-5 accent-emerald-600" onchange="window.toggleReturnDate('bus')"> ذهاب وعودة </label>
                </div>
                <div class="flex flex-col gap-4">
                    ${buildFusedDropdown('السفر من المدينة', 'السفر من المحطة', 'busFromCity', 'busFromStation', citiesData, busStationsData, 'fas fa-map-marker-alt', 'fas fa-caret-down', 'busToStation', 'busToCity')}
                    ${buildFusedDropdown('وصول الى مدينة', 'وصول الى محطة', 'busToCity', 'busToStation', citiesData, busStationsData, 'fas fa-map-marker-alt', 'fas fa-caret-down', 'busFromStation', 'busFromCity')}
                </div>
                <div id="busGridContainer" class="grid grid-cols-1 md:grid-cols-3 gap-8 items-end mt-4 transition-all">
                    <div class="flex flex-col gap-2">
                        <label class="text-xs font-black text-gray-400 mr-2">تاريخ الذهاب</label>
                        <div class="input-group-custom justify-between border-2 border-gray-100 rounded-2xl bg-gray-50 cursor-pointer" onclick="try{this.querySelector('input[type=date]').showPicker();}catch(e){}">
                            <input type="date" id="travelDate" min="${today}" value="${today}" class="w-full bg-transparent font-bold outline-none cursor-pointer">
                            <i class="fa-solid fa-calendar-days text-gray-400 pointer-events-none"></i>
                        </div>
                    </div>
                    <div id="busReturnDateContainer" class="flex flex-col gap-2 hidden">
                        <label class="text-xs font-black text-gray-400 mr-2">تاريخ العودة</label>
                        <div class="input-group-custom justify-between border-2 border-gray-100 rounded-2xl bg-gray-50 cursor-pointer" onclick="try{this.querySelector('input[type=date]').showPicker();}catch(e){}">
                            <input type="date" id="busReturnDate" min="${today}" value="${today}" class="w-full bg-transparent font-bold outline-none cursor-pointer">
                            <i class="fa-solid fa-calendar-days text-gray-400 pointer-events-none"></i>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2 text-center">
                        <label class="text-xs font-black text-gray-400">عدد التذاكر</label>
                        <div class="flex items-center justify-between bg-gray-50 border-2 border-gray-100 rounded-2xl p-2 px-4">
                            <button type="button" onclick="let s = this.parentNode.querySelector('#ticketCountDisp'); s.innerText = parseInt(s.innerText)+1" class="stepper-btn bg-emerald-500 text-white">+</button>
                            <span id="ticketCountDisp" class="font-black text-xl">1</span>
                            <button type="button" onclick="let s = this.parentNode.querySelector('#ticketCountDisp'); if(parseInt(s.innerText)>1) s.innerText = parseInt(s.innerText)-1" class="stepper-btn bg-emerald-100 text-emerald-600">-</button>
                        </div>
                    </div>
                    <button onclick="window.validateBusSearch()" class="w-full bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-lg flex items-center justify-center gap-3 text-lg transition-all hover:bg-emerald-700">ابحث عن أتوبيس <i class="fas fa-search text-sm"></i></button>
                </div>
            </div>`;
    } else {
        modeLabel.className = "bg-blue-50 text-blue-700 px-6 py-2 rounded-full text-sm font-black flex items-center gap-2";
        modeLabel.innerHTML = `<i class="fas fa-train"></i> حجز قطارات`;
        dynamicForm.innerHTML = `
            <div class="space-y-8 text-right">
                <div class="flex items-center gap-6 justify-center md:justify-start">
                    <label class="flex items-center gap-2 cursor-pointer font-bold text-gray-700"><input type="radio" name="trip-type" value="one-way" checked class="w-5 h-5 accent-blue-600" onchange="window.toggleReturnDate('train')"> ذهاب فقط</label>
                    <label class="flex items-center gap-2 cursor-pointer font-bold text-gray-700"><input type="radio" name="trip-type" value="round-trip" class="w-5 h-5 accent-blue-600" onchange="window.toggleReturnDate('train')"> ذهاب وعودة </label>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div class="flex flex-col gap-2"><label class="text-xs font-black text-gray-400 mr-2">من المحطة</label>${buildSearchableDropdown('trainFrom', 'اختر محطة الانطلاق...', trainStationsData, 'fas fa-train', 'trainTo')}</div>
                    <div class="flex flex-col gap-2"><label class="text-xs font-black text-gray-400 mr-2">إلى المحطة</label>${buildSearchableDropdown('trainTo', 'اختر محطة الوصول...', trainStationsData, 'fas fa-map-pin', 'trainFrom')}</div>
                </div>
                <div id="trainGridContainer" class="grid grid-cols-1 md:grid-cols-3 gap-8 items-end transition-all">
                    <div class="flex flex-col gap-2">
                        <label class="text-xs font-black text-gray-400 mr-2">تاريخ الذهاب</label>
                        <div class="input-group-custom justify-between border-2 border-gray-100 rounded-2xl bg-gray-50 cursor-pointer" onclick="try{this.querySelector('input[type=date]').showPicker();}catch(e){}">
                            <input type="date" id="trainDate" min="${today}" value="${today}" class="w-full bg-transparent font-bold outline-none cursor-pointer">
                            <i class="fas fa-calendar-alt text-gray-400 pointer-events-none"></i>
                        </div>
                    </div>
                    <div id="trainReturnDateContainer" class="flex flex-col gap-2 hidden">
                        <label class="text-xs font-black text-gray-400 mr-2">تاريخ العودة</label>
                        <div class="input-group-custom justify-between border-2 border-gray-100 rounded-2xl bg-gray-50 cursor-pointer" onclick="try{this.querySelector('input[type=date]').showPicker();}catch(e){}">
                            <input type="date" id="trainReturnDate" min="${today}" value="${today}" class="w-full bg-transparent font-bold outline-none cursor-pointer">
                            <i class="fas fa-calendar-alt text-gray-400 pointer-events-none"></i>
                        </div>
                    </div>
                    <div class="flex flex-col gap-2 text-center">
                        <label class="text-xs font-black text-gray-400">عدد المسافرين</label>
                        <div class="flex items-center justify-between bg-gray-50 border-2 border-gray-100 rounded-2xl p-2 px-4">
                            <button type="button" onclick="let s = this.parentNode.querySelector('.pass-count'); s.innerText = parseInt(s.innerText)+1" class="stepper-btn bg-blue-500 text-white">+</button>
                            <span class="pass-count font-black text-xl">1</span>
                            <button type="button" onclick="let s = this.parentNode.querySelector('.pass-count'); if(parseInt(s.innerText)>1) s.innerText = parseInt(s.innerText)-1" class="stepper-btn bg-blue-100 text-blue-600">-</button>
                        </div>
                    </div>
                    <button type="button" onclick="window.validateTrainSearch()" class="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-lg flex items-center justify-center gap-3 text-lg hover:bg-blue-700 transition-all">أعرض الرحلات <i class="fas fa-search text-sm"></i></button>
                </div>
            </div>`;
    }
};

// --- تطبيق الحماية على حجز تذكرة القطار من النتائج ---
window.selectTrain = function (trainId) {
    if (!window.checkLoginBeforeBooking()) return; // التحقق من تسجيل الدخول

    const train = window.allTrainsData.find(t => t.id === trainId);
    localStorage.setItem('selectedTrain', JSON.stringify(train));
    document.body.style.opacity = "0.5";
    setTimeout(() => { window.location.href = "/Home/Payment"; }, 400);
};

window.renderTrainList = function () {
    let rawFrom = localStorage.getItem('bookingFromName') || localStorage.getItem('searchFrom') || "القاهرة";
    let rawTo = localStorage.getItem('bookingToName') || localStorage.getItem('searchTo') || "الإسكندرية";
    let date = localStorage.getItem('bookingDate') || "غير محدد";

    if (document.getElementById('routeDisplay')) {
        document.getElementById('routeDisplay').innerHTML = `<span>${rawFrom}</span><i class="fas fa-long-arrow-alt-left" style="margin: 0 10px; color: #94a3b8;"></i><span>${rawTo}</span>`;
    }
    if (document.getElementById('subTitleDisplay')) document.getElementById('subTitleDisplay').innerText = `تاريخ السفر المختار: ${date}`;

    let fromCity = rawFrom.split('(')[0].trim();
    let toCity = rawTo.split('(')[0].trim();
    const container = document.getElementById('trainsList');
    if (!container) return;
    container.innerHTML = "";

    window.allTrainsData.forEach((t, index) => {
        container.innerHTML += `
            <div class="ticket" style="animation-delay: ${0.1 * index}s">
                <div class="ticket-info">
                    <div class="ticket-header">
                        <span class="train-type ${t.type}">${t.name}</span>
                        <span style="color:#64748b; font-weight:700;">قطار رقم ${t.id}</span>
                    </div>
                    <div class="ticket-route">
                        <div class="station"><span class="time">${t.time}</span><span class="city">${fromCity}</span></div>
                        <div class="duration-ui"><div class="line"></div><span class="icon"><i class="fas fa-train"></i></span><span style="font-size:11px; color:#94a3b8; font-weight:800; background: white; padding: 2px 10px; border-radius: 10px; margin-top: 5px; border: 1px solid #e2e8f0;">${t.duration}</span></div>
                        <div class="station"><span class="time">${t.arrival}</span><span class="city">${toCity}</span></div>
                    </div>
                </div>
                <div class="ticket-divider"></div>
                <div class="ticket-action">
                    <span style="font-size:0.9rem; color:#64748b; font-weight:700">سعر التذكرة</span>
                    <div class="total-p">${t.price} <small style=\"font-size:1.2rem\">ج.م</small></div>
                    <button class="book-btn" onclick="window.selectTrain('${t.id}')">احجز الآن <i class="fas fa-ticket-alt mr-2"></i></button>
                </div>
            </div>
        `;
    });
};

// ==========================================
// أكواد التشغيل عند اكتمال تحميل الصفحة (Global Listeners)
// ==========================================
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.setAttribute('target', '_self');
    });

    if (typeof lucide !== "undefined") lucide.createIcons();

    // حل ذكي: استخدام SessionStorage لتخزين الخدمة المطلوبة عند التنقل
    if (window.location.hash === '#booking-section' && sessionStorage.getItem('targetService')) {
        const service = sessionStorage.getItem('targetService');
        if (typeof updateSearchFields === 'function') {
            updateSearchFields(service);
        }
        sessionStorage.removeItem('targetService');
    }

    const params = new URLSearchParams(window.location.search);
    const accountType = params.get('type');
    const form = document.getElementById('forgotForm');
    const otpModal = document.getElementById('otpModal');
    const verifyBtn = document.getElementById('verifyBtn');
    const otpInputs = document.querySelectorAll('.otp-input');

    function performVerification() {
        alert('تم التحقق بنجاح');
        if (accountType === 'user') { window.location.href = '/Home/Login'; }
        else if (accountType === 'driver') { window.location.href = '/Home/DriverRegister'; }
        else { window.location.href = '/Home/Login'; }
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
            btn.disabled = true;
            setTimeout(() => {
                if (otpModal) {
                    otpModal.classList.remove('hidden');
                    otpModal.classList.add('flex');
                }
                btn.innerHTML = 'إرسال رمز التحقق';
                btn.disabled = false;
                if (otpInputs.length > 0) otpInputs[0].focus();
            }, 1500);
        });
    }

    if (verifyBtn) {
        verifyBtn.addEventListener('click', performVerification);
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && otpModal && !otpModal.classList.contains('hidden')) {
            performVerification();
        }
    });

    if (otpInputs) {
        otpInputs.forEach((input, index) => {
            input.addEventListener('input', () => {
                if (input.value.length === 1 && index < otpInputs.length - 1) otpInputs[index + 1].focus();
            });
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && input.value === '' && index > 0) otpInputs[index - 1].focus();
            });
        });
    }
});