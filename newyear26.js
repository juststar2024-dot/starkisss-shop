// =========================================================
// DEV MODE
// =========================================================

// По умолчанию режим разработчика ВЫКЛЮЧЕН.
// Он включится только после успешного ввода
// секретного кода тестировщика.

let DEV_MODE = false;
let testerData = null;

// =========================================================
// СЕКРЕТНЫЙ ВХОД В DEV MODE
// =========================================================

const devLogin = document.getElementById("devLogin");
const devCodeInput = document.getElementById("devCodeInput");
const devLoginButton = document.getElementById("devLoginButton");
const devCancelButton = document.getElementById("devCancelButton");

let devClickCount = 0;
let devClickTimer = null;

// =========================================================
// ОТКРЫТИЕ ОКНА DEV MODE
// =========================================================

function openDevLogin() {
    devLogin.classList.remove("hidden");
    devCodeInput.value = "";

    setTimeout(() => {
        devCodeInput.focus();
    }, 100);
}

// =========================================================
// ЗАКРЫТИЕ ОКНА
// =========================================================

function closeDevLogin() {
    devLogin.classList.add("hidden");
    devCodeInput.value = "";
}

// =========================================================
// ПРОВЕРКА КОДА
// =========================================================

devLoginButton.addEventListener("click", async () => {
    const code = devCodeInput.value.trim();

    if (!code) {
        alert("Введи код тестировщика.");
        return;
    }

    const success = await verifyTesterCode(code);

    if (success) {
        closeDevLogin();
    }
});

devCodeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        devLoginButton.click();
    }
});

devCancelButton.addEventListener("click", () => {
    closeDevLogin();
});

// =========================================================
// СЕКРЕТНЫЙ ТРИГГЕР — 5 КЛИКОВ ПО НОМЕРУ ДНЯ
// =========================================================

const dayNumberElement = document.getElementById("dayNumber");

dayNumberElement.addEventListener("click", () => {
    devClickCount++;

    clearTimeout(devClickTimer);

    devClickTimer = setTimeout(() => {
        devClickCount = 0;
    }, 1500);

    if (devClickCount >= 5) {
        devClickCount = 0;
        openDevLogin();
    }
});

// =========================================================
// SUPABASE
// =========================================================

const SUPABASE_URL = "https://kyqmarqtduhqndbnsfer.supabase.co";
const SUPABASE_KEY = "sb_publishable_p4iG7aCbUOU_hclOhVh6wg_uxaCo92g";

const supabaseClient = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;

// =========================================================
// ПРОВЕРКА КОДА ТЕСТИРОВЩИКА
// =========================================================

async function verifyTesterCode(code) {
    const cleanCode = code.trim();

    if (!supabaseClient) {
        alert("Не удалось загрузить Supabase. Проверь подключение к интернету и обнови страницу.");
        return false;
    }

    if (!cleanCode) {
        alert("Введи код тестировщика.");
        return false;
    }

    const { data, error } = await supabaseClient.rpc(
        "verify_event_tester",
        {
            p_code: cleanCode
        }
    );

    if (error) {
        console.error("Ошибка проверки DEV MODE:", error);
        alert("Не удалось проверить код. Проверь подключение к Supabase.");
        return false;
    }

    if (!data) {
        alert("❌ Неверный код тестировщика.");
        return false;
    }

    DEV_MODE = true;

    testerData = {
        authenticated: true
    };

    localStorage.setItem(
        "starkisss_newyear26_dev",
        "true"
    );

    setupTestMode();

    alert("🛠 DEV MODE включён!");

    return true;
}

/* =========================================================
   STORY DATA — DAY 1
   ========================================================= */

const say = (text, speaker, character, emotion, position) => ({
    type: "dialogue",
    text,
    speaker,
    character,
    emotion,
    position
});

const narrate = (text) => ({
    type: "narration",
    text
});

const storyDays = {
    1: {
        title: "Давний друг",
        task: "Узнайте, что случилось с праздничным созвездием.",
        location: "Мастерская Старки",
        characters: ["starki", "sugar"],
        star: false,

        endText: "Возвращайтесь завтра за продолжением истории!",

        scenes: [
            narrate("Одним зимним утром Старкиссс как обычно работал в своей мастерской..."),

            say("Так, осталось только сделать хорошее фото...", "Старки", "starki", "thinking", "left"),

            narrate("Внезапно он почувствовал сильный порыв ветра."),

            narrate("Его окно распахнулось со свистящим звуком, и в комнате стала опускаться температура."),

            narrate("На подоконнике стоял..."),

            say("Привет!", "Шугар", "sugar", "happy", "right"),

            say("Салют?..", "Старки", "starki", "surprised", "left"),

            narrate("Это был Шугар. Давний друг Старки из праздничного созвездия. А когда он внезапно появлялся, это означало только одно..."),

            say("Ого, а что ты тут делаешь?", "Шугар", "sugar", "curious", "right"),

            narrate("Шугар тут же потянулся к ёлочке на столе Старкиссса."),

            say("Осторожнее!", "Старки", "starki", "worried", "left"),

            say("Давай проясним. Шугар, зачем ты здесь?", "Старки", "starki", "serious", "left"),

            say("Я?.. Э-э-э... А, точно!", "Шугар", "sugar", "confused", "right"),

            say("Праздничное созвездие ПРОПАЛО!!", "Шугар", "sugar", "scared", "right"),

            say("Прям пропало?..", "Старки", "starki", "surprised", "left"),

            say("ДА!! А без него не будет праздника, понимаешь?!", "Шугар", "sugar", "scared", "right"),

            say("Кто-то знает об этом?", "Старки", "starki", "serious", "left"),

            say("Нет, даже Панни... Старки! Я не знаю, что со мной сделают, если оно не вернётся!!", "Шугар", "sugar", "worried", "right"),

            say("Мне конец!", "Шугар", "sugar", "worried", "right"),

            say("Я же ответственный за него!", "Шугар", "sugar", "scared", "right"),

            say("Так, Шугар... Успокойся. Ладно, я помогу тебе, только не смотри на меня так...", "Старки", "starki", "serious", "left"),

            say("ПРАВДА?! Точно? Ты честно-честно мне поможешь?", "Шугар", "sugar", "curious", "right"),

            say("Вздох.", "Старки", "starki", "worried", "left"),

            say("...Да...", "Старки", "starki", "worried", "left"),

            narrate("Шугар чуть не задушил его в объятиях."),

            say("Всё, всё, хватит, иначе я передумаю...", "Старки", "starki", "annoyed", "left"),

            {
                type: "choice",
                text: "Отправиться на поиски?"
            }
        ]
    },

    2: {
        title: "Зимний лес",
        task: "Продолжите поиски пропавшего праздничного созвездия.",
        location: "Зимний лес",
        characters: ["starki", "sugar"],
        star: false,

        endText: "Возвращайтесь завтра за продолжением истории!",

        scenes: [
            narrate("Шугар и Старки отправились на поиски пропавшего созвездия..."),

            say("Тебе разве не холодно?", "Старки", "starki", "serious", "left"),

            say("А? Звёзды не чувствуют холода...", "Шугар", "sugar", "confused", "right"),

            say("Повезло тебе...", "Старки", "starki", "thinking", "left"),

            say("Ладно, а теперь по порядку расскажи, что произошло.", "Старки", "starki", "serious", "left"),

            say("Хорошо, я попробую...", "Шугар", "sugar", "worried", "right"),

            say("Итак... Я, как обычно, проснулся утром. Смотрю в окно — а созвездия нет!", "Шугар", "sugar", "upset", "right"),

            say("Это моё первое созвездие, а я его уже потерял! Я не хочу провалить задание!!", "Шугар", "sugar", "upset", "right"),

            say("Я знаю, как это работает... Ты обязан следить за каждой звездой в созвездии.", "Старки", "starki", "serious", "left"),

            say("И если хоть одна пропадёт...", "Старки", "starki", "serious", "left"),

            say("Тебя сместят с поста Наблюдателя, а ещё хуже — ты потеряешь статус Звезды и отправишься на Землю...", "Старки", "starki", "serious", "left"),

            say("ВОТ ИМЕННО! Я не хочу перестать быть Звездой! Старки, мне страшно! Что, если оно не вернётся?", "Шугар", "sugar", "scared", "right"),

            say("Ну знаешь, на Земле не так уж и плохо. Тут есть много хороших людей и всяких мелочей, например-..", "Старки", "starki", "thinking", "left"),

            say("...", "Шугар", "sugar", "very_sad", "right"),

            say("Я понял... Ты не хочешь... Хорошо...", "Старки", "starki", "worried", "left"),

            narrate("Вдруг ребята услышали шорох в кустах."),

            say("Старки!!", "Шугар", "sugar", "scared", "right"),

            narrate("Шугар тут же встал поближе к Старки."),

            say("Тише... Мы ведь в Зимнем лесу, тут ничего плохого не случается-..", "Старки", "starki", "worried", "left"),

            narrate("Шорох приближался..."),

            narrate("ААА! На них кто-то выскочил из кустов!!")
        ]
    }
};


/* =========================================================
   CHARACTER FILES
   ========================================================= */

const characterImages = {
    starki: "event/characters/starki.png",
    sugar: "event/characters/sugar.png",
    berry: "event/characters/berry.png",
    lumi: "event/characters/lumi.png",
    sinna: "event/characters/sinna.png",
    mint: "event/characters/mint.png",
    frosty: "event/characters/frosty.png"
};

/* =========================================================
   DOM
   ========================================================= */

const dayNumber = document.getElementById("dayNumber");
const dayTask = document.getElementById("dayTask");
const progressFill = document.getElementById("progressFill");

const sceneBackground = document.getElementById("sceneBackground");

const characterLeft = document.getElementById("characterLeft");
const characterRight = document.getElementById("characterRight");

const characterLeftImage = document.getElementById("characterLeftImage");
const characterRightImage = document.getElementById("characterRightImage");

const storyMessage = document.getElementById("storyMessage");
const speaker = document.getElementById("speaker");
const dialogue = document.getElementById("dialogue");

const nextButton = document.getElementById("nextButton");
const backButton = document.getElementById("backButton");

const startScreen = document.getElementById("startScreen");
const nicknameInput = document.getElementById("nicknameInput");
const startButton = document.getElementById("startButton");

const chapterComplete = document.getElementById("chapterComplete");
const completeTitle = document.getElementById("completeTitle");
const completeText = document.getElementById("completeText");
const completeButton = document.getElementById("completeButton");

const storyStars = document.getElementById("storyStars");
const secretStars = document.getElementById("secretStars");

const mapOverlay = document.getElementById("mapOverlay");
const journalOverlay = document.getElementById("journalOverlay");

const mapButton = document.getElementById("mapButton");
const journalButton = document.getElementById("journalButton");

const closeMap = document.getElementById("closeMap");
const closeJournal = document.getElementById("closeJournal");

const map = document.getElementById("map");
const journalList = document.getElementById("journalList");

const testPanel = document.getElementById("testPanel");
const testDaySelect = document.getElementById("testDaySelect");
const testDayButton = document.getElementById("testDayButton");
const resetButton = document.getElementById("resetButton");

/* =========================================================
   GAME STATE
   ========================================================= */

let currentDay = 1;
let currentSceneIndex = 0;
let playerNickname = "";

let completedDays = [];
let foundStoryStars = [];
let foundSecretStars = [];

/* =========================================================
   LOCAL STORAGE
   ========================================================= */

function saveGame() {
    const saveData = {
        nickname: playerNickname,
        completedDays: completedDays,
        storyStars: foundStoryStars,
        secretStars: foundSecretStars
    };

    localStorage.setItem(
        "starkisss_newyear26",
        JSON.stringify(saveData)
    );
}

function loadGame() {
        const saved =
        localStorage.getItem(
            "starkisss_newyear26"
        );

    if (!saved) {
        return;
    }

    try {
        const data = JSON.parse(saved);

        playerNickname = data.nickname || "";
        completedDays = data.completedDays || [];
        foundStoryStars = data.storyStars || [];
        foundSecretStars = data.secretStars || [];

    } catch (error) {
        console.error(
            "Не удалось загрузить сохранение:",
            error
        );
    }
}

/* =========================================================
   DATE UNLOCK
   ========================================================= */

function isDayUnlockedByDate(day) {
    if (DEV_MODE) {
        return true;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const unlockDate = new Date(2026, 11, day);
    unlockDate.setHours(0, 0, 0, 0);

    return today >= unlockDate;
}

/* =========================================================
   START
   ========================================================= */

function startGame() {
    const enteredName = nicknameInput.value.trim();

    if (!enteredName) {
        nicknameInput.focus();
        nicknameInput.placeholder = "Сначала введи никнейм ⭐";
        return;
    }

    playerNickname = enteredName;
    saveGame();

    startScreen.classList.add("hidden");

    currentDay = 1;
    loadDay(currentDay);
}

/* =========================================================
   LOAD DAY
   ========================================================= */

function loadDay(day) {
    const story = storyDays[day];

    if (!story) {
        return;
    }

    if (!isDayUnlockedByDate(day)) {
        alert(`⭐ Этот день откроется ${day} декабря 2026 года!`);
        return;
    }

    currentDay = day;
    currentSceneIndex = 0;

    chapterComplete.classList.add("hidden");
    nextButton.classList.remove("hidden");

    updateHeader();
    updateBackground(story.location);
    showScene();
    updateCounters();
    updateMap();
    updateJournal();
    saveGame();
}

/* =========================================================
   HEADER
   ========================================================= */

function updateHeader() {
    const story = storyDays[currentDay];

    dayNumber.textContent = `⭐ ДЕНЬ ${currentDay} / 15`;
    dayTask.textContent = `Задача: ${story.task}`;

    const progress = (currentDay / 15) * 100;
    progressFill.style.width = `${progress}%`;
}

/* =========================================================
   BACKGROUND
   ========================================================= */

function updateBackground(location) {
    const backgrounds = {
        "Мастерская Старки":
            "linear-gradient(180deg, #25386e, #171f45)",

        "Зимний лес":
            "linear-gradient(180deg, #193c55, #101e38)",

        "Снежная поляна":
            "linear-gradient(180deg, #435c82, #263755)",

        "Облачная поляна":
            "linear-gradient(180deg, #657da8, #344769)",

        "Уютный уголок Синны":
            "linear-gradient(180deg, #604e61, #302940)",

        "Заснеженная поляна":
            "linear-gradient(180deg, #43546d, #222c42)",

        "Снежная дорога":
            "linear-gradient(180deg, #344f72, #1a2945)",

        "Неизвестное место":
            "linear-gradient(180deg, #202d59, #10172e)",

        "Звёздное небо":
            "linear-gradient(180deg, #111d4e, #080d27)",

        "Ночное небо":
            "linear-gradient(180deg, #0d1741, #05091d)",

        "Снежное поле":
            "linear-gradient(180deg, #3b5276, #17233d)",

        "Зимний лагерь":
            "linear-gradient(180deg, #4c5f7c, #27354e)",

        "Новое созвездие":
            "linear-gradient(180deg, #151e55, #080b25)"
    };

    sceneBackground.style.background =
        backgrounds[location] ||
        "linear-gradient(180deg, #263a78, #182652)";
}

/* =========================================
   CHARACTER FOCUS
   ========================================= */

function updateCharacterFocus(activePosition) {
    const characters = [
        { element: characterLeft, position: "left" },
        { element: characterRight, position: "right" }
    ];

    characters.forEach(({ element, position }) => {
        if (element.classList.contains("hidden")) return;

        element.classList.remove("speaking", "listening");

        if (activePosition === position) {
            element.classList.add("speaking");
        } else {
            element.classList.add("listening");
        }
    });
}

/* =========================================
   SHOW SCENE
   ========================================= */

function showScene() {
    const story = storyDays[currentDay];
    const scene = story.scenes[currentSceneIndex];

    if (!scene) {
        finishDay();
        return;
    }

    const isNarration = scene.type === "narration";

    speaker.textContent = scene.speaker || "";
    speaker.classList.toggle("hidden", isNarration);

    dialogue.textContent = scene.text;

    storyMessage.classList.toggle("narration", isNarration);

    // Обновляем спрайт говорящего
    if (scene.character && scene.position) {
        const baseImage = characterImages[scene.character];

        let targetCharacter;
        let targetImage;

        if (scene.position === "left") {
            targetCharacter = characterLeft;
            targetImage = characterLeftImage;
        } else if (scene.position === "right") {
            targetCharacter = characterRight;
            targetImage = characterRightImage;
        }

        if (baseImage && targetCharacter && targetImage) {
            const wasHidden =
                targetCharacter.classList.contains("hidden");

            const emotionImage = scene.emotion
                ? baseImage.replace(".png", `_${scene.emotion}.png`)
                : baseImage;

            targetImage.onerror = () => {
                targetImage.onerror = null;
                targetImage.src = baseImage;
            };

            targetImage.src = emotionImage;
            targetImage.alt = `${scene.character} — ${scene.emotion || "обычное выражение"}`;

            targetCharacter.classList.remove("hidden");

            // Анимация появления
            if (wasHidden) {
                targetCharacter.classList.remove("character-enter");
                void targetCharacter.offsetWidth;
                targetCharacter.classList.add("character-enter");
            }
        }

        updateCharacterFocus(scene.position);
// Дрожание Шугара в испуганной эмоции
characterLeft.classList.remove("sugar-panic");
characterRight.classList.remove("sugar-panic");

if (scene.character === "sugar" && scene.emotion === "scared") {
    const sugarElement = scene.position === "left"
        ? characterLeft
        : characterRight;

    sugarElement.classList.add("sugar-panic");
}
characterLeft.classList.remove("sugar-curious");
characterRight.classList.remove("sugar-curious");

if (scene.character === "sugar" && scene.emotion === "curious") {
    const sugarElement = scene.position === "left"
        ? characterLeft
        : characterRight;

    sugarElement.classList.add("sugar-curious");
}
characterLeft.classList.remove("sugar-worried");
characterRight.classList.remove("sugar-worried");

if (scene.character === "sugar" && scene.emotion === "worried") {
    const sugarElement = scene.position === "left"
        ? characterLeft
        : characterRight;

    sugarElement.classList.add("sugar-worried");
}

    } else {
        // Повествование: оба персонажа затемнены
        updateCharacterFocus(null);
    }

    storyMessage.classList.remove("hidden");

    if (currentSceneIndex > 0) {
        backButton.classList.remove("hidden");
    } else {
        backButton.classList.add("hidden");
    }

    if (scene.type === "choice") {
        nextButton.textContent = scene.text;
    } else if (currentSceneIndex >= story.scenes.length - 1) {
        nextButton.textContent = "Завершить день ⭐";
    } else {
        nextButton.textContent = "Далее →";
    }
}

/* =========================================================
   HIDE CHARACTERS
   ========================================================= */

function hideCharacters() {
    characterLeft.classList.add("hidden");
    characterRight.classList.add("hidden");
}

/* =========================================================
   NEXT
   ========================================================= */

function nextScene() {
    const story = storyDays[currentDay];

    if (currentSceneIndex < story.scenes.length - 1) {
        currentSceneIndex++;
        showScene();
        return;
    }

    finishDay();
}

function previousScene() {
    if (currentSceneIndex <= 0) {
        return;
    }

    currentSceneIndex--;
    showScene();
}

/* =========================================================
   FINISH DAY
   ========================================================= */

function finishDay() {
    const story = storyDays[currentDay];

    if (!completedDays.includes(currentDay)) {
        completedDays.push(currentDay);
    }

    if (
        story.star &&
        !foundStoryStars.includes(currentDay)
    ) {
        foundStoryStars.push(currentDay);
    }

    saveGame();
    updateCounters();

    nextButton.classList.add("hidden");
    chapterComplete.classList.remove("hidden");

    if (story.final) {
        completeTitle.textContent = "✨ Путешествие завершено!";
        completeText.textContent = `Спасибо за участие, ${playerNickname}!`;
        completeButton.textContent = "Посмотреть финал";
    } else {
        completeTitle.textContent = `⭐ День ${currentDay} завершён!`;

        if (currentDay < 15) {
            completeText.textContent =
                story.endText || "Возвращайтесь завтра за продолжением истории!";

            completeButton.textContent = "Вернуться на карту ✨";
        } else {
            completeText.textContent = "Спасибо за путешествие!";
            completeButton.textContent = "Закрыть";
        }
    }
}

/* =========================================================
   COMPLETE BUTTON
   ========================================================= */
   function continueAfterChapter() {
    chapterComplete.classList.add("hidden");

    const gameScreen = document.getElementById("gameScreen");
    const islandHome = document.getElementById("islandHome");

    if (gameScreen) {
        gameScreen.classList.add("hidden");
    }

    if (islandHome) {
        islandHome.classList.remove("hidden");
    }
}

/* =========================================================
   COUNTERS
   ========================================================= */

function updateCounters() {
    storyStars.textContent = foundStoryStars.length;
    secretStars.textContent = foundSecretStars.length;
}

/* =========================================================
   MAP
   ========================================================= */

function updateMap() {
    map.innerHTML = "";

    for (let day = 1; day <= 15; day++) {
        const item = document.createElement("div");
        item.className = "map-day";

        const story = storyDays[day];

        if (!story) {
            continue;
        }

        const unlocked = isDayUnlockedByDate(day);

        if (completedDays.includes(day)) {
            item.classList.add("completed");
        }

        if (day === currentDay) {
            item.classList.add("current");
        }

        if (!unlocked) {
            item.classList.add("locked");
        }

        const star = story.star ? "⭐" : "❄️";

        const status = completedDays.includes(day)
            ? "Пройдено ✓"
            : unlocked
                ? "Доступен"
                : "Откроется " + day + " декабря";

        item.innerHTML = `
            <span class="map-star">
                ${unlocked ? star : "🔒"}
            </span>

            <strong>День ${day}</strong>

            <br>

            <small>${story.title}</small>

            <br>

            <small class="map-status">${status}</small>
        `;

        map.appendChild(item);
    }
}

/* =========================================================
   JOURNAL
   ========================================================= */

function updateJournal() {
    journalList.innerHTML = "";

    for (let day = 1; day <= 15; day++) {
        const story = storyDays[day];

        const item = document.createElement("div");

        if (!story) {
            item.className = "journal-entry locked";
            item.innerHTML = `🔒 День ${day}<br><small>Продолжение скоро появится.</small>`;
            journalList.appendChild(item);
            continue;
        }

        const completed = completedDays.includes(day);

        item.className = "journal-entry";

        if (completed) {
            item.classList.add("completed");

            item.innerHTML = `
                <strong>
                    ⭐ День ${day} — ${story.title}
                </strong>

                <br>

                <small>${story.task}</small>
            `;
        } else {
            item.classList.add("locked");

            item.innerHTML = `
                🔒 День ${day}
                <br>
                <small>Эта глава ещё не открыта.</small>
            `;
        }

        journalList.appendChild(item);
    }
}

/* =========================================================
   TEST MODE
   ========================================================= */

function setupTestMode() {
    if (!DEV_MODE) {
        testPanel.classList.add("hidden");
        return;
    }

    testPanel.classList.remove("hidden");
    testDaySelect.innerHTML = "";

    for (let day = 1; day <= 15; day++) {
        const option = document.createElement("option");

        option.value = day;
        option.textContent = `День ${day}`;

        testDaySelect.appendChild(option);
    }

    testDaySelect.value = currentDay;
}

/* =========================================================
   RESET
   ========================================================= */

function resetGame() {
    const confirmed = confirm(
        "Сбросить весь прогресс события?"
    );

    if (!confirmed) {
        return;
    }

    localStorage.removeItem("starkisss_newyear26");
    location.reload();
}

/* =========================================================
   MAP / JOURNAL BUTTONS
   ========================================================= */

mapButton.addEventListener("click", () => {
    updateMap();
    mapOverlay.classList.remove("hidden");
});

journalButton.addEventListener("click", () => {
    updateJournal();
    journalOverlay.classList.remove("hidden");
});

closeMap.addEventListener("click", () => {
    mapOverlay.classList.add("hidden");
});

closeJournal.addEventListener("click", () => {
    journalOverlay.classList.add("hidden");
});

/* =========================================================
   BUTTON EVENTS
   ========================================================= */

startButton.addEventListener("click", startGame);

nicknameInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        startGame();
    }
});

nextButton.addEventListener("click", nextScene);

backButton.addEventListener("click", previousScene);

completeButton.addEventListener("click", continueAfterChapter);

testDayButton.addEventListener("click", () => {
    const day = Number(testDaySelect.value);
    loadDay(day);
});

resetButton.addEventListener("click", resetGame);

/* =========================================================
   INIT
   ========================================================= */

loadGame();

setupTestMode();

updateCounters();

updateMap();

updateJournal();

if (playerNickname) {
    nicknameInput.value = playerNickname;
}

console.log("⭐ Starkisss Shop New Year 2026 loaded!");

/* =========================================================
   ПЕРЕХОДЫ С КАРТЫ ОСТРОВОВ
   ========================================================= */

const islandHomeScreen = document.getElementById("islandHome");
const gameScreen = document.getElementById("gameScreen");

const workshopIslandButton = document.getElementById("workshopIsland");
const winterForestIslandButton = document.getElementById("winterForestIsland");

// Открываем игру из мастерской Старки
workshopIslandButton.addEventListener("click", () => {
    islandHomeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
});

// Открываем Зимний лес после прохождения первого дня
winterForestIslandButton.addEventListener("click", () => {

    if (!completedDays.includes(1)) {
        alert("❄️ Сначала закончи историю в мастерской Старки!");
        return;
    }

    islandHomeScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    loadDay(2);
});