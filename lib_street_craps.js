// import statement(s)
import { Dice } from './lib_dice.js';
// private
class StreetCraps {
  constructor() {
    this.dice = new Dice();
    this.point = 0;
    this.isGameOver = false;
    this.message = "";
  }

  rollDice() {
    if (this.isGameOver) return;
    const total = this.dice.roll();
    if (this.point === 0) {
      this.handleComeOutRoll(total);
    } else {
      this.handlePointRoll(total);
    }
    return total;
  }

  handleComeOutRoll(total) {
    if (total === 7 || total === 11) {
      this.message = `You rolled ${total}. You win!`;
      this.isGameOver = true;
    } else if ([2, 3, 12].includes(total)) {
      this.message = `You rolled ${total}. You lose!`;
      this.isGameOver = true;
    } else {
      this.point = total;
      this.message = `Your point is ${this.point}. Keep rolling until you roll ${this.point} again to win, or 7 to lose.`;
    }
  }

  handlePointRoll(total) {
     if (total === this.point) {
      this.message = `You rolled ${total}. You win!`;
      this.isGameOver = true;
    } else if (total === 7) {
      this.message = `You rolled 7 before your point. You lose!`;
      this.isGameOver = true;
    } else {
      this.message = `You rolled ${total}. Keep going!`;
    }
  }

  resetGame() {
    this.point = 0;
    this.isGameOver = false;
    this.message = '';
  }
}

// public
export const game = new StreetCraps();