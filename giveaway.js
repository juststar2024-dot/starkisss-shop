
const SUPABASE_URL = "https://kyqmarqtduhqndbnsfer.supabase.co";
const SUPABASE_KEY = "sb_publishable_p4iG7aCbUOU_hclOhVh6wg_uxaCo92g";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const giveawayTableBody = document.getElementById("giveawayTableBody");


async function loadGiveaway() {

    const { data, error } = await supabaseClient
        .from("giveaway_participants")
        .select("nickname, tickets")
        .order("tickets", { ascending: false })
        .order("nickname", { ascending: true });

    if (error) {

        console.error("Ошибка загрузки розыгрыша:", error);

        showGiveawayMessage(
            "Не удалось загрузить участников. Попробуй обновить страницу.",
            "giveaway-error"
        );

        return;
    }

    if (!data || data.length === 0) {

        showGiveawayMessage(
            "Пока участников нет. Скоро здесь появится таблица!",
            "giveaway-empty"
        );

        return;
    }

    giveawayTableBody.replaceChildren();

    data.forEach((participant, index) => {
    const row = document.createElement("tr");
    

    // Место
    const placeCell = document.createElement("td");
    placeCell.className = "giveaway-place";

    const placeNumber = index + 1;

    if (placeNumber === 1) {
        placeCell.classList.add("place-first");
    } else if (placeNumber === 2) {
        placeCell.classList.add("place-second");
    } else if (placeNumber === 3) {
        placeCell.classList.add("place-third");
    }

    placeCell.textContent = placeNumber;

    if (placeNumber === 1) {
    row.classList.add("row-first");
} else if (placeNumber === 2) {
    row.classList.add("row-second");
} else if (placeNumber === 3) {
    row.classList.add("row-third");
}

    // Никнейм
    const nicknameCell = document.createElement("td");

    const nicknameFrame = document.createElement("span");
    nicknameFrame.className = "giveaway-nickname";
    nicknameFrame.textContent = participant.nickname;

    nicknameCell.appendChild(nicknameFrame);

    // Количество звёзд
    const ticketsCell = document.createElement("td");
ticketsCell.className = "giveaway-tickets";

const ticketsCount = document.createElement("span");
ticketsCount.textContent = `× ${participant.tickets}`;

const star = document.createElement("span");
star.className = "giveaway-star";
star.textContent = "✦";

ticketsCell.appendChild(ticketsCount);
ticketsCell.appendChild(star);

    row.appendChild(placeCell);
    row.appendChild(nicknameCell);
    row.appendChild(ticketsCell);

    giveawayTableBody.appendChild(row);
});

}


function showGiveawayMessage(message, className) {

    giveawayTableBody.replaceChildren();

    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 3;
    cell.className = className;
    cell.textContent = message;

    row.appendChild(cell);
    giveawayTableBody.appendChild(row);

}


loadGiveaway();
