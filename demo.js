(() => {
  const demo = document.querySelector('#demo');
  const stage = demo.querySelector('.stage');
  const player = demo.querySelector('#piece-player');
  const star = demo.querySelector('#piece-star');
  const obstacle = demo.querySelector('#piece-obstacle');
  const speech = demo.querySelector('#speech');
  const status = demo.querySelector('#game-status');
  const score = demo.querySelector('#score');
  const position = demo.querySelector('#position');
  const jumpButton = demo.querySelector('#jump-demo');
  const logButton = document.querySelector('#log-launcher');
  const log = document.querySelector('#game-log');
  const ground = -100;
  let scrolling, state, playerX, playerY, starX, obstacleX, points;
  let jumpFrame, obstacleWaitMs, messageFrames, clock;

  function draw() {
    const left = x => (x + 240) / 480 * 100 + '%';
    player.style.left = speech.style.left = left(playerX);
    player.style.top = (180 - playerY) / 360 * 100 + '%';
    speech.style.top = (155 - playerY) / 360 * 100 + '%';
    star.style.left = left(starX);
    obstacle.style.left = left(obstacleX);
    position.textContent = 'x = ' + playerX;
    score.textContent = points;
  }

  function reset(start) {
    clearInterval(clock);
    playerX = points = jumpFrame = messageFrames = 0;
    playerY = ground;
    starX = 120;
    obstacleX = scrolling ? 220 : -120;
    star.hidden = false;
    obstacleWaitMs = 650;
    speech.hidden = true;
    state = start ? 'playing' : 'waiting';
    status.textContent = start ? 'New round. Player is in the middle.' : 'Press the green flag to start.';
    draw();
    if (start) clock = setInterval(tick, 1000 / 30);
  }

  function touches(x) {
    return Math.abs(playerX - x) <= 30 && playerY - ground < 32;
  }

  function showMessage(caught) {
    state = caught ? 'caught' : 'bumped';
    speech.textContent = caught ? 'Caught!' : 'Try again';
    status.textContent = caught ? 'Caught! Score 1.' : 'Try again. Player touched Obstacle.';
    speech.hidden = false;
    messageFrames = 30;
  }

  function checkTouches() {
    if (!star.hidden && touches(starX)) {
      points++;
      if (scrolling) {
        star.hidden = true;
        status.textContent = 'Caught Star! Score ' + points + '.';
      } else showMessage(true);
    }
    if (state === 'playing' && touches(obstacleX)) showMessage(false);
  }

  function scrollLeft(x) {
    const next = x - 4;
    return next < -220 ? 220 : next;
  }

  function tick() {
    if (log.open || document.hidden) return;
    if (scrolling) {
      starX = scrollLeft(starX);
      if (starX === 220) star.hidden = false;
      obstacleWaitMs -= 1000 / 30;
      if (obstacleWaitMs <= 0) obstacleX = scrollLeft(obstacleX);
      if (jumpFrame > 0) {
        if (jumpFrame <= 10) playerY += 12;
        else if (jumpFrame > 18) playerY -= 12;
        jumpFrame = jumpFrame === 28 ? 0 : jumpFrame + 1;
      }
    }
    if (state === 'playing') checkTouches();
    else if (--messageFrames === 0) {
      speech.hidden = true;
      if (scrolling || state === 'caught') {
        state = 'ended';
        clearInterval(clock);
        status.textContent = 'Round over. Score ' + points + '. Press the green flag to play again.';
      } else {
        state = 'playing';
        playerX = 0;
        status.textContent = 'Player is back at x = 0. Try moving right.';
      }
    }
    draw();
  }

  function move(amount) {
    if (state !== 'playing') return;
    playerX = Math.max(-230, Math.min(230, playerX + amount));
    checkTouches();
    draw();
  }

  function jump() {
    if (scrolling && state === 'playing' && jumpFrame === 0) jumpFrame = 1;
  }

  document.querySelector('main').addEventListener('click', event => {
    const button = event.target.closest('[data-play]');
    if (!button) return;
    scrolling = button.dataset.play === 'scroll';
    demo.querySelector('#demo-title').textContent = scrolling ? 'Part 2 · Catch and jump' : 'Part 1 · Catch the Star';
    demo.querySelector('#demo-help').textContent = scrolling
      ? 'Stand still for the first gold star. It disappears when you score. When the crystals are about one player-width away, press Space or tap Jump. The arrows move Player left or right.'
      : 'Use the arrows to move. Touch Star to score a point. Touch the crystals and Player goes back to the middle.';
    jumpButton.hidden = !scrolling;
    reset(!scrolling);
    demo.append(logButton);
    demo.showModal();
    demo.querySelector('#reset-demo').focus();
  });

  demo.querySelector('#close-demo').addEventListener('click', () => demo.close());
  demo.addEventListener('close', () => {
    clearInterval(clock);
    document.body.append(logButton);
  });
  demo.querySelector('#reset-demo').addEventListener('click', () => {
    reset(true);
    stage.focus({preventScroll: true});
  });
  for (const [button, action] of [
    [demo.querySelector('#move-left'), () => move(-20)],
    [demo.querySelector('#move-right'), () => move(20)],
    [jumpButton, jump]
  ]) {
    button.addEventListener('click', () => {
      action();
      stage.focus({preventScroll: true});
    });
  }
  demo.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -20 : 20);
    } else if (event.key === ' ' && scrolling && !event.target.closest('button')) {
      event.preventDefault();
      if (!event.repeat) jump();
    }
  });
})();
