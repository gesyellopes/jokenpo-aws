const express = require('express');
const app = express();

app.use(express.json());

const choices = ['pedra', 'papel', 'tesoura'];

/**
 * @route POST /play
 * @param {jogada: string} body
 */
app.post('/play', (req, res) => {
  const playerMove = req.body.jogada;
  const botMove = choices[Math.floor(Math.random() * choices.length)];

  const result = getResult(playerMove, botMove);
  res.json({ resultado: result, jogada_bot: botMove });
});

function getResult(player, bot) {
  if (player === bot) return 'Empate';
  if ((player === 'pedra' && bot === 'tesoura') ||
      (player === 'papel' && bot === 'pedra') ||
      (player === 'tesoura' && bot === 'papel')) return 'Você ganhou';
  return 'Você perdeu';
}

module.exports = app;
