// --- 1. نظام الترجمة الشامل لجميع صفحات الموقع وكل حرف فيه ---
const translations = {
    ar: {
        navHome: "الرئيسية",
        navStore: "المتجر",
        navRules: "القوانين",
        navVote: "التصويت",
        navStatus: "حالة السيرفر",
        navSupport: "الدعم الفني",
        welcomeTitle: "شبكة MineCore Official Web",
        descText: "سيرفر ماينكرافت بتجربة نظيفة، مجتمع محترم، ولعب بدون صداع.",
        ipLabel: "عنوان الدخول السريع",
        copyBtn: "نسخ",
        statusProj: "حالة المشروع",
        devState: "قيد التطوير والتجهيز",
        statusShow: "حالة الظهور",
        secretProj: "مشروع مجهول / سري",
        releaseDate: "موعد الافتتاح",
        soonText: "قريباً جداً",
        modesTitle: "لماذا تميزنا عن البقية؟",
        survivalMode: "Survival",
        discordTitle: "تابع كواليس التطوير في ديسكورد",
        discordDesc: "كن أول من يعلم بموعد الإطلاق الرسمي وتفاصيل المشروع المجهولة.",
        discordBtn: "انضم الآن",
        footerRights: "جميع الحقوق محفوظة © 2026 - MineCore Official Web. غير مرتبط بـ Mojang أو Microsoft.",
        // ترجمات إضافية للصفحات الأخرى (المتجر، القوانين، التصويت، الدعم، إلخ)
        storeTitle: "متجر الشبكة",
        storeDesc: "احصل على رتب مميزة وأدوات تساعدك في التطوير.",
        rulesTitle: "قوانين السيرفر",
        rulesDesc: "يرجى الالتزام بالقوانين لضمان تجربة ممتعة للجميع.",
        voteTitle: "تصويت للسيرفر",
        voteDesc: "صوت لنا يومياً واحصل على مكافآت داخل اللعبة.",
        statusTitle: "حالة السيرفر المباشرة",
        statusDesc: "راقب حالة السيرفر والاتصال لحظة بلحظة.",
        supportTitle: "الدعم الفني",
        supportDesc: "تواصل معنا في حال تواجه أي مشكلة."
    },
    en: {
        navHome: "Home",
        navStore: "Store",
        navRules: "Rules",
        navVote: "Vote",
        navStatus: "Server Status",
        navSupport: "Support",
        welcomeTitle: "MineCore Official Web Network",
        descText: "A Minecraft server with a clean experience, respectful community, and lag-free gameplay.",
        ipLabel: "Quick Join IP",
        copyBtn: "Copy",
        statusProj: "Project Status",
        devState: "In Development",
        statusShow: "Visibility",
        secretProj: "Confidential Project",
        releaseDate: "Release Date",
        soonText: "Coming Soon",
        modesTitle: "Why Choose Us?",
        survivalMode: "Survival",
        discordTitle: "Follow Development on Discord",
        discordDesc: "Be the first to know the official release date and secret project details.",
        discordBtn: "Join Now",
        footerRights: "All rights reserved © 2026 - MineCore Official Web. Not affiliated with Mojang or Microsoft.",
        storeTitle: "Network Store",
        storeDesc: "Get special ranks and items to help you progress.",
        rulesTitle: "Server Rules",
        rulesDesc: "Please follow the rules to ensure a fun experience for everyone.",
        voteTitle: "Vote for Server",
        voteDesc: "Vote for us daily and get in-game rewards.",
        statusTitle: "Live Server Status",
        statusDesc: "Monitor server status and connection in real-time.",
        supportTitle: "Technical Support",
        supportDesc: "Contact us if you encounter any issues."
    },
    fr: {
        navHome: "Accueil",
        navStore: "Boutique",
        navRules: "Règlement",
        navVote: "Voter",
        navStatus: "Statut",
        navSupport: "Support",
        welcomeTitle: "Réseau MineCore Official Web",
        descText: "Un serveur Minecraft avec une expérience propre et une communauté respectueuse.",
        ipLabel: "IP de connexion rapide",
        copyBtn: "Copier",
        statusProj: "État du projet",
        devState: "En développement",
        statusShow: "Visibilité",
        secretProj: "Projet Secret",
        releaseDate: "Lancement",
        soonText: "Bientôt",
        modesTitle: "Pourquoi nous choisir?",
        survivalMode: "Survival",
        discordTitle: "Suivez le développement sur Discord",
        discordDesc: "Soyez les premiers informés de la date de sortie officielle.",
        discordBtn: "Rejoindre",
        footerRights: "Tous droits réservés © 2026 - MineCore Official Web. Non affilié à Mojang ou Microsoft.",
        storeTitle: "Boutique du Réseau",
        storeDesc: "Obtenez des grades et des objets spéciaux.",
        rulesTitle: "Règlement du Serveur",
        rulesDesc: "Veuillez respecter les règles pour garantir une bonne expérience.",
        voteTitle: "Voter pour le Serveur",
        voteDesc: "Votez pour nous chaque jour et obtenez des récompenses.",
        statusTitle: "Statut en Direct",
        statusDesc: "Surveillez l'état du serveur en temps réel.",
        supportTitle: "Support Technique",
        supportDesc: "Contactez-nous en cas de problème."
    },
    de: {
        navHome: "Startseite",
        navStore: "Shop",
        navRules: "Regeln",
        navVote: "Voten",
        navStatus: "Server-Status",
        navSupport: "Support",
        welcomeTitle: "MineCore Official Web Netzwerk",
        descText: "Ein Minecraft-Server mit einem sauberen Erlebnis.",
        ipLabel: "Schnellbeitritt-IP",
        copyBtn: "Kopieren",
        statusProj: "Projektstatus",
        devState: "In Entwicklung",
        statusShow: "Sichtbarkeit",
        secretProj: "Geheimes Projekt",
        releaseDate: "Veröffentlichung",
        soonText: "Demnächst",
        modesTitle: "Warum uns wählen?",
        survivalMode: "Survival",
        discordTitle: "Verfolge die Entwicklung auf Discord",
        discordDesc: "Erfahre als Erster das offizielle Veröffentlichungsdatum.",
        discordBtn: "Beitreten",
        footerRights: "Alle Rechte vorbehalten © 2026 - MineCore Official Web. Nicht mit Mojang oder Microsoft verbunden.",
        storeTitle: "Netzwerk-Shop",
        storeDesc: "Erhalte spezielle Ränge und Gegenstände.",
        rulesTitle: "Serverregeln",
        rulesDesc: "Bittefolge den Regeln für ein gutes Spielerlebnis.",
        voteTitle: "Für Server Voten",
        voteDesc: "Vote täglich und erhalte Belohnungen im Spiel.",
        statusTitle: "Live Server-Status",
        statusDesc: "Überwache den Server-Status in Echtzeit.",
        supportTitle: "Technischer Support",
        supportDesc: "Kontaktiere uns bei Problemen."
    },
    tr: {
        navHome: "Ana Sayfa",
        navStore: "Mağaza",
        navRules: "Kurallar",
        navVote: "Oy Ver",
        navStatus: "Sunucu Durumu",
        navSupport: "Destek",
        welcomeTitle: "MineCore Official Web Ağı",
        descText: "Temiz bir deneyime ve saygın bir topluluğa sahip bir Minecraft sunucusu.",
        ipLabel: "Hızlı Giriş IP",
        copyBtn: "Kopyala",
        statusProj: "Proje Durumu",
        devState: "Geliştiriliyor",
        statusShow: "Görünürlük",
        secretProj: "Gizli Proje",
        releaseDate: "Açılış Tarihi",
        soonText: "Çok Yakında",
        modesTitle: "Neden Biz?",
        survivalMode: "Survival",
        discordTitle: "Gelişmeleri Discord'da Takip Edin",
        discordDesc: "Resmi çıkış tarihini ilk öğrenen siz olun.",
        discordBtn: "Katıl",
        footerRights: "Tüm hakları saklıdır © 2026 - MineCore Official Web. Mojang veya Microsoft ile bağlantısı yoktur.",
        storeTitle: "Ağ Mağazası",
        storeDesc: "Özel rütbeler ve eşyalar edinin.",
        rulesTitle: "Sunucu Kuralları",
        rulesDesc: "Herkes için keyifli bir deneyim adına kurallara uyun.",
        voteTitle: "Sunucuya Oy Ver",
        voteDesc: "Her gün oy verin ve oyun içi ödüller kazanın.",
        statusTitle: "Canlı Sunucu Durumu",
        statusDesc: "Sunucu durumunu anlık olarak takip edin.",
        supportTitle: "Teknik Destek",
        supportDesc: "Bir sorunla karşılaşırsanız bize ulaşın."
    }
};

function changeLanguage(lang) {
    localStorage.setItem('minecore_lang', lang);
    const t = translations[lang] || translations['ar'];
    
    // فحص وتحديث كل عنصر يحمل خاصية الترجمة في كل نوافذ الموقع بلا استثناء
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (t[key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = t[key];
            } else {
                element.innerHTML = t[key];
            }
        }
    });

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
}

// --- 2. إدارة الإعدادات والأداء ---
let effectsEnabled = localStorage.getItem('minecore_effects') !== 'false';
let currentEffectColor = localStorage.getItem('minecore_color') || '#ffd700';

function toggleSettingsMenu(event) {
    event.stopPropagation();
    let menu = document.getElementById('settings-dropdown-menu');
    if (menu) {
        menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    }
}

window.addEventListener('click', () => {
    let menu = document.getElementById('settings-dropdown-menu');
    if (menu) menu.style.display = 'none';
});

function setEffectColor(color) {
    currentEffectColor = color;
    localStorage.setItem('minecore_color', color);
}

function toggleEffectsMaster() {
    effectsEnabled = !effectsEnabled;
    localStorage.setItem('minecore_effects', effectsEnabled);
    updateEffectsUI();
}

function updateEffectsUI() {
    const canvas = document.getElementById('bg');
    if (canvas) {
        canvas.style.display = effectsEnabled ? 'block' : 'none';
    }
    const statusText = document.getElementById('effects-status-text');
    if (statusText) {
        statusText.innerText = effectsEnabled ? 'المؤثرات: مفعلة' : 'المؤثرات: مطفأة';
    }
}

// --- 3. نظام الخلفية (أحجام مختلفة صغيرة، متوسطة، كبيرة + حركة عشوائية فضائية RNG) ---
const canvas = document.getElementById('bg');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class SpaceMinecraftSquare {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            
            // توزيع عشوائي دقيق للأحجام: صغيرة (6-14)، متوسطة (15-25)، كبيرة (26-40)
            const sizeRand = Math.random();
            if (sizeRand < 0.5) {
                this.size = Math.random() * 8 + 6;     // صغيرة
            } else if (sizeRand < 0.85) {
                this.size = Math.random() * 10 + 15;   // متوسطة
            } else {
                this.size = Math.random() * 15 + 26;   // كبيرة
            }

            // حركة عشوائية فضائية (RNG Drift & Velocity)
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            
            this.rotation = Math.random() * 360;
            this.rotSpeed = (Math.random() - 0.5) * 0.6; // سرعة دوران عشوائية لكل مربع
            
            this.alpha = Math.random() * 0.4 + 0.25; // شفافية متفاوتة
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotSpeed;

            // الارتداد أو الظهور من الطرف الآخر بطريقة فضائية سلسة
            if (this.x > canvas.width + 50) this.x = -50;
            if (this.x < -50) this.x = canvas.width + 50;
            if (this.y > canvas.height + 50) this.y = -50;
            if (this.y < -50) this.y = canvas.height + 50;
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.alpha;
            ctx.fillStyle = currentEffectColor;
            
            // تأثير التوهج الضبابي الجذاب (Glow)
            if (effectsEnabled) {
                ctx.shadowBlur = this.size > 20 ? 15 : 8;
                ctx.shadowColor = currentEffectColor;
            }

            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = 30; // عدد مثالي يملأ الشاشة بمزيج الصغير والكبير
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new SpaceMinecraftSquare());
        }
    }
    initParticles();

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (effectsEnabled) {
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();
}

// --- التهيئة التلقائية وحقن القائمة في جميع الصفحات ---
window.addEventListener('DOMContentLoaded', () => {
    updateEffectsUI();
    const savedLang = localStorage.getItem('minecore_lang') || 'ar';
    
    const selectElem = document.getElementById('languageSelect');
    if(selectElem) {
        selectElem.value = savedLang;
        selectElem.onchange = (e) => changeLanguage(e.target.value);
    }
    
    changeLanguage(savedLang);

    // حقن زر الإعدادات وقائمة التحكم بالخلفية واللون في شريط التنقل (Navbar) لكل النوافذ
    const navWrapper = document.querySelector('.nav-wrapper');
    if (navWrapper && !document.getElementById('settings-container')) {
        const container = document.createElement('div');
        container.id = 'settings-container';
        container.style.cssText = 'position: relative; display: inline-block; margin-right: 10px;';
        
        container.innerHTML = `
            <button class="btn" onclick="toggleSettingsMenu(event)" style="padding: 6px 12px; font-size: 0.8rem; background: rgba(255,215,0,0.2); border: 1px solid #ffd700; color: #ffd700; cursor: pointer; border-radius: 6px;">
                <i class="fas fa-cog"></i> الإعدادات
            </button>
            <div id="settings-dropdown-menu" onclick="event.stopPropagation()" style="display: none; position: absolute; top: 38px; left: 0; background: rgba(15,18,35,0.95); border: 1px solid #ffd700; border-radius: 8px; padding: 12px; width: 210px; box-shadow: 0 5px 15px rgba(0,0,0,0.5); z-index: 1000; text-align: right;">
                <p style="color: #ffd700; font-size: 0.85rem; margin-bottom: 8px; font-weight: bold;">🎨 لون المؤثرات:</p>
                <div style="display: flex; gap: 8px; margin-bottom: 12px;">
                    <span onclick="setEffectColor('#ffd700')" style="width: 22px; height: 22px; background: #ffd700; display: inline-block; border-radius: 4px; cursor: pointer;" title="أصفر"></span>
                    <span onclick="setEffectColor('#00ff9c')" style="width: 22px; height: 22px; background: #00ff9c; display: inline-block; border-radius: 4px; cursor: pointer;" title="أخضر"></span>
                    <span onclick="setEffectColor('#ff4757')" style="width: 22px; height: 22px; background: #ff4757; display: inline-block; border-radius: 4px; cursor: pointer;" title="أحمر"></span>
                    <span onclick="setEffectColor('#3742fa')" style="width: 22px; height: 22px; background: #3742fa; display: inline-block; border-radius: 4px; cursor: pointer;" title="أزرق"></span>
                </div>
                <button onclick="toggleEffectsMaster()" id="effects-status-text" class="btn" style="width: 100%; padding: 6px; font-size: 0.8rem; background: rgba(255,255,255,0.1); border: 1px solid #aaa; color: #fff; cursor: pointer; border-radius: 4px;">
                    المؤثرات: مفعلة
                </button>
            </div>
        `;
        navWrapper.appendChild(container);
    }
});