const board = document.getElementById("game-board");
const scoreElement = document.getElementById("score");
const restartBtn = document.getElementById("restart-btn");

// Danh sách các cặp emoji
const cardsData = ['🐶', '🐶', '🐱', '🐱', '🦁', '🦁', '🦊', '🦊', '🐸', '🐸', '🐵', '🐵'];

let hasFlippedCard = false; // Trạng thái: Đã lật lá thứ nhất chưa?
let lockBoard = false;       // Trạng thái: Khóa bảng khi đang đợi úp bài sai
let firstCard, secondCard;  // Lưu trữ 2 lá bài đang được chọn
let score = 0;

// 1. Khởi tạo và trộn bài
function initGame() {
    board.innerHTML = ""; // Xóa các lá bài cũ nếu có
    score = 0;
    scoreElement.innerText = `Điểm: ${score}`;
    hasFlippedCard = false;
    lockBoard = false;

    // Trộn mảng dữ liệu ngẫu nhiên (Fisher-Yates Shuffle)
    const shuffledCards = [...cardsData].sort(() => Math.random() - 0.5);

    // Tạo HTML cho từng lá bài và chèn vào board
    shuffledCards.forEach(emoji => {
        const cardElement = document.createElement("div");
        cardElement.classList.add("card");
        cardElement.dataset.name = emoji; // Dùng thuộc tính data- để so sánh sau này

        cardElement.innerHTML = `
            <div class="card-front">${emoji}</div>
            <div class="card-back">❓</div>
        `;

        cardElement.addEventListener("click", flipCard);
        board.appendChild(cardElement);
    });
}

// 2. Hàm xử lý khi click lật bài
function flipCard() {
    if (lockBoard) return; // Nếu đang khóa bảng thì không cho click
    if (this === firstCard) return; // Bấm lại chính lá bài đang mở thì bỏ qua

    this.classList.add("flipped");

    if (!hasFlippedCard) {
        // Đây là lá bài đầu tiên được lật
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // Đây là lá bài thứ hai
    secondCard = this;
    checkForMatch();
}

// 3. Kiểm tra xem 2 lá bài có giống nhau không
function checkForMatch() {
    let isMatch = firstCard.dataset.name === secondCard.dataset.name;

    if (isMatch) {
        disableCards(); // Nếu đúng: Giữ nguyên và ngắt sự kiện click
    } else {
        unflipCards(); // Nếu sai: Úp chúng xuống lại
    }
}

// 4. Xử lý khi chọn đúng cặp bài
function disableCards() {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);

    score += 10;
    scoreElement.innerText = `Điểm: ${score}`;

    resetBoard();

    // Kiểm tra xem đã thắng chưa (đạt tối đa 60 điểm cho 6 cặp)
    if (score === 60) {
        setTimeout(() => alert("Chúc mừng! Bạn đã chiến thắng!"), 500);
    }
}

// 5. Xử lý úp bài xuống khi chọn sai
function unflipCards() {
    lockBoard = true; // Khóa bảng không cho người chơi click lá khác

    setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");

        resetBoard(); // Mở khóa bảng sau khi úp xong
    }, 1000); // Chờ 1 giây (1000ms) để người chơi kịp nhìn
}

// 6. Reset lại các biến trạng thái sau mỗi lượt lật cặp bài
function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// Lắng nghe sự kiện nút chơi lại
restartBtn.addEventListener("click", initGame);

// Chạy game lần đầu tiên khi tải trang
initGame();