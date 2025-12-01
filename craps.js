// import statement(s)
import { game } from './lib_street_craps.js';
const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    getElement("#new_game").addEventListener("click", () => {
        // start new game
        game.resetGame();

        // update page
        getElement("#roll").disabled = false;
        getElement("#new_game").disabled = true;
        getElement("#point").textContent = "0";
        getElement("#current_roll").textContent = "0";
        getElement("#message").textContent = "";
    });

    getElement("#roll").addEventListener("click", () => {
        // roll, check if users wins or loses
        const total = game.rollDice();

        // update page
        getElement("#current_roll").textContent = total;
        getElement("#message").textContent = game.message;
        getElement("#point").textContent = game.point;
        // update page
        if (game.isGameOver) {
            getElement("#roll").disabled = true;
            getElement("#new_game").disabled = false;
        }
    });
}); 