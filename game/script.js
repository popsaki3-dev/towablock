// gameオブジェクトに、ゲーム画面の大きさやゲームの状態をまとめる
const game = {
  // gameオブジェクトのwidthに、ゲーム画面の横幅を入れる
  width: 640,

  // gameオブジェクトのheightに、ゲーム画面の高さを入れる
  height: 420,

  // gameオブジェクトのstateに、ゲームを始める前の状態を入れる
  state: "ready",

  // gameオブジェクトのscoreに、最初のスコアとして0を入れる
  score: 0,

  // gameオブジェクトのlifeに、最初の残り回数として3を入れる
  life: 3,
};

// ballオブジェクトに、ボールの位置・大きさ・動きをまとめる
const ball = {
  /* 問題1 */
  // ballオブジェクトのxに、ボールの最初の横位置として320を入れる
  x: 320,

  /* 問題2 */
  // ballオブジェクトのyに、ボールの最初の縦位置として318を入れる
  y: 318,

  // ballオブジェクトのsizeに、ボールの大きさとして18を入れる
  size: 18,

  /* 問題3 */
  // ballオブジェクトのdxに、ボールの横の動きとして3を入れる
  dx: 3,

  /* 問題4 */
  // ballオブジェクトのdyに、ボールの縦の動きとして-3を入れる
  dy: -3,
};

// paddleオブジェクトに、バーの位置・大きさ・動く速さをまとめる
const paddle = {
  // paddleオブジェクトのxに、バーの最初の横位置として264を入れる
  x: 264,

  // paddleオブジェクトのyに、バーの最初の縦位置として382を入れる
  y: 382,

  /* 問題5 */
  // paddleオブジェクトのwidthに、バーの横幅として112を入れる
  width: 112,

  // paddleオブジェクトのheightに、バーの高さとして16を入れる
  height: 16,

  /* 問題6 */
  // paddleオブジェクトのspeedに、バーが1回で動く大きさとして8を入れる
  speed: 8,
};

/* 問題7 */
// blocks という二次元配列を作る
// 1 はブロックが残っている、0 はブロックが消えているという意味
// 1 が6個入った配列を、3行書く
const blocks = [
  [1,1,1,1,1,1],
  [1,1,1,1,1,1],
  [1,1,1,1,1,1]
];

// blockInfoオブジェクトに、ブロックを並べるための位置や大きさをまとめる
const blockInfo = {
  // blockInfoオブジェクトのxに、左端からブロックまでの距離を入れる
  x: 42,

  // blockInfoオブジェクトのyに、上端からブロックまでの距離を入れる
  y: 40,

  // blockInfoオブジェクトのwidthに、ブロックの横幅を入れる
  width: 86,

  // blockInfoオブジェクトのheightに、ブロックの高さを入れる
  height: 24,

  // blockInfoオブジェクトのgapに、ブロックとブロックのすき間を入れる
  gap: 12,
};

// keysオブジェクトに、左右のキーが押されているかをまとめる
const keys = {
  // 最初は左キーが押されていない状態にする
  left: false,

  // 最初は右キーが押されていない状態にする
  right: false,
};

// 実際に表示されたゲーム画面の大きさに合わせて、ゲーム内の位置を準備する
function setupSize() {
  // game.widthを、画面に表示されたゲーム画面の横幅に合わせる
  game.width = gameArea.clientWidth;

  // game.heightを、画面に表示されたゲーム画面の高さに合わせる
  game.height = gameArea.clientHeight;

  // ブロック6個がゲーム画面に収まる横幅を計算して、blockInfo.widthに入れる
  blockInfo.width = (game.width - blockInfo.x * 2 - blockInfo.gap * (blocks[0].length - 1)) / blocks[0].length;

  // paddle.yを、ゲーム画面の下から38px上の位置にする
  paddle.y = game.height - 38;

  // resetBall関数を動かして、ボールをバーの上に置く
  resetBall();
}

// 残っているブロックの数を数える
function countBlocks() {
  // countに、数え始めの値として0を入れる
  let count = 0;

  // blocksの行を、上から順番に調べる
  for (let row = 0; row < blocks.length; row = row + 1) {
    // 今調べている行の中を、左から順番に調べる
    for (let col = 0; col < blocks[row].length; col = col + 1) {
      /* 問題8 */
      // もし blocks[row][col] が 1 なら、その場所のブロックは残っている
      if (blocks [row][col] === 1) {
        /* 問題9 */
        // count に 1 を足して、残っているブロックの数を増やす
        count++;
      }
    }
  }

  // 数え終わったブロック数を返す
  return count;
}

// blocksの二次元配列と同じ数だけ、画面にブロックのHTML部品を作る
function createBlocks() {
  // blocksLayerの中を空にして、前に作ったブロックを消す
  blocksLayer.innerHTML = "";

  // blocksの行を、上から順番に調べる
  for (let row = 0; row < blocks.length; row = row + 1) {
    // 今調べている行の中を、左から順番に調べる
    for (let col = 0; col < blocks[row].length; col = col + 1) {
      // 新しいdivタグを作って、blockに入れる
      const block = document.createElement("div");

      // blockに、行ごとに色が変わるclassをつける
      block.className = "block color-" + (row + 1);

      // blockのdata-rowに、何行目のブロックかを記録する
      block.dataset.row = row;

      // blockのdata-colに、何列目のブロックかを記録する
      block.dataset.col = col;

      // 作ったblockを、blocksLayerの中に追加する
      blocksLayer.append(block);
    }
  }
}

// row行col列のブロックについて、画面上の位置と大きさを計算する
function getBlockRect(row, col) {
  // 計算したx、y、width、heightをまとめて返す
  return {
    // 左端の位置に、列の数だけブロックの横幅とすき間を足す
    x: blockInfo.x + col * (blockInfo.width + blockInfo.gap),

    // 上端の位置に、行の数だけブロックの高さとすき間を足す
    y: blockInfo.y + row * (blockInfo.height + blockInfo.gap),

    // ブロックの横幅を入れる
    width: blockInfo.width,

    // ブロックの高さを入れる
    height: blockInfo.height,
  };
}

// ゲーム画面の中央に、タイトルと説明を表示する
function showMessage(title, text) {
  // messageTitleに、受け取ったtitleを表示する
  messageTitle.textContent = title;

  // messageTextに、受け取ったtextを表示する
  messageText.textContent = text;

  // messageBoxからhideクラスを外して、メッセージを表示する
  messageBox.classList.remove("hide");
}

// ゲーム画面の中央にあるメッセージを隠す
function hideMessage() {
  // messageBoxにhideクラスをつけて、メッセージを非表示にする
  messageBox.classList.add("hide");
}

// ボールをバーの中央の少し上に戻す
function resetBall() {
  // ball.xを、バーの横方向の中央に合わせる
  ball.x = paddle.x + paddle.width / 2 - ball.size / 2;

  // ball.yを、バーの少し上に合わせる
  ball.y = paddle.y - ball.size - 4;

  // ball.dxを3に戻して、右向きに動くようにする
  ball.dx = 3;

  // ball.dyを-3に戻して、上向きに動くようにする
  ball.dy = -3;
}

// スコア・残り回数・ブロックを最初の状態に戻す
function resetGame() {
  // ゲームを始める前の状態に戻す
  game.state = "ready";

  // スコアを0に戻す
  game.score = 0;

  // 残り回数を3に戻す
  game.life = 3;

  // バーをゲーム画面の中央に戻す
  paddle.x = game.width / 2 - paddle.width / 2;

  // blocksの行を、上から順番に調べる
  for (let row = 0; row < blocks.length; row = row + 1) {
    // 今調べている行の中を、左から順番に調べる
    for (let col = 0; col < blocks[row].length; col = col + 1) {
      /* 問題10 */
      // blocks[row][col] に 1 を入れて、すべてのブロックを残っている状態に戻す
      blocks[row][col] = 1;
    }
  }

  // ボールをバーの上に戻す
  resetBall();

  // ゲームを始める前のメッセージを表示する
  showMessage("スタート", "スタートを押すとボールが動きます。");

  // 最初の状態を画面に表示する
  render();
}

// 押されているキーに合わせて、バーを左右に動かす
function movePaddle() {
  if (keys.left) {
    /* 問題11 */
    // paddle.x から paddle.speed を引いて、バーを左に動かす
    paddle.x = paddle.x - paddle.speed;
  }

  if (keys.right) {
    /* 問題12 */
    // paddle.x に paddle.speed を足して、バーを右に動かす
    paddle.x = paddle.x + paddle.speed;
  }

  /* 問題13 */
  // もし paddle.x が 0 より小さいなら、バーが左の壁より外に出ている
  if (paddle.x < 0) {
    // paddle.x に 0 を入れて、バーを左の壁で止める
    paddle.x = 0;
  }

  /* 問題14 */
  // もし paddle.x + paddle.width が game.width より大きいなら、バーが右の壁より外に出ている
  if (paddle.x + paddle.width > game.width) {
    // paddle.x に game.width - paddle.width を入れて、バーを右の壁で止める
    paddle.x = game.width - paddle.width;
  }
}

// ボールと、受け取った四角形が重なっているかを調べる
function isHit(rect) {
  // ボールと四角形の上下左右が重なっているときにtrueを返す
  return (
    ball.x < rect.x + rect.width &&
    ball.x + ball.size > rect.x &&
    ball.y < rect.y + rect.height &&
    ball.y + ball.size > rect.y
  );
}

// ボールがバーに当たっているかを調べる
function isHitPaddle() {
  // paddleの位置と大きさを四角形としてisHit関数に渡す
  return isHit({
    x: paddle.x,
    y: paddle.y,
    width: paddle.width,
    height: paddle.height,
  });
}

// ボールがrow行col列のブロックに当たっているかを調べる
function isHitBallAndBlock(row, col) {
  // ブロックの位置を計算して、isHit関数で当たり判定をする
  return isHit(getBlockRect(row, col));
}

// ボールが左・右・上の壁に当たったときの処理をする
function checkWall() {
  /* 問題15 */
  // もし ball.x が 0 より小さいなら、ボールは左の壁より外に出ている
  if (ball.x < 0) {
    ball.x = 0;

    /* 問題16 */
    // ball.dx に -1 をかけて、ボールの横の動きを反対にする
    ball.dx = ball.dx * -1;
  }

  /* 問題17 */
  // もし ball.x + ball.size が game.width より大きいなら、ボールは右の壁より外に出ている
  if (ball.x + ball.size > game.width) {
    ball.x = game.width - ball.size;

    /* 問題18 */
    // ball.dx に -1 をかけて、ボールの横の動きを反対にする
    ball.dx = ball.dx * -1;
  }

  /* 問題19 */
  // もし ball.y が 0 より小さいなら、ボールは上の壁より外に出ている
  if (ball.y < 0) {
    ball.y = 0;

    /* 問題20 */
    // ball.dy に -1 をかけて、ボールの縦の動きを反対にする
    ball.dy = ball.dy * -1;
  }
}

// ボールがバーに当たったとき、跳ね返る方向を決める
function checkPaddle() {
  // ボールが下向きに動いていて、バーに当たっているとき
  if (ball.dy > 0 && isHitPaddle()) {
    // ボールの中央の横位置を計算する
    const ballCenter = ball.x + ball.size / 2;

    // バーの中央の横位置を計算する
    const paddleCenter = paddle.x + paddle.width / 2;

    // ボールがバーの中央からどれだけ離れて当たったかを計算する
    const difference = (ballCenter - paddleCenter) / (paddle.width / 2);

    // ボールをバーの上に戻して、バーの中に入り込まないようにする
    ball.y = paddle.y - ball.size;

    // 当たった位置に合わせて、ボールの横の動きを変える
    ball.dx = difference * 5;

    // ball.dyを必ずマイナスにして、ボールを上向きにする
    ball.dy = -Math.abs(ball.dy);
  }
}

// ボールがブロックに当たったときの処理をする
function checkBlocks() {
  // blocksの行を、上から順番に調べる
  for (let row = 0; row < blocks.length; row = row + 1) {
    // 今調べている行の中を、左から順番に調べる
    for (let col = 0; col < blocks[row].length; col = col + 1) {
      /* 問題21 */
      // もし blocks[row][col] が 1 で、isHitBallAndBlock(row, col) が true なら
      if (blocks[row][col] == 1 && isHitBallAndBlock(row,col)) {
        /* 問題22 */
        // blocks[row][col] に 0 を入れて、今当たったブロックを消す
        blocks[row][col] = 0;

        /* 問題23 */
        // game.score に 1 を足して、スコアを増やす
        game.score = game.score + 1;

        /* 問題24 */
        // ball.dy に -1 をかけて、ボールの縦の動きを反対にする
        ball.dy = ball.dy * -1;

        /* 問題25 */
        // もし countBlocks() が 0 なら、ブロックが全部消えている
        if (countBlocks() === 0) {
          game.state = "clear";
          showMessage("クリア", "全部のブロックを消しました。");
        }

        // 1回の動きで複数のブロックを消さないように、checkBlocks関数を終わる
        return;
      }
    }
  }
}

// ボールがゲーム画面の下に落ちたときの処理をする
function checkMiss() {
  /* 問題26 */
  // もし ball.y が game.height より大きいなら、ボールは下に落ちている
  if (ball.y > game.height) {
    /* 問題27 */
    // game.life から 1 を引いて、のこりを減らす
    game.life = game.life -1;

    /* 問題28 */
    // もし game.life が 0 以下なら、のこりがなくなっている
    if (game.life <= 0) {
      game.state = "gameover";

      // ゲームオーバーのメッセージを表示する
      showMessage("ゲームオーバー", "もう一度遊ぶならスタートを押します。");

      // ゲームオーバー後の処理を進めないように、checkMiss関数を終わる
      return;
    }

    // もう一度スタートできる状態にする
    game.state = "ready";

    // ボールをバーの上に戻す
    resetBall();

    // 再開方法をメッセージで表示する
    showMessage("もう一回", "スタートを押すと再開します。");
  }
}

// ゲームが進んでいるとき、1回分の動きを計算する
function updateGame() {
  // game.stateがplayでないときは、ゲーム内のものを動かさない
  if (game.state !== "play") {
    return;
  }

  // 押されているキーに合わせてバーを動かす
  movePaddle();

  /* 問題29 */
  // ball.x に ball.dx を足して、ボールを横に動かす
  ball.x = ball.x + ball.dx;

  /* 問題30 */
  // ball.y に ball.dy を足して、ボールを縦に動かす
  ball.y = ball.y + ball.dy;

  // ボールと壁の当たり判定をする
  checkWall();

  // ボールとバーの当たり判定をする
  checkPaddle();

  // ボールとブロックの当たり判定をする
  checkBlocks();

  // ボールが下に落ちたかを調べる
  checkMiss();
}

/* 問題31 */
// 画面の「ゲーム画面」をJavaScriptで使えるようにして、gameAreaに入れる
// 接続表で「ゲーム画面」のHTMLのidを確認して、"" の中に書く
const gameArea = document.getElementById("gameArea");

/* 問題32 */
// 画面の「ブロックを置く場所」をJavaScriptで使えるようにして、blocksLayerに入れる
// 接続表で「ブロックを置く場所」のHTMLのidを確認して、"" の中に書く
const blocksLayer = document.getElementById("blocksLayer");

/* 問題33 */
// 画面の「ボール」をJavaScriptで使えるようにして、ballElementに入れる
// 接続表で「ボール」のHTMLのidを確認して、"" の中に書く
const ballElement = document.getElementById("ball");

/* 問題34 */
// 画面の「バー」をJavaScriptで使えるようにして、paddleElementに入れる
// 接続表で「バー」のHTMLのidを確認して、"" の中に書く
const paddleElement = document.getElementById("paddle");

/* 問題35 */
// 画面の「スコアの数字」をJavaScriptで使えるようにして、scoreTextに入れる
// 接続表で「スコアの数字」のHTMLのidを確認して、"" の中に書く
const scoreText = document.getElementById("scoreText");

/* 問題36 */
// 画面の「のこりの数字」をJavaScriptで使えるようにして、lifeTextに入れる
// 接続表で「のこりの数字」のHTMLのidを確認して、"" の中に書く
const lifeText = document.getElementById("lifeText");

/* 問題37 */
// 画面の「ブロックの数字」をJavaScriptで使えるようにして、blockTextに入れる
// 接続表で「ブロックの数字」のHTMLのidを確認して、"" の中に書く
const blockText = document.getElementById("blockText");

/* 問題38 */
// 画面の「メッセージ全体」をJavaScriptで使えるようにして、messageBoxに入れる
// 接続表で「メッセージ全体」のHTMLのidを確認して、"" の中に書く
const messageBox = document.getElementById("messageBox");

/* 問題39 */
// 画面の「メッセージのタイトル」をJavaScriptで使えるようにして、messageTitleに入れる
// 接続表で「メッセージのタイトル」のHTMLのidを確認して、"" の中に書く
const messageTitle = document.getElementById("messageTitle");

/* 問題40 */
// 画面の「メッセージの説明」をJavaScriptで使えるようにして、messageTextに入れる
// 接続表で「メッセージの説明」のHTMLのidを確認して、"" の中に書く
const messageText = document.getElementById("messageText");

/* 問題41 */
// 画面の「スタートボタン」をJavaScriptで使えるようにして、startButtonに入れる
// 接続表で「スタートボタン」のHTMLのidを確認して、"" の中に書く
const startButton = document.getElementById("startButton");

/* 問題42 */
// 画面の「左ボタン」をJavaScriptで使えるようにして、leftButtonに入れる
// 接続表で「左ボタン」のHTMLのidを確認して、"" の中に書く
const leftButton = document.getElementById("leftButton");

/* 問題43 */
// 画面の「右ボタン」をJavaScriptで使えるようにして、rightButtonに入れる
// 接続表で「右ボタン」のHTMLのidを確認して、"" の中に書く
const rightButton = document.getElementById("rightButton");

// 計算したボール・バー・ブロックの状態を、画面に表示する
function render() {
  // ボールの横位置を画面に反映する
  ballElement.style.left = ball.x + "px";

  // ボールの縦位置を画面に反映する
  ballElement.style.top = ball.y + "px";

  // バーの横位置を画面に反映する
  paddleElement.style.left = paddle.x + "px";

  // バーの縦位置を画面に反映する
  paddleElement.style.top = paddle.y + "px";

  // blocksLayerの中にある、すべてのblockクラスを取得する
  const blockElements = blocksLayer.querySelectorAll(".block");

  // 取得したブロックを1個ずつ画面に表示する
  blockElements.forEach((block) => {
    // blockのdata-rowを数値に直して、rowに入れる
    const row = Number(block.dataset.row);

    // blockのdata-colを数値に直して、colに入れる
    const col = Number(block.dataset.col);

    // row行col列のブロックの位置と大きさを計算する
    const rect = getBlockRect(row, col);

    // ブロックの横位置を画面に反映する
    block.style.left = rect.x + "px";

    // ブロックの縦位置を画面に反映する
    block.style.top = rect.y + "px";

    // ブロックの横幅を画面に反映する
    block.style.width = rect.width + "px";

    // ブロックの高さを画面に反映する
    block.style.height = rect.height + "px";

    // blocks[row][col]が1なら表示し、0なら非表示にする
    block.style.display = blocks[row][col] === 1 ? "block" : "none";
  });

  // 画面のスコアをgame.scoreに合わせる
  scoreText.textContent = game.score;

  // 画面の残り回数をgame.lifeに合わせる
  lifeText.textContent = game.life;

  // 画面のブロック数をcountBlocks関数で数えた数に合わせる
  blockText.textContent = countBlocks();
}

// ゲームの計算と画面表示を繰り返す
function gameLoop() {
  // ゲーム内のものを1回分動かす
  updateGame();

  // 計算した状態を画面に表示する
  render();

  // 次の画面表示のタイミングで、もう一度gameLoop関数を動かす
  requestAnimationFrame(gameLoop);
}

// スタートボタン・スペースキー・Enterキーでゲームを始める
function startGame() {
  // クリア後またはゲームオーバー後なら、ゲームを最初の状態に戻す
  if (game.state === "clear" || game.state === "gameover") {
    resetGame();
  }

  // ゲームが進んでいる状態にする
  game.state = "play";

  // 画面中央のメッセージを隠す
  hideMessage();
}

// 画面上の左右ボタンを、押している間だけ動くようにする
function setButtonControl(button, direction) {
  // ボタンを押したとき、directionで指定した方向をtrueにする
  button.addEventListener("pointerdown", () => {
    keys[direction] = true;
  });

  // ボタンから指やマウスを離したとき、directionで指定した方向をfalseにする
  button.addEventListener("pointerup", () => {
    keys[direction] = false;
  });

  // 押したままボタンの外へ動いたときも、directionで指定した方向をfalseにする
  button.addEventListener("pointerleave", () => {
    keys[direction] = false;
  });
}

// キーボードのキーが押されたときの処理を決める
document.addEventListener("keydown", (event) => {
  // 左矢印キーが押されたら、左へ動く状態にする
  if (event.key === "ArrowLeft") {
    keys.left = true;
  }

  // 右矢印キーが押されたら、右へ動く状態にする
  if (event.key === "ArrowRight") {
    keys.right = true;
  }

  // スペースキーまたはEnterキーが押されたら、ゲームを始める
  if (event.key === " " || event.key === "Enter") {
    startGame();
  }
});

// キーボードのキーから指を離したときの処理を決める
document.addEventListener("keyup", (event) => {
  // 左矢印キーから指を離したら、左へ動く状態を解除する
  if (event.key === "ArrowLeft") {
    keys.left = false;
  }

  // 右矢印キーから指を離したら、右へ動く状態を解除する
  if (event.key === "ArrowRight") {
    keys.right = false;
  }
});

// スタートボタンを押したとき、startGame関数を動かす
startButton.onclick = startGame;

// 左ボタンを、左へ動かす操作として準備する
setButtonControl(leftButton, "left");

// 右ボタンを、右へ動かす操作として準備する
setButtonControl(rightButton, "right");

// 画面の大きさに合わせて、ゲーム内の位置を準備する
setupSize();

// 画面にブロックのHTML部品を作る
createBlocks();

// ゲームを最初の状態にする
resetGame();

// ゲームの計算と画面表示の繰り返しを始める
gameLoop();

// ブラウザの大きさが変わったとき、ゲーム内の位置を調整する
window.addEventListener("resize", () => {
  // 変わった画面の大きさに合わせて、位置を準備し直す
  setupSize();

  // 調整した状態を画面に表示する
  render();
});
