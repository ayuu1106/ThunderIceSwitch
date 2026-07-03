// ==============================
// Thunder Ice Switch
// script.js
// ==============================
const thunderButton = document.getElementById("thunder");
const iceButton = document.getElementById("ice");
// 保存キー
const STORAGE_KEYS = {
    thunder: "thunderState",
    ice: "iceState"
};
// ------------------------------
// ボタン表示更新
// ------------------------------
function updateButton(button, isOn) {
    const status = button.querySelector(".status");
    if (isOn) {
        button.classList.remove("off");
        button.classList.add("on");
        status.textContent = "踏む";
    } else {
        button.classList.remove("on");
        button.classList.add("off");
        status.textContent = "踏まない";
    }
}
// ------------------------------
// 状態読み込み
// ------------------------------
let thunderState =
    localStorage.getItem(STORAGE_KEYS.thunder) === "true";
let iceState =
    localStorage.getItem(STORAGE_KEYS.ice) === "true";
updateButton(thunderButton, thunderState);
updateButton(iceButton, iceState);
// ------------------------------
// バイブレーション
// ------------------------------
function vibrate() {
    if ("vibrate" in navigator) {
        navigator.vibrate(30);
    }
}
// ------------------------------
// 雷ボタン
// ------------------------------
thunderButton.addEventListener("click", () => {
    thunderState = !thunderState;
    updateButton(thunderButton, thunderState);
    localStorage.setItem(
        STORAGE_KEYS.thunder,
        thunderState
    );
    vibrate();
});
// ------------------------------
// 氷ボタン
// ------------------------------
iceButton.addEventListener("click", () => {
    iceState = !iceState;
    updateButton(iceButton, iceState);
    localStorage.setItem(
        STORAGE_KEYS.ice,
        iceState
    );
    vibrate();
});