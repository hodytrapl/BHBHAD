// ==========================
// DEMO CHAT DATA
// ==========================

const chatData = {

    builds: [
        {
            id: "forest",
            name: "Лесное королевство",
            streamer: "NotchLive",
            icon: "🌲",
            color: "#405d45",
            members: 12,
            description: "Общий чат сборки",

            messages: [
                {
                    author: "NotchLive",
                    avatar: "N",
                    color: "#526b91",
                    time: "14:32",
                    text: "Всем привет! Сегодня запускаем новый сезон 🌲"
                },
                {
                    author: "Алекс",
                    avatar: "А",
                    color: "#72568d",
                    time: "14:34",
                    text: "Уже захожу, кто со мной?"
                },
                {
                    author: "Дима",
                    avatar: "Д",
                    color: "#477d75",
                    time: "14:36",
                    text: "Я тоже буду! Надеюсь, старый дом сохранился 😄"
                },
                {
                    author: "NotchLive",
                    avatar: "N",
                    color: "#526b91",
                    time: "14:38",
                    text: "Всё на месте. Но добавили несколько новых территорий!"
                }
            ]
        }
    ],

    friends: [
        {
            id: "alex",
            name: "Алекс",
            avatar: "А",
            color: "#72568d",
            online: true,
            description: "В сети",

            messages: [
                {
                    author: "Алекс",
                    avatar: "А",
                    color: "#72568d",
                    time: "15:10",
                    text: "Привет! Ты сегодня будешь играть?"
                },
                {
                    author: "Player123",
                    avatar: "Y",
                    color: "#526b91",
                    time: "15:12",
                    text: "Да, планирую вечером."
                },
                {
                    author: "Алекс",
                    avatar: "А",
                    color: "#72568d",
                    time: "15:13",
                    text: "Отлично, тогда встретимся на сервере!"
                }
            ]
        }
    ]

};


// ==========================
// STATE
// ==========================

let currentSection = "builds";
let currentChat = chatData.builds[0];


// ==========================
// ELEMENTS
// ==========================

const chatListElement =
    document.getElementById("chatList");

const conversationList =
    document.getElementById("conversationList");

const messagesArea =
    document.getElementById("messagesArea");

const messageInput =
    document.getElementById("messageInput");

const chatMain =
    document.querySelector(".chat-main");


// ==========================
// HELPERS
// ==========================

function getCurrentChats() {
    return chatData[currentSection];
}

function getTime() {
    return new Date().toLocaleTimeString("ru-RU", {
        hour: "2-digit",
        minute: "2-digit"
    });
}


// ==========================
// LEFT SIDEBAR
// ==========================

function renderSidebar() {

    chatListElement.innerHTML = "";

    const chats = getCurrentChats();

    chats.forEach(chat => {

        const item = document.createElement("div");

        item.className =
            "chat-server-item" +
            (currentChat.id === chat.id ? " active" : "");

        const icon = document.createElement("div");
        icon.className = "chat-server-icon";
        icon.style.background = chat.color;
        icon.textContent = chat.icon || chat.avatar;

        const name = document.createElement("div");
        name.className = "chat-server-name";
        name.textContent = chat.name;

        item.append(icon, name);

        item.addEventListener("click", () => {
            selectChat(chat);
        });

        chatListElement.appendChild(item);

    });

}


// ==========================
// CONVERSATION LIST
// ==========================

function renderConversations(search = "") {

    conversationList.innerHTML = "";

    const chats = getCurrentChats();

    const filtered = chats.filter(chat =>
        chat.name.toLowerCase().includes(search.toLowerCase())
    );

    if (filtered.length === 0) {

        const empty = document.createElement("div");
        empty.className = "conversation-empty";
        empty.textContent = "Ничего не найдено";

        conversationList.appendChild(empty);
        return;
    }

    filtered.forEach(chat => {

        const item = document.createElement("div");

        item.className =
            "conversation-item" +
            (currentChat.id === chat.id ? " active" : "");

        const avatar = document.createElement("div");
        avatar.className = "conversation-avatar";
        avatar.style.background = chat.color;
        avatar.textContent = chat.icon || chat.avatar;

        const info = document.createElement("div");
        info.className = "conversation-info";

        const name = document.createElement("strong");
        name.textContent = chat.name;

        const description = document.createElement("span");

        if (currentSection === "builds") {
            description.textContent =
                `${chat.members} участников`;
        } else {
            description.textContent =
                chat.online ? "В сети" : "Не в сети";
        }

        info.append(name, description);
        item.append(avatar, info);

        item.addEventListener("click", () => {
            selectChat(chat);
        });

        conversationList.appendChild(item);

    });

}


// ==========================
// SELECT CHAT
// ==========================

function selectChat(chat) {

    currentChat = chat;

    renderSidebar();
    renderConversations(
        document.getElementById("conversationSearch").value
    );

    renderChatHeader();
    renderMessages();

}


// ==========================
// CHAT HEADER
// ==========================

function renderChatHeader() {

    const avatar =
        document.getElementById("activeAvatar");

    const name =
        document.getElementById("activeChatName");

    const description =
        document.getElementById("activeChatDescription");

    avatar.textContent =
        currentChat.icon || currentChat.avatar;

    avatar.style.background = currentChat.color;

    name.textContent = currentChat.name;

    if (currentSection === "builds") {
        description.textContent =
            `${currentChat.members} участников · ${currentChat.streamer}`;
    } else {
        description.textContent =
            currentChat.online ? "В сети" : "Не в сети";
    }

}


// ==========================
// RENDER MESSAGES
// ==========================

function renderMessages() {

    messagesArea.innerHTML = "";

    const welcome = document.createElement("div");
    welcome.className = "chat-welcome";

    const icon = document.createElement("div");
    icon.className = "chat-welcome-icon";
    icon.textContent = currentChat.icon || "💬";

    const title = document.createElement("h2");
    title.textContent = currentChat.name;

    const description = document.createElement("p");

    description.textContent =
        currentSection === "builds"
            ? "Это начало общения участников сборки."
            : "Это начало вашей переписки.";

    welcome.append(icon, title, description);

    messagesArea.appendChild(welcome);

    currentChat.messages.forEach(message => {

        const row = document.createElement("div");

        row.className =
            "chat-message" +
            (message.author === "Player123" ? " own" : "");

        const avatar = document.createElement("div");
        avatar.className = "chat-message-avatar";
        avatar.style.background = message.color;
        avatar.textContent = message.avatar;

        const content = document.createElement("div");
        content.className = "chat-message-content";

        const top = document.createElement("div");
        top.className = "chat-message-top";

        const author = document.createElement("span");
        author.className = "chat-message-name";
        author.textContent = message.author;

        const time = document.createElement("span");
        time.className = "chat-message-time";
        time.textContent = message.time;

        const text = document.createElement("div");
        text.className = "chat-message-text";
        text.textContent = message.text;

        top.append(author, time);
        content.append(top, text);
        row.append(avatar, content);

        messagesArea.appendChild(row);

    });

    scrollToBottom();

}


// ==========================
// SCROLL
// ==========================

function scrollToBottom() {
    messagesArea.scrollTop = messagesArea.scrollHeight;
}


// ==========================
// SEND MESSAGE
// ==========================

function sendMessage() {

    const text = messageInput.value.trim();

    if (!text) return;

    const message = {
        author: "Player123",
        avatar: "Y",
        color: "#526b91",
        time: getTime(),
        text: text
    };

    currentChat.messages.push(message);

    messageInput.value = "";
    messageInput.style.height = "auto";

    renderMessages();

}


// ==========================
// SEND BUTTON
// ==========================

document.getElementById("messageSend")
    .addEventListener("click", sendMessage);


// Enter = send
// Shift + Enter = new line

messageInput.addEventListener("keydown", event => {

    if (event.key === "Enter" && !event.shiftKey) {

        event.preventDefault();
        sendMessage();

    }

});


// ==========================
// AUTO RESIZE INPUT
// ==========================

messageInput.addEventListener("input", () => {

    messageInput.style.height = "auto";

    messageInput.style.height =
        Math.min(messageInput.scrollHeight, 120) + "px";

});


// ==========================
// SECTION SWITCHING
// ==========================

document.querySelectorAll(".chat-section-button")
    .forEach(button => {

        button.addEventListener("click", () => {

            currentSection = button.dataset.section;

            document.querySelectorAll(".chat-section-button")
                .forEach(item => item.classList.remove("active"));

            button.classList.add("active");

            // Выбираем первый чат раздела

            currentChat = getCurrentChats()[0];

            const isBuilds = currentSection === "builds";

            document.getElementById("chatSidebarLabel").textContent =
                isBuilds ? "МОИ СБОРКИ" : "ЛИЧНЫЕ ДИАЛОГИ";

            document.getElementById("conversationTitle").textContent =
                isBuilds ? "Сборки" : "Сообщения";

            document.getElementById("conversationSearch").value = "";

            renderSidebar();
            renderConversations();
            renderChatHeader();
            renderMessages();

        });

    });


// ==========================
// SEARCH
// ==========================

document.getElementById("conversationSearch")
    .addEventListener("input", event => {

        renderConversations(event.target.value);

    });


// ==========================
// ADD BUTTON
// ==========================

document.getElementById("chatAddButton")
    .addEventListener("click", () => {

        if (currentSection === "builds") {
            alert("Здесь позже будет список доступных чатов сборок.");
        } else {
            alert("Здесь позже будет поиск игроков.");
        }

    });


// ==========================
// INITIALIZATION
// ==========================

renderSidebar();
renderConversations();
renderChatHeader();
renderMessages();