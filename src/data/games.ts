export interface SpokenGame {
  id: string;
  title: string;
  players: string;
  rules: string[];
  example: string;
}

export interface CardGame {
  id: string;
  title: string;
  players: string;
  setup: string;
  rules: string[];
  scoring: string;
}

export interface BoardGame {
  id: string;
  title: string;
  diagram: string;
  rules: string[];
}

export interface Riddle {
  id: string;
  kind: "riddle" | "lateral" | "brainteaser";
  question: string;
  answer: string;
}

export const spokenGames: SpokenGame[] = [
  { id: "twenty-questions", title: "20 Questions", players: "2 or more", rules: ["One player thinks of a person, place, or thing and says which of those three it is.", "The others ask up to 20 yes-or-no questions.", "A correct guess wins. If nobody guesses in 20 questions, the thinker wins."], example: "“Is it alive?” “Yes.” “Is it an animal?” “Yes.”" },
  { id: "i-spy", title: "I Spy", players: "2 or more", rules: ["One player says “I spy with my little eye something beginning with…” and gives a letter.", "The others guess things they can see.", "The first correct guess sets the next puzzle."], example: "“Something beginning with C.” Answer: curtain." },
  { id: "categories", title: "Categories", players: "3 or more", rules: ["Choose a category, such as rivers, foods, or towns.", "Each player in turn names one item that has not been used.", "A player who repeats, hesitates too long, or names a wrong item is out."], example: "UK rivers: Thames, Severn, Shannon, Clyde." },
  { id: "botticelli", title: "Botticelli", players: "3 or more", rules: ["One player chooses a famous person and gives only the first letter of the surname.", "Others ask yes-or-no questions that themselves contain a famous name with that letter.", "If the thinker cannot answer, the asker may make a direct guess. A wrong guess passes the turn."], example: "Letter D. “Are you a scientist who discovered penicillin?”" },
  { id: "contact", title: "Contact", players: "3 or more", rules: ["The setter thinks of a word and gives the first letter.", "Others offer clues for words with that start. If two players guess the same clue-word, they say Contact.", "The setter must then say the next letter, unless they can guess the clue first."], example: "Start T. Clue: “A yellow fruit.” Contact on banana? No, that does not start with T." },
  { id: "mafia", title: "Mafia / Werewolf", players: "7 or more", rules: ["Write role cards: Villager, Werewolf, Doctor, and Seer. Deal them face down. Two werewolves is usual for 7 to 10 players.", "Narrator script, night: “Everyone close your eyes. Werewolves, open your eyes and choose a victim. Werewolves, close your eyes. Doctor, open your eyes and choose someone to protect. Seer, open your eyes and point to one person; I will nod or shake my head.”", "Narrator script, day: “Everyone wake. Last night this person was taken.” The village debates and votes. The player with most votes is removed and shows their card.", "Villagers win when every werewolf is out. Werewolves win when they equal or outnumber the remaining villagers.", "The narrator does not play. Dead players stay silent."], example: "Narrator: “Night falls. Werewolves, open your eyes.”" },
  { id: "charades", title: "Charades", players: "4 or more", rules: ["Split into teams. One player acts a title, phrase, or name with no words and no pointing at objects that spell the answer.", "The team guesses against a time limit.", "Teams take turns. Highest score wins."], example: "Mime a book, then two words, for a film title." },
  { id: "story-chain", title: "Story-Chain", players: "3 or more", rules: ["The first player starts a story with one sentence.", "Each player adds one sentence that follows from the last.", "Stop when the story reaches an ending, or after a set number of rounds."], example: "“The ferry did not come, so we walked the coast path.”" },
  { id: "two-truths", title: "Two Truths and a Lie", players: "3 or more", rules: ["Each player says three statements about themselves: two true, one false.", "The others vote on which is the lie.", "A point for each player who spots the lie, and a point for the speaker if most people are fooled."], example: "“I have climbed Snowdon. I can whistle with two fingers. I once kept goats.”" },
  { id: "ghost", title: "Ghost", players: "3 or more", rules: ["Players add one letter at a time, building a word.", "A player who completes a word of four or more letters loses the round.", "A player who adds a letter that cannot lead to a real word also loses. Challenge if you doubt them."], example: "C-A-R-E is a completed word, so the player who added E loses." },
  { id: "word-chain", title: "Geography / Word Chain", players: "2 or more", rules: ["Name a place, or any word.", "The next player must start with the last letter of the previous word.", "No repeats. A player who fails is out."], example: "Dublin → Norwich → Hove → Eastbourne." },
  { id: "memory-tray", title: "Memory Tray", players: "2 or more", rules: ["Place 10 to 20 small objects on a tray or cloth and let everyone look for one minute.", "Cover the tray. Each player lists as many objects as they can.", "Most correct items wins."], example: "Key, spoon, button, pebble, pencil." },
  { id: "simon-says", title: "Simon Says", players: "3 or more", rules: ["One player gives actions. Obey only if the instruction starts with “Simon says”.", "A player who moves on an instruction without those words is out.", "Last player standing wins."], example: "“Simon says touch your knees.” Then: “Jump.”" },
  { id: "buzz", title: "Buzz", players: "3 or more", rules: ["Count upward in turn.", "Replace any number containing 7, or divisible by 7, with “Buzz”.", "A mistake puts that player out."], example: "5, 6, Buzz, 8." },
  { id: "consequences", title: "Consequences", players: "4 or more", rules: ["Each player writes or says a name, then folds or passes the story on.", "Continue with “met”, another name, a place, what they said, and what the world said.", "Read the mixed stories aloud."], example: "“Asha met Tom in the bothy. He said the stove is lit.”" },
  { id: "hangman-spoken", title: "Spoken Hangman", players: "2 or more", rules: ["One player thinks of a word and announces how many letters it has.", "Others guess letters. A wrong guess adds one mark toward a limit, usually 10.", "Guess the word before the marks run out."], example: "Word of 5 letters. Guess A. The setter says where A appears." },
];

export const cardGames: CardGame[] = [
  { id: "rummy", title: "Rummy", players: "2 to 4", setup: "Deal 7 cards each for 3 or 4 players, or 10 each for 2 players. Turn one card to start the discard pile.", rules: ["On your turn draw from the stock or the discard pile.", "Lay sets of three or four equal ranks, or runs of three or more in one suit.", "Discard one card. First player to lay all cards wins the hand."], scoring: "Losers score the value of cards left in hand. Face cards count 10, aces 1. Play to 100." },
  { id: "gin-rummy", title: "Gin Rummy", players: "2", setup: "Deal 10 cards each. Turn one card as the first discard.", rules: ["Draw one card and discard one.", "Melds are sets or runs. Unmatched cards are deadwood.", "A player may knock when deadwood is 10 or less. Gin means no deadwood."], scoring: "The knocker scores the difference in deadwood. Gin scores 25 extra. Undercut scores the difference plus 25. Game is 100." },
  { id: "cribbage", title: "Cribbage", players: "2", setup: "Deal 6 cards each. Each player discards 2 to the dealer’s crib. Cut for a starter card.", rules: ["Play cards in turn, keeping a running total that must not pass 31.", "Score 15s, pairs, runs, and 31 during the play.", "Then score each hand and the crib with the starter: combinations to 15, pairs, runs, flushes, and his nob."], scoring: "Fifteen-two, fifteen-four: 2 points each. Pair 2, three of a kind 6, four of a kind 12. Run of 3 scores 3. Flush 4 in hand, 5 with starter. His nob, a jack of the starter suit, scores 1. Game is 121." },
  { id: "hearts", title: "Hearts", players: "4", setup: "Deal 13 cards each.", rules: ["Pass three cards before the hand, rotating direction each hand.", "Follow suit if you can. The highest card of the suit led wins the trick.", "Hearts cannot be led until a heart has been played, unless the player has only hearts."], scoring: "Each heart scores 1. The queen of spades scores 13. If one player takes all 26, that player scores 0 and the others score 26. Lowest score wins when someone reaches 100." },
  { id: "spades", title: "Spades", players: "4, in pairs", setup: "Deal 13 cards each. Spades are always trumps.", rules: ["Each player bids the number of tricks they expect to take.", "Follow suit. A spade beats any other suit.", "Partners combine their bids and their tricks."], scoring: "A pair scores 10 per bid trick if they make the bid, plus 1 per overtrick. Missing the bid loses 10 per bid trick. Bags, the overtricks, cost 100 if a pair collects 10. Game is usually 500." },
  { id: "shithead", title: "Shithead / Palace", players: "2 to 5", setup: "Deal 3 face-down cards, 3 face-up on top of them, and 3 cards to the hand.", rules: ["Play a card equal or higher than the top card, or a special card.", "A 2 resets the pile. A 10 clears the pile. Four of a kind also clears.", "If you cannot play, pick up the pile. Play hand cards first, then face-up, then face-down."], scoring: "The last player left with cards loses and is the shithead. No points are required." },
  { id: "cheat", title: "Cheat / BS", players: "3 or more", setup: "Deal the whole pack as evenly as possible.", rules: ["Players discard face down, claiming a rank, starting with aces and moving upward.", "Any player may call Cheat. If the claim was false, the discarder picks up the pile. If it was true, the caller picks up the pile."], scoring: "First player to get rid of all cards wins." },
  { id: "klondike", title: "Solitaire / Klondike", players: "1", setup: "Deal seven tableau piles with 1 to 7 cards, only the top card face up. The rest is the stock.", rules: ["Build tableau down in alternating colours.", "Move an ace to a foundation and build up in suit.", "Turn stock cards one or three at a time onto the waste. Only the top waste card is playable."], scoring: "Win by moving all cards to the four foundations." },
  { id: "snap", title: "Snap", players: "2 or more", setup: "Deal the pack face down. Each player turns cards onto their own pile.", rules: ["When two top cards match in rank, the first player to call Snap takes both piles.", "A wrong Snap gives cards to the other players."], scoring: "The player who collects the whole pack wins." },
  { id: "crazy-eights", title: "Crazy Eights", players: "2 to 5", setup: "Deal 5 cards each, or 7 for two players. Turn one card to start the discard.", rules: ["Play a card matching the suit or rank of the top card.", "An eight is wild and lets the player name the next suit.", "If you cannot play, draw until you can."], scoring: "First player out wins. Others score face cards 10, aces 1, eights 50, other cards face value." },
  { id: "whist", title: "Whist", players: "4, in pairs", setup: "Deal 13 cards each. The last card, dealt to the dealer, sets trumps.", rules: ["Follow suit. Highest card of the suit led wins, unless a trump is played.", "Partners sit opposite."], scoring: "Tricks above 6 score 1 each. Play to 5 points, or agree a target." },
  { id: "blackjack", title: "Blackjack", players: "2 or more, one dealer", setup: "Deal 2 cards to each player and the dealer. One dealer card is face up.", rules: ["Cards count face value. Face cards count 10. An ace counts 1 or 11.", "Players may draw to get closer to 21 without going over.", "The dealer draws to 17. Closest to 21 without busting wins."], scoring: "A win scores 1. A natural blackjack, ace plus a ten-card, beats an ordinary 21." },
  { id: "texas-holdem", title: "Texas Hold’em", players: "2 to 9", setup: "Deal 2 hole cards each. Deal 5 community cards: flop of 3, then turn, then river, with betting rounds.", rules: ["Each player makes the best five-card hand from any of the seven cards.", "Players may fold, call, or raise in turn.", "Last player remaining, or the best hand at showdown, wins."], scoring: "Hand rankings, high to low: royal flush, straight flush, four of a kind, full house, flush, straight, three of a kind, two pair, one pair, high card." },
  { id: "war", title: "War", players: "2", setup: "Deal the pack equally, face down.", rules: ["Each player turns the top card. Higher card wins both.", "If the cards tie, each player lays one card face down and one face up. Higher face-up card wins the war."], scoring: "The player who takes all the cards wins." },
  { id: "go-fish", title: "Go Fish", players: "2 to 5", setup: "Deal 7 cards each for 2 players, or 5 each for more. The rest is the pool.", rules: ["Ask another player for a rank you already hold.", "If they have it, they hand it over and you ask again. If not, they say Go Fish and you draw.", "Lay down four of a kind."], scoring: "Most sets of four wins." },
];

export const boardGames: BoardGame[] = [
  { id: "chess", title: "Chess", diagram: "chess-board", rules: ["Each side starts with 16 pieces on the back two ranks. White moves first.", "King moves one square. Queen moves any distance in a straight line. Rook moves straight. Bishop moves diagonally. Knight jumps in an L. Pawns move one square forward, or two from the start, and capture diagonally.", "The aim is checkmate: the king is attacked and cannot escape. Castling, en passant, and pawn promotion are the usual extra rules."] },
  { id: "draughts", title: "Checkers / Draughts", diagram: "draughts-board", rules: ["Play on the dark squares. Each player starts with 12 pieces.", "Men move one square diagonally forward. Kings move diagonally forward or back.", "Capture by jumping an adjacent enemy piece. Jumps are compulsory in standard British draughts.", "A man who reaches the far row becomes a king. Win by taking all enemy pieces or blocking every move."] },
  { id: "backgammon", title: "Backgammon", diagram: "backgammon-board", rules: ["Each player has 15 pieces and moves in opposite directions around 24 points.", "Roll two dice and move one or two pieces by those numbers. A point held by two or more enemy pieces is blocked.", "A single enemy piece can be hit and sent to the bar. It must re-enter before other moves.", "Bear off when all your pieces are in your home board. First to bear off all 15 wins."] },
  { id: "nine-mens-morris", title: "Nine Men’s Morris", diagram: "morris-board", rules: ["Each player has 9 pieces. Place one piece per turn on an empty point.", "A mill is three pieces in a line. Forming a mill lets you remove one enemy piece that is not in a mill, unless all are.", "After all pieces are placed, move along a line to an empty neighbour. With 3 pieces left, a player may fly to any empty point.", "Win by reducing the opponent to 2 pieces or leaving them with no move."] },
  { id: "mancala", title: "Mancala", diagram: "mancala-board", rules: ["Each player owns six pits and one store. Start with 4 seeds in each pit.", "Pick up all seeds from one of your pits and sow one seed in each following pit, including your store but not the opponent’s store.", "If the last seed lands in your store, take another turn. If it lands in an empty pit on your side, capture that seed and the opposite pit.", "When one side is empty, the other player takes the remaining seeds. Most seeds wins."] },
  { id: "gomoku", title: "Five-in-a-Row / Gomoku", diagram: "gomoku-board", rules: ["Play on a 15 by 15 grid, or a smaller grid if that is all you can draw.", "Players alternate placing a stone on an empty intersection.", "First to make an unbroken line of five stones, horizontally, vertically, or diagonally, wins."] },
  { id: "battleship", title: "Battleship", diagram: "battleship-grid", rules: ["Each player secretly marks a fleet on a 10 by 10 grid: usually ships of 5, 4, 3, 3, and 2 squares.", "On your turn, call a coordinate such as B7. The opponent says hit or miss.", "Mark hits and misses on a second grid. A ship sinks when all its squares are hit.", "First player to sink the whole enemy fleet wins."] },
  { id: "dots-boxes", title: "Dots and Boxes", diagram: "dots-boxes", rules: ["Draw a grid of dots.", "Players take turns joining two adjacent dots with a line.", "A player who completes the fourth side of a box claims it and takes another turn.", "When no lines remain, the player with most boxes wins."] },
  { id: "ultimate-noughts", title: "Ultimate Noughts and Crosses", diagram: "ultimate-noughts", rules: ["Draw a 3 by 3 grid of small noughts-and-crosses boards.", "The first move may be in any small board. After that, the square you choose sends the opponent to the matching small board.", "Win a small board with three in a row. Win the game with three small boards in a row.", "If the target board is already finished, the opponent may play in any unfinished board."] },
  { id: "hangman", title: "Hangman", diagram: "hangman-board", rules: ["One player chooses a word and draws a dash for each letter.", "Others guess letters. A wrong guess adds one part to the drawing: head, body, arms, legs, and details, usually 10 misses.", "Guess the word before the drawing is complete."] },
  { id: "paper-dungeon", title: "Paper-and-Pencil Dungeon", diagram: "dungeon-prompt", rules: ["Draw a simple map of rooms and corridors on paper.", "Each player has a character with three traits, such as strong, clever, and lucky, scored from 1 to 3.", "The storyteller describes a room. A player chooses an action and adds the matching trait to a coin toss or a 1-to-6 count made by drawing numbered slips.", "Keep the story moving. The aim is to reach the exit, not to win a fight."] },
];

export const riddles: Riddle[] = [
  { id: "r1", kind: "riddle", question: "What has keys but cannot open locks?", answer: "A piano, or a keyboard." },
  { id: "r2", kind: "riddle", question: "What gets wetter the more it dries?", answer: "A towel." },
  { id: "r3", kind: "riddle", question: "What has a neck but no head?", answer: "A bottle." },
  { id: "r4", kind: "riddle", question: "What can travel around the world while staying in a corner?", answer: "A stamp." },
  { id: "r5", kind: "riddle", question: "What has hands but cannot clap?", answer: "A clock." },
  { id: "r6", kind: "riddle", question: "What comes down but never goes up?", answer: "Rain." },
  { id: "r7", kind: "riddle", question: "What has one eye but cannot see?", answer: "A needle." },
  { id: "r8", kind: "riddle", question: "What building has the most storeys?", answer: "A library." },
  { id: "r9", kind: "riddle", question: "What goes up but never comes down?", answer: "Your age." },
  { id: "r10", kind: "riddle", question: "What has a thumb and four fingers but is not alive?", answer: "A glove." },
  { id: "r11", kind: "riddle", question: "What can you catch but not throw?", answer: "A cold." },
  { id: "r12", kind: "riddle", question: "What has many teeth but cannot bite?", answer: "A comb." },
  { id: "r13", kind: "riddle", question: "What runs but never walks?", answer: "A river, or a tap." },
  { id: "r14", kind: "riddle", question: "What belongs to you, but other people use it more than you do?", answer: "Your name." },
  { id: "r15", kind: "riddle", question: "What is full of holes but still holds water?", answer: "A sponge." },
  { id: "r16", kind: "riddle", question: "What has a head and a tail but no body?", answer: "A coin." },
  { id: "r17", kind: "riddle", question: "What is always in front of you but cannot be seen?", answer: "The future." },
  { id: "r18", kind: "riddle", question: "What breaks when you say its name?", answer: "Silence." },
  { id: "r19", kind: "lateral", question: "A woman shoots her husband, holds him under water, then hangs him. Later they have dinner together. How?", answer: "She is a photographer. She shot a photo, developed it in water, and hung it to dry." },
  { id: "r20", kind: "lateral", question: "A man lives on the tenth floor. Each day he takes the lift down. Coming home, he rides to the seventh floor and walks the rest, except on rainy days. Why?", answer: "He is short and cannot reach the tenth-floor button. On rainy days he uses his umbrella to press it." },
  { id: "r21", kind: "lateral", question: "A man pushes his car to a hotel and realises he is bankrupt. Why?", answer: "He is playing Monopoly." },
  { id: "r22", kind: "lateral", question: "Two fathers and two sons go fishing. They catch three fish, one each. How?", answer: "They are a grandfather, a father, and a son." },
  { id: "r23", kind: "lateral", question: "What can you hold without ever touching it?", answer: "A conversation, or your breath." },
  { id: "r24", kind: "lateral", question: "A man is found dead in a field with an unopened pack on his back. What happened?", answer: "His parachute failed." },
  { id: "r25", kind: "brainteaser", question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?", answer: "An echo." },
  { id: "r26", kind: "brainteaser", question: "The more you take, the more you leave behind. What are they?", answer: "Footsteps." },
  { id: "r27", kind: "brainteaser", question: "What has cities but no houses, forests but no trees, and water but no fish?", answer: "A map." },
  { id: "r28", kind: "brainteaser", question: "Forward I am heavy, backward I am not. What am I?", answer: "The word ton." },
  { id: "r29", kind: "brainteaser", question: "Which weighs more, a kilogram of feathers or a kilogram of iron?", answer: "They weigh the same." },
  { id: "r30", kind: "brainteaser", question: "A farmer has 17 sheep. All but 9 run away. How many are left?", answer: "Nine." },
  { id: "r31", kind: "brainteaser", question: "If there are 3 apples and you take away 2, how many do you have?", answer: "Two. You took them." },
  { id: "r32", kind: "riddle", question: "What invention lets you look through a wall?", answer: "A window." },
];

export function findSpokenGame(id: string) {
  return spokenGames.find((item) => item.id === id);
}
export function findCardGame(id: string) {
  return cardGames.find((item) => item.id === id);
}
export function findBoardGame(id: string) {
  return boardGames.find((item) => item.id === id);
}
