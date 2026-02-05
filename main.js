import { TypingEngine } from "./game/typingEngine.js";
import { renderText, updateWPM } from "./game/ui.js";

const socket = io();

const engine = new TypingEngine("the quick brown fox");

engine.onUpdate = stats => {
  updateWPM(stats.wpm);
  socket.emit("progress", stats);
};

renderText(engine.text);
