
/* =================================================
   VANILLE SWEET WONDERLAND
   3D GLOSSY MEMORY GAME
   Compatible with checkout.html
================================================= */

(() => {
    "use strict";

    // =============================================
    // 01. ELEMENTS
    // =============================================

    const $ = id => document.getElementById(id);

    const modal = $("game-modal");
    const openButton = $("open-game-btn");
    const closeButton = $("close-game");

    const grid = $("memory-grid");
    const message = $("game-message");
    const result = $("game-result");

    const scoreText = $("game-score");
    const movesText = $("game-moves");
    const pairsText = $("game-pairs");

    const wonCode = $("won-code");
    const useVoucherButton = $("use-voucher-btn");

    const voucherInput = $("voucher-code");
    const applyVoucherButton = $("apply-voucher");

    // Check HTML compatibility

    const requiredElements = [
        modal,
        openButton,
        closeButton,
        grid,
        message,
        result,
        scoreText,
        movesText,
        pairsText,
        wonCode,
        useVoucherButton
    ];

    if (requiredElements.some(element => !element)) {

        console.error(
            "VANILLE: Mini Game HTML is missing required elements."
        );

        return;

    }

    // =============================================
    // 02. GAME CONFIGURATION
    // =============================================


const FOODS = [
    { id: "strawberry", emoji: "🍓", name: "STRAWBERRY" },
    { id: "cake", emoji: "🍰", name: "CAKE" },
    { id: "cupcake", emoji: "🧁", name: "CUPCAKE" },
    { id: "croissant", emoji: "🥐", name: "CROISSANT" },
    { id: "macaron", emoji: "🍪", name: "MACARON" },
    { id: "cherry", emoji: "🍒", name: "CHERRY" },
    { id: "donut", emoji: "🍩", name: "DONUT" },
    { id: "peach", emoji: "🍑", name: "PEACH" }
];


    /*
       Các mã Voucher bên dưới cần được
       khai báo tương ứng trong checkout.js.
    */

    const VOUCHERS = [
        "VANILLE10",
        "VANILLE15",
        "FREESHIP"
    ];

    const STORAGE_KEY = "vanille_won_code";

    // =============================================
    // 03. GAME STATE
    // =============================================

    let firstCard = null;

    let moves = 0;
    let score = 0;
    let matchedPairs = 0;

    let locked = false;
    let gameFinished = false;

    let currentVoucher = null;

    let mismatchTimer = null;
    let finishTimer = null;

    // =============================================
    // 04. SHUFFLE
    // =============================================

    function shuffle(array) {

        const result = [...array];

        for (let i = result.length - 1; i > 0; i--) {

            const j = Math.floor(
                Math.random() * (i + 1)
            );

            [result[i], result[j]] =
                [result[j], result[i]];

        }

        return result;

    }

    // =============================================
    // 05. UPDATE GAME STATS
    // =============================================

    function updateStats() {

        scoreText.textContent = score;
        movesText.textContent = moves;

        pairsText.textContent =
            `${matchedPairs}/${FOODS.length}`;

    }

    // =============================================
    // 06. CREATE MEMORY CARD
    // =============================================

    function createCard(food) {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "vg-card";

        card.setAttribute(
            "aria-label",
            "Thẻ bí mật"
        );

        const inner = document.createElement("span");

        inner.className = "vg-card-inner";

        const back = document.createElement("span");

        back.className =
            "vg-card-face vg-card-back";

        const front = document.createElement("span");

        front.className =
            "vg-card-face vg-card-front";

        const foodIcon = document.createElement("span");

        foodIcon.className = "vg-food";
        foodIcon.textContent = food.emoji;

        const foodName = document.createElement("small");

        foodName.textContent = food.name;

        front.append(foodIcon, foodName);

        inner.append(back, front);

        card.appendChild(inner);

        card.addEventListener("click", () => {

            flipCard(card, food);

        });

        return card;

    }

    // =============================================
    // 07. RESET GAME
    // =============================================

    function resetGame() {

        if (mismatchTimer !== null) {

            clearTimeout(mismatchTimer);
            mismatchTimer = null;

        }

        if (finishTimer !== null) {

            clearTimeout(finishTimer);
            finishTimer = null;

        }

        firstCard = null;

        moves = 0;
        score = 0;
        matchedPairs = 0;

        locked = false;
        gameFinished = false;

        currentVoucher = null;

        result.classList.add("hidden");
        grid.classList.remove("hidden");

        message.textContent =
            "Thỏ trắng đang chờ bạn khám phá những chiếc bánh! 🐰";

        // 4 types of desserts = 8 cards

        const cards = shuffle([
            ...FOODS,
            ...FOODS
        ]);

        grid.replaceChildren();

        cards.forEach(food => {

            grid.appendChild(
                createCard(food)
            );

        });

        updateStats();

    }

    // =============================================
    // 08. FLIP CARD
    // =============================================

    function flipCard(card, food) {

        if (locked || gameFinished) return;

        if (
            card.classList.contains("is-flipped") ||
            card.classList.contains("is-matched")
        ) {
            return;
        }

        // Reveal card

        card.classList.add("is-flipped");

        card.setAttribute(
            "aria-label",
            food.name
        );

        // First selection

        if (!firstCard) {

            firstCard = {
                card: card,
                food: food
            };

            return;

        }

        // Second selection

        moves++;

        const secondCard = {
            card: card,
            food: food
        };

        locked = true;

        updateStats();

        // =========================================
        // MATCH FOUND
        // =========================================

        if (firstCard.food.id === secondCard.food.id) {

            firstCard.card.classList.add("is-matched");

            secondCard.card.classList.add("is-matched");

            firstCard.card.disabled = true;
            secondCard.card.disabled = true;

            matchedPairs++;

            score += 50;

            message.textContent =
                "YAY! Bạn tìm đúng cặp bánh rồi! ✨";

            firstCard = null;

            locked = false;

            updateStats();

            // All pairs found

            if (matchedPairs === FOODS.length) {

                gameFinished = true;

                message.textContent =
                    "Thỏ trắng đã tìm được kho báu bánh ngọt! 💗";

                finishTimer = setTimeout(() => {

                    finishGame();

                }, 800);

            }

            return;

        }

        // =========================================
        // WRONG MATCH
        // =========================================

        const previousCard = firstCard;

        firstCard = null;

        message.textContent =
            "Ôi, chưa đúng rồi! Thử thêm lần nữa nhé! 🍓";

        mismatchTimer = setTimeout(() => {

            previousCard.card.classList.remove(
                "is-flipped"
            );

            secondCard.card.classList.remove(
                "is-flipped"
            );

            previousCard.card.setAttribute(
                "aria-label",
                "Thẻ bí mật"
            );

            secondCard.card.setAttribute(
                "aria-label",
                "Thẻ bí mật"
            );

            locked = false;

            mismatchTimer = null;

            message.textContent =
                "Tìm thêm một cặp bánh nào! 🐰";

        }, 850);

    }

    // =============================================
    // 09. FINISH GAME
    // =============================================

    function finishGame() {

        if (!gameFinished) return;

        // Random voucher

        const randomIndex = Math.floor(
            Math.random() * VOUCHERS.length
        );

        currentVoucher = VOUCHERS[randomIndex];

        score += 100;

        updateStats();

        // Hide cards

        grid.classList.add("hidden");

        // Show winning result

        message.textContent =
            "CHÚC MỪNG! Bạn đã hoàn thành thử thách! 🎉";

        wonCode.textContent = currentVoucher;

        result.classList.remove("hidden");

        // Save voucher

        try {

            localStorage.setItem(
                STORAGE_KEY,
                currentVoucher
            );

            localStorage.setItem(
                "vanille_won_time",
                new Date().toISOString()
            );

        } catch (error) {

            console.warn(
                "VANILLE: Cannot save voucher.",
                error
            );

        }

        finishTimer = null;

    }

    // =============================================
    // 10. OPEN GAME
    // =============================================

    function openGame() {

        resetGame();

        modal.classList.add("active");

        modal.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }

    // =============================================
    // 11. CLOSE GAME
    // =============================================

    function closeGame() {

        modal.classList.remove("active");

        modal.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";

        openButton.focus();

    }

    // =============================================
    // 12. USE VOUCHER
    // =============================================

    function useVoucher() {

        if (!currentVoucher) return;

        if (!voucherInput || !applyVoucherButton) {

            console.error(
                "VANILLE: Checkout voucher elements missing."
            );

            return;

        }

        // Fill checkout voucher input

        voucherInput.value = currentVoucher;

        voucherInput.dispatchEvent(
            new Event("input", {
                bubbles: true
            })
        );

        voucherInput.dispatchEvent(
            new Event("change", {
                bubbles: true
            })
        );

        // Close popup

        closeGame();

        // Activate checkout voucher

        applyVoucherButton.click();

    }

    // =============================================
    // 13. EVENT LISTENERS
    // =============================================

    openButton.addEventListener(
        "click",
        openGame
    );

    closeButton.addEventListener(
        "click",
        closeGame
    );

    useVoucherButton.addEventListener(
        "click",
        useVoucher
    );

    // Click outside popup

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            closeGame();

        }

    });

    // ESC key

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            modal.classList.contains("active")
        ) {

            closeGame();

        }

    });

    // =============================================
    // 14. INITIALIZE
    // =============================================

    modal.setAttribute(
        "aria-hidden",
        "true"
    );

    console.log(
        "🐰 VANILLE SWEET WONDERLAND READY!"
    );

})();
