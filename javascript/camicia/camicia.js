//
// This is only a SKELETON file for the 'Camicia' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export const simulateGame = (deckA, deckB) => {
  const playerA = "Player A";
  const playerB = "Player B";
  const paymentCards = {
    J: 1,
    Q: 2,
    K: 3,
    A: 4,
  };

  const gameState = {
    [playerA]: [...deckA],
    [playerB]: [...deckB],
    pile: [],
    currentTurn: playerA,
    cardsPlayed: 0,
    tricks: 0,
    penaltyRemaining: 0,
    lastPaymentCardOwner: "",
  };

  const seenRoundStates = new Set();

  function opponent(player) {
    return player === playerA ? playerB : playerA;
  }

  function isPaymentCard(card) {
    return card in paymentCards;
  }

  function normalizedCard(card) {
    return isPaymentCard(card) ? card : "N";
  }

  function buildRoundStateKey() {
    const deckAState = gameState[playerA].map(normalizedCard).join(",");
    const deckBState = gameState[playerB].map(normalizedCard).join(",");
    return `${deckAState}|${deckBState}|${gameState.currentTurn}`;
  }

  function result(status) {
    return {
      status,
      cards: gameState.cardsPlayed,
      tricks: gameState.tricks,
    };
  }

  function collectPile(winner) {
    gameState[winner].push(...gameState.pile);
    gameState.pile = [];
    gameState.tricks += 1;
    gameState.penaltyRemaining = 0;
    gameState.lastPaymentCardOwner = "";
    gameState.currentTurn = winner;

    if (gameState[playerA].length === 0 || gameState[playerB].length === 0) {
      return result("finished");
    }

    return null;
  }

  while (true) {
    if (gameState.pile.length === 0 && gameState.penaltyRemaining === 0) {
      const roundState = buildRoundStateKey();
      if (seenRoundStates.has(roundState)) {
        return result("loop");
      }

      seenRoundStates.add(roundState);
    }

    const activePlayer = gameState.currentTurn;
    const activeDeck = gameState[activePlayer];

    if (activeDeck.length === 0) {
      const winner = opponent(activePlayer);
      const finished = collectPile(winner);
      if (finished) {
        return finished;
      }
      continue;
    }

    const card = activeDeck.shift();
    gameState.pile.push(card);
    gameState.cardsPlayed += 1;

    if (gameState.penaltyRemaining > 0) {
      if (isPaymentCard(card)) {
        gameState.lastPaymentCardOwner = activePlayer;
        gameState.penaltyRemaining = paymentCards[card];
        gameState.currentTurn = opponent(activePlayer);
      } else {
        gameState.penaltyRemaining -= 1;
        if (gameState.penaltyRemaining === 0) {
          const finished = collectPile(gameState.lastPaymentCardOwner);
          if (finished) {
            return finished;
          }
        }
      }

      continue;
    }

    if (isPaymentCard(card)) {
      gameState.lastPaymentCardOwner = activePlayer;
      gameState.penaltyRemaining = paymentCards[card];
      gameState.currentTurn = opponent(activePlayer);
    } else {
      gameState.currentTurn = opponent(activePlayer);
    }
  }
};
