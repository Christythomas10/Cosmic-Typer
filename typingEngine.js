export class TypingEngine {
  constructor(text) {
    this.text = text;
    this.index = 0;
    this.startTime = null;
  }

  input(char) {
    if (!this.startTime) this.startTime = Date.now();
    this.index++;
  }

  get wpm() {
    const minutes = (Date.now() - this.startTime) / 60000;
    return Math.round((this.index / 5) / minutes);
  }
}
