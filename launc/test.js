
/* ================= BUILD DATA ================= */

/*
purchase:
  purchased       - куплена, но не скачана
  discounted      - не куплена, есть скидка
  available       - не куплена, без скидки
  active          - скачана, подписка активна
  expired         - скачана, подписка истекла
*/

const builds = [

    {
        id: 1,
        name: "Dream SMP",
        author: "NotchLive",

        description:
            "Огромный мир приключений, строительства и выживания вместе с другими игроками.",

        version: "Minecraft 1.21.4",
        core: "Fabric",
        type: "Survival",

        purchase: "active",

        price: 199,
        oldPrice: 199,
        discount: 0,

        duration: "24 ч.",
        total: "156 ч.",
        lastPlayed: "Вчера",
        mods: 47,

        expiry: "26.12.2026",

        serverOnline: true,

        images: [
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900",
            "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600",
            "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
        ],

        friends: [
            { name: "Alex", img: 11, date: "Сегодня" },
            { name: "Steve", img: 12, date: "Вчера" },
            { name: "Max", img: 13, date: "2 дня назад" }
        ]
    },

    {
        id: 2,
        name: "SkyBlock",
        author: "Alex",

        description:
            "Начни с маленького острова и построй собственную империю в небесах.",

        version: "Minecraft 1.20.1",
        core: "Forge",
        type: "SkyBlock",

        purchase: "purchased",

        price: 199,
        oldPrice: 199,
        discount: 0,

        duration: "12 ч.",
        total: "83 ч.",
        lastPlayed: "3 дня назад",
        mods: 63,

        expiry: "",

        serverOnline: true,

        images: [
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
            "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600"
        ],

        friends: [
            { name: "Alex", img: 11, date: "Вчера" },
            { name: "Max", img: 13, date: "Неделю назад" }
        ]
    },

    {
        id: 3,
        name: "CyberCraft",
        author: "Cyber",

        description:
            "Футуристический мир, технологии, магия и совершенно новые возможности.",

        version: "Minecraft 1.21.1",
        core: "NeoForge",
        type: "RPG",

        purchase: "discounted",

        price: 139,
        oldPrice: 199,
        discount: 30,

        duration: "0 ч.",
        total: "0 ч.",
        lastPlayed: "Не запускалась",
        mods: 85,

        expiry: "",

        serverOnline: true,

        images: [
            "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900",
            "https://images.unsplash.com/photo-1511497584788-876760111969?w=600",
            "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=600"
        ],

        friends: [
            { name: "Steve", img: 12, date: "Вчера" }
        ]
    },

    {
        id: 4,
        name: "Medieval World",
        author: "Knight",

        description:
            "Средневековое выживание с замками, деревнями и опасными приключениями.",

        version: "Minecraft 1.19.2",
        core: "Forge",
        type: "Adventure",

        purchase: "available",

        price: 249,
        oldPrice: 249,
        discount: 0,

        duration: "0 ч.",
        total: "0 ч.",
        lastPlayed: "Не запускалась",
        mods: 112,

        expiry: "",

        serverOnline: true,

        images: [
            "https://images.unsplash.com/photo-1511497584788-876760111969?w=900",
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
            "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600"
        ],

        friends: []
    },

    {
        id: 5,
        name: "Old Survival",
        author: "Steve",

        description:
            "Классическое выживание с друзьями и атмосферой старого Minecraft.",

        version: "Minecraft 1.16.5",
        core: "Vanilla",
        type: "Survival",

        purchase: "expired",

        price: 199,
        oldPrice: 199,
        discount: 0,

        duration: "45 ч.",
        total: "210 ч.",
        lastPlayed: "Месяц назад",
        mods: 12,

        expiry: "Истекла",

        serverOnline: true,

        images: [
            "https://images.unsplash.com/photo-1448375240586-882707db888b?w=900",
            "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
            "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=600"
        ],

        friends: [
            { name: "Max", img: 13, date: "Месяц назад" }
        ]
    }

];


/* ================= SELECTED BUILD ================= */

let selectedBuildId = 1;

const featured = document.getElementById("featured");

const mainAction = document.getElementById("mainAction");

function getSelectedBuild() {
    return builds.find(build => build.id === selectedBuildId);
}


/* ================= ACTION BUTTON ================= */

function renderAction(build) {

    const extra = document.getElementById("actionExtra");
    const description = document.getElementById("actionDescription");

    extra.innerHTML = "";

    mainAction.className = "main-action";
    mainAction.onclick = null;

    switch (build.purchase) {

        case "purchased":

            mainAction.textContent = "↓ УСТАНОВИТЬ";
            mainAction.classList.add("blue");

            description.textContent =
                "Покупка совершена. Сборка готова к установке.";

            mainAction.onclick = () => {
                alert("Начинается установка " + build.name);
            };

            break;


        case "available":

            mainAction.textContent =
                "КУПИТЬ · " + build.price + " ₽";

            description.textContent =
                "Получи доступ к серверу и игровой сборке.";

            mainAction.onclick = () => {
                alert("Покупка " + build.name);
            };

            break;


        case "discounted":

            mainAction.textContent = "КУПИТЬ";

            extra.innerHTML = `
                <div class="price-info">

                    <span class="old-price">
                        ${build.oldPrice} ₽
                    </span>

                    <span class="new-price">
                        ${build.price} ₽ / месяц
                    </span>

                    <span class="discount-label">
                        -${build.discount}%
                    </span>

                </div>
            `;

            description.textContent =
                "Специальная цена на доступ к серверу.";

            mainAction.onclick = () => {
                alert("Покупка со скидкой: " + build.price + " ₽");
            };

            break;


        case "active":

            mainAction.textContent = "▶ ИГРАТЬ";
            mainAction.classList.add("green");

            description.textContent =
                "Доступ активен до " + build.expiry;

            mainAction.onclick = () => {
                alert("Запускаем " + build.name);
            };

            break;


        case "expired":

            mainAction.textContent = "▶ ИГРАТЬ В ОДИНОЧКУ";
            mainAction.classList.add("green");

            description.textContent =
                "Локальная игра доступна.";

            extra.innerHTML = `
                <div class="subscription-warning">
                    ⚠ Подписка истекла.
                    Мультиплеер недоступен.
                </div>

                <button class="renew-button"
                        onclick="renewSubscription()">
                    Продлить доступ
                </button>
            `;

            mainAction.onclick = () => {
                alert("Запускаем одиночный режим " + build.name);
            };

            break;

    }

}


/* ================= RENDER FEATURED ================= */

function renderFeatured() {

    const build = getSelectedBuild();

    if (!build) return;

    document.getElementById("buildAuthor").textContent =
        build.author;

    document.getElementById("buildName").textContent =
        build.name;

    document.getElementById("buildDescription").textContent =
        build.description;

    document.getElementById("buildVersion").textContent =
        build.version;

    document.getElementById("buildCore").textContent =
        build.core;

    document.getElementById("buildType").textContent =
        build.type;

    document.getElementById("timeBuild").textContent =
        build.duration;

    document.getElementById("timeTotal").textContent =
        build.total;

    document.getElementById("lastPlayed").textContent =
        build.lastPlayed;

    document.getElementById("modsCount").textContent =
        build.mods;

    document.getElementById("serverStatus").textContent =
        build.serverOnline
            ? "Сервер доступен"
            : "Сервер недоступен";

    document.querySelector(".server-status-dot").style.background =
        build.serverOnline ? "#55ca7b" : "#e04d4d";


    // Gallery

    document.getElementById("gallery1").src = build.images[0];
    document.getElementById("gallery2").src = build.images[1];
    document.getElementById("gallery3").src = build.images[2];


    // Friends

    const friendsList = document.getElementById("friendsList");

    friendsList.innerHTML = "";

    if (build.friends.length === 0) {

        friendsList.innerHTML = `
            <span style="color:#9299a8;font-size:13px;">
                Пока никто из твоих друзей не играл в эту сборку.
            </span>
        `;

    } else {

        build.friends.forEach(friend => {

            friendsList.innerHTML += `

                <div class="friend">

                    <img src="https://i.pravatar.cc/100?img=${friend.img}"
                         alt="${friend.name}">

                    <div>
                        <div class="friend-name">
                            ${friend.name}
                        </div>

                        <div class="friend-date">
                            ${friend.date}
                        </div>
                    </div>

                </div>

            `;

        });

    }


    renderAction(build);

    renderBuildCards();

}


/* ================= BUILD SLIDER ================= */

const buildsSlider = document.getElementById("buildsSlider");

function renderBuildCards() {

    buildsSlider.innerHTML = "";

    builds.forEach(build => {

        if (build.id === selectedBuildId) return;

        const card = document.createElement("div");

        card.className = "build-card";

        card.innerHTML = `

            <div class="build-card-image">

                <img src="${build.images[0]}"
                     alt="${build.name}">

            </div>

            <div class="build-card-content">

                <div class="build-card-name">
                    ${build.name}
                </div>

                <div class="build-card-author">
                    от ${build.author}
                </div>

                <div class="build-card-bottom">

                    <span class="build-card-price">
                        ${build.purchase === "active"
                            ? "Доступна"
                            : build.purchase === "purchased"
                                ? "Куплена"
                                : build.price + " ₽ / мес."}
                    </span>

                    <span class="build-card-status">
                        ${build.purchase === "active"
                            ? "● Активна"
                            : ""}
                    </span>

                </div>

            </div>

        `;

        card.addEventListener("click", () => {

            selectedBuildId = build.id;

            renderFeatured();

            featured.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

        buildsSlider.appendChild(card);

    });

}


/* ================= SLIDER CONTROLS ================= */

document.getElementById("sliderNext").addEventListener("click", () => {

    buildsSlider.scrollBy({
        left: 250,
        behavior: "smooth"
    });

});

document.getElementById("sliderPrev").addEventListener("click", () => {

    buildsSlider.scrollBy({
        left: -250,
        behavior: "smooth"
    });

});


/* ================= MODS ================= */

document.getElementById("modsButton").addEventListener("click", () => {

    const build = getSelectedBuild();

    alert(
        "Моды сборки " + build.name +
        "\nУстановлено: " + build.mods
    );

});


/* ================= SUBSCRIPTION ================= */

function renewSubscription() {

    const build = getSelectedBuild();

    alert("Продление доступа к " + build.name);

}


/* ================= LANGUAGE ================= */

const languageButton =
    document.getElementById("languageButton");

const languageMenu =
    document.getElementById("languageMenu");

const languageOptions =
    document.querySelectorAll(".language-option");

let currentLanguage = "en";

languageButton.addEventListener("click", () => {
    languageMenu.classList.toggle("open");
});

languageOptions.forEach(option => {

    option.addEventListener("click", () => {

        currentLanguage = option.dataset.lang;

        languageButton.innerHTML =
            (currentLanguage === "en" ? "ENG" : "РУС") +
            " <span>▼</span>";

        languageOptions.forEach(item => {

            item.classList.remove("selected");

            item.querySelector("span").textContent = "";

        });

        option.classList.add("selected");

        option.querySelector("span").textContent = "✓";

        languageMenu.classList.remove("open");

    });

});

document.addEventListener("click", event => {

    if (!event.target.closest(".language-wrapper")) {
        languageMenu.classList.remove("open");
    }

});


/* ================= TWITCH NOTIFICATION ================= */

const streamData = {

    title: "Строим огромный замок вместе!",

    category: "Minecraft",

    streamer: "NotchLive",

    duration: 0,

    isLive: true

};

const streamNotification =
    document.getElementById("streamNotification");

const streamClose =
    document.getElementById("streamClose");

const streamTimer =
    document.getElementById("streamTimer");


function updateStreamNotification() {

    document.getElementById("streamWindowTitle").textContent =
        `${streamData.streamer} — стримит ${streamData.category}`;

    document.getElementById("streamTitle").textContent =
        streamData.title;

    document.getElementById("streamCategory").textContent =
        streamData.category;

    document.getElementById("streamerName").textContent =
        streamData.streamer;

}


function formatStreamTime(seconds) {

    const hours = Math.floor(seconds / 3600);

    const minutes = Math.floor((seconds % 3600) / 60);

    const secs = seconds % 60;

    return [hours, minutes, secs]
        .map(value => String(value).padStart(2, "0"))
        .join(":");

}


setInterval(() => {

    if (!streamData.isLive) return;

    streamData.duration++;

    streamTimer.textContent =
        formatStreamTime(streamData.duration);

}, 1000);


function showStreamNotification() {

    updateStreamNotification();

    requestAnimationFrame(() => {
        streamNotification.classList.add("show");
    });

}


streamClose.addEventListener("click", event => {

    event.preventDefault();
    event.stopPropagation();

    streamNotification.classList.remove("show");

});


setTimeout(() => {

    if (streamData.isLive) {
        showStreamNotification();
    }

}, 700);


/* ================= INITIALIZATION ================= */

renderFeatured();

updateStreamNotification();
