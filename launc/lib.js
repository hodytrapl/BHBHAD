// =========================
// LIBRARY DATA
// =========================

const builds = [

    {
        id: 1,
        name: "Лесное королевство",
        streamer: "NotchLive",
        icon: "🌲",
        color: "#405d45",

        description: "Создай собственную историю в огромном мире. Исследуй леса, строй города и развивай своё королевство.",

        version: "1.20.1",
        core: "Forge",
        buildVersion: "2.4.1",

        time: "24 ч. 18 мин.",
        sessions: 32,

        status: "installed",
        statusText: "УСТАНОВЛЕНО",
        action: "Играть",

        server: "Онлайн",

        friends: ["Алекс", "Дима", "Миша"],

        news: [
            {
                title: "Большое обновление сервера",
                description: "Добавлены новые территории и система торговли.",
                date: "Сегодня"
            },
            {
                title: "Событие на выходных",
                description: "Приглашаем всех игроков на совместное приключение.",
                date: "Вчера"
            }
        ]
    },

    {
        id: 2,
        name: "Магический мир",
        streamer: "MagicFox",
        icon: "✨",
        color: "#55417d",

        description: "Магия, исследования, древние артефакты и множество новых измерений.",

        version: "1.20.1",
        core: "Fabric",
        buildVersion: "1.5.0",

        time: "8 ч. 42 мин.",
        sessions: 14,

        status: "discount",
        statusText: "СКИДКА 30%",
        action: "Купить",

        oldPrice: 300,
        price: 210,

        server: "Онлайн",

        friends: ["Дима", "Кирилл"],

        news: [
            {
                title: "Новая магическая система",
                description: "В сборку добавлены новые заклинания и артефакты.",
                date: "Сегодня"
            },
            {
                title: "Скидка на проходку",
                description: "До конца недели действует специальная цена.",
                date: "Вчера"
            }
        ]
    },

    {
        id: 3,
        name: "Выживание+",
        streamer: "StevePlay",
        icon: "⚔️",
        color: "#526a7c",

        description: "Классическое выживание с улучшенными механиками и большим сервером.",

        version: "1.21.1",
        core: "NeoForge",
        buildVersion: "3.0.2",

        time: "0 ч. 00 мин.",
        sessions: 0,

        status: "buy",
        statusText: "ДОСТУПНА ПОКУПКА",
        action: "Купить",

        price: 200,

        server: "Онлайн",

        friends: ["Алекс"],

        news: [
            {
                title: "Открытие нового сервера",
                description: "Приходи исследовать совершенно новый мир.",
                date: "Сегодня"
            }
        ]
    },

    {
        id: 4,
        name: "Забытые земли",
        streamer: "NotchLive",
        icon: "🏰",
        color: "#76563d",

        description: "Приключенческая сборка с подземельями, боссами и новыми биомами.",

        version: "1.19.2",
        core: "Forge",
        buildVersion: "1.8.4",

        time: "51 ч. 12 мин.",
        sessions: 86,

        status: "renew",
        statusText: "ТРЕБУЕТСЯ ПРОДЛЕНИЕ",
        action: "Продлить",

        price: 200,

        server: "Доступ ограничен",

        friends: ["Миша", "Кирилл"],

        news: [
            {
                title: "Обновление подземелий",
                description: "Появились новые боссы и редкие предметы.",
                date: "12 ноября"
            }
        ]
    },

    {
        id: 5,
        name: "Технический мир",
        streamer: "TechMaster",
        icon: "⚙️",
        color: "#53656a",

        description: "Автоматизация, механизмы, энергетика и развитие собственной базы.",

        version: "1.20.1",
        core: "Forge",
        buildVersion: "4.2.0",

        time: "17 ч. 30 мин.",
        sessions: 23,

        status: "expired",
        statusText: "ПОДПИСКА ИСТЕКЛА",
        action: "Играть",

        price: 200,

        server: "Мультиплеер недоступен",

        friends: ["Алекс", "Дима"],

        news: [
            {
                title: "Новая технологическая ветка",
                description: "Добавлены механизмы автоматизации.",
                date: "10 ноября"
            }
        ]
    }

];


// =========================
// SELECTED BUILD
// =========================

let selectedBuild = builds[0];

const buildList = document.getElementById("buildList");


// =========================
// RENDER SIDEBAR
// =========================

function renderBuildList(search = "") {

    buildList.innerHTML = "";

    const filtered = builds.filter(build =>
        build.name.toLowerCase().includes(search.toLowerCase()) ||
        build.streamer.toLowerCase().includes(search.toLowerCase())
    );

    document.getElementById("buildCount").textContent =
        `${filtered.length} сборок`;

    if (!filtered.length) {
        buildList.innerHTML =
            '<div class="empty-builds">Сборки не найдены</div>';
        return;
    }

    filtered.forEach(build => {

        const item = document.createElement("div");

        item.className =
            "build-item" +
            (selectedBuild.id === build.id ? " active" : "");

        item.innerHTML = `
            <div class="build-icon"
                 style="background:${build.color}">
                ${build.icon}
            </div>

            <div class="build-item-info">
                <div class="build-item-name">
                    ${build.name}
                </div>

                <div class="build-item-streamer">
                    ${build.streamer}
                </div>
            </div>

            <div class="build-status status-${build.status}"></div>
        `;

        item.addEventListener("click", () => {
            selectedBuild = build;
            renderBuildList(
                document.getElementById("buildSearch").value
            );
            renderBuild();
        });

        buildList.appendChild(item);

    });

}


// =========================
// RENDER MAIN PAGE
// =========================

function renderBuild() {

    const build = selectedBuild;

    document.getElementById("heroTitle").textContent =
        build.name;

    document.getElementById("heroStreamer").textContent =
        build.streamer;

    document.getElementById("heroDescription").textContent =
        build.description;

    document.getElementById("heroVersion").textContent =
        "Minecraft " + build.version;

    document.getElementById("heroCore").textContent =
        build.core;

    document.getElementById("heroPlayers").textContent =
        build.server;

    document.getElementById("gameTime").textContent =
        build.time;

    document.getElementById("gameSessions").textContent =
        build.sessions;

    document.getElementById("gameBuildVersion").textContent =
        build.buildVersion;

    document.getElementById("serverStatus").textContent =
        build.server;

    document.getElementById("heroStatus").textContent =
        build.statusText;

    // Обложка

    document.getElementById("gameHero").style.background =
        `linear-gradient(120deg,
            ${build.color},
            #303946 70%,
            #17191e)`;

    // Кнопка

    const action = document.getElementById("mainAction");

    action.textContent = build.action;
    action.className = "main-action";

    if (build.status === "installed") {
        action.classList.add("installed");
    }

    if (build.status === "expired") {
        action.classList.add("expired");
    }

    if (build.status === "discount") {
        action.classList.add("discount");

        action.innerHTML = `
            <span class="old-price">${build.oldPrice} ₽</span>
            <span class="current-price">${build.price} ₽</span>
            <span class="discount-label">-30%</span>
        `;
    }

    // Друзья

    const friendsList =
        document.getElementById("friendsList");

    friendsList.innerHTML = "";

    build.friends.forEach(friend => {

        const avatar = document.createElement("div");

        avatar.className = "friend-avatar";
        avatar.title = friend;
        avatar.textContent = friend.substring(0, 1);

        friendsList.appendChild(avatar);

    });

    // Новости

    const newsList =
        document.getElementById("newsList");

    newsList.innerHTML = "";

    build.news.forEach(news => {

        const card = document.createElement("div");

        card.className = "news-card";

        card.innerHTML = `
            <div class="news-image"
                 style="background:linear-gradient(
                    135deg, ${build.color}, #22252e)">
            </div>

            <div class="news-text">
                <h3>${news.title}</h3>
                <p>${news.description}</p>
            </div>

            <div class="news-date">
                ${news.date}
            </div>
        `;

        newsList.appendChild(card);

    });

}


// =========================
// BUTTON ACTIONS
// =========================

document.getElementById("mainAction")
    .addEventListener("click", () => {

        const build = selectedBuild;

        switch (build.status) {

            case "installed":
                alert("Запуск сборки: " + build.name);
                break;

            case "buy":
                alert("Покупка сборки: " + build.name);
                break;

            case "discount":
                alert("Покупка со скидкой: " + build.price + " ₽");
                break;

            case "renew":
                alert("Продление подписки: " + build.name);
                break;

            case "expired":
                alert("Запуск одиночной игры. Мультиплеер недоступен.");
                break;

        }

    });

document.getElementById("modsButton")
    .addEventListener("click", () => {
        alert("Открытие списка модов: " + selectedBuild.name);
    });

document.getElementById("detailsButton")
    .addEventListener("click", () => {
        alert("Подробная информация: " + selectedBuild.name);
    });


// =========================
// SEARCH
// =========================

document.getElementById("buildSearch")
    .addEventListener("input", event => {
        renderBuildList(event.target.value);
    });


// =========================
// INITIALIZATION
// =========================

renderBuildList();
renderBuild();