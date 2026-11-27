const stepVideos = {
  "open": {
    "duration": "0:22",
    "revision": "1da23084b9",
    "transcript": [
      "Download the starter. It gives you the three sprites and the score variable so you can build their rules in Scratch.",
      "In Scratch, open File and choose Load from your computer. Select catch_the_star_starter.sb3.",
      "Look for the moonlit stage and three sprites: Player, Star and Obstacle."
    ]
  },
  "sprites": {
    "duration": "0:33",
    "revision": "ebd4d14714",
    "transcript": [
      "The goal is to catch the gold star for one point. You control the blue scout, Player, with the arrow keys.",
      "Star is the target. In Part 1 it stays on the right. When Player touches it, Player earns a point. Keep the three sprites at size 50.",
      "Obstacle is the red crystal. Touch it and Player returns to the middle for another try. Now select Player to build its code.",
      "In Code, choose Events and drag a green flag block into the empty workspace."
    ]
  },
  "reset": {
    "duration": "0:38",
    "revision": "8d5ad3d3d6",
    "transcript": [
      "On Player, start with the green flag. Snap set score to zero underneath.",
      "Add go to x zero, y minus 100. Zero puts Player in the middle from left to right. Minus 100 puts Player on the path.",
      "Select Star. Give it its own flag stack. Use x 120 and y minus 100.",
      "On Obstacle, use x minus 120 and the same y.",
      "The flag resets the score and all three positions. Each test starts the same way, so you can tell what one key press changes."
    ]
  },
  "arrows": {
    "duration": "0:44",
    "revision": "8fe72ee6bd",
    "transcript": [
      "Why use minus 20 for left? The x number tells us where Player is from left to right. Subtracting 20 makes x smaller and moves Player left.",
      "For the right arrow, add 20. A bigger x puts Player farther right. Both keys move the same distance because both steps are 20 units long.",
      "Click the flag before each test. One left tap takes x from 0 to −20. From a fresh start, one right tap takes x from 0 to +20. The height stays the same.",
      "Why 20? It is the distance we chose for one tap. Ten would move half as far. The sign chooses the direction."
    ]
  },
  "loop": {
    "duration": "0:27",
    "revision": "ebdf21daa8",
    "transcript": [
      "Why put the touching checks inside forever? When the flag starts, Player is between the sprites. A check that runs only once would miss a touch later.",
      "Put two if blocks inside forever. The second sits below the first, at the same level.",
      "Forever asks both questions again as Player moves. Touching Star runs the catch rule. Touching Obstacle runs the bump rule."
    ]
  },
  "star": {
    "duration": "0:20",
    "revision": "2d9daaa719",
    "transcript": [
      "Inside the Star if, add change score by one.",
      "Add say Caught! for one second, then stop all. The pause lets you read the message. Stopping the scripts keeps one touch from earning more points.",
      "Press the flag and move right. Player says Caught! and the score stays at one."
    ]
  },
  "obstacle": {
    "duration": "0:34",
    "revision": "25283813a4",
    "transcript": [
      "Use the other if on Player. When Player touches Obstacle, say Try again for one second.",
      "Snap go to x zero, y minus one hundred below the message.",
      "Test the bump rule. In this example Player says Try again, goes back to x zero, y minus 100, and keeps the same score. You can move again.",
      "For your build note, name the rule you finished and your next test. For example, after building the bump rule, test whether a bump leaves the score alone."
    ]
  },
  "tests": {
    "duration": "0:53",
    "revision": "f7c4bdf225",
    "transcript": [
      "In this example, the flag sets score to zero. Player starts at x zero, Star at 120 and Obstacle at minus 120. All three start at y minus 100.",
      "From x zero, one left tap gives minus 20. Reset. One right tap gives plus 20. Compare the x box in your own game with these results.",
      "On a catch, score goes from zero to one. Player says Caught! for one second. Then stop all ends the round.",
      "On a bump, Player says Try again and goes back to zero, minus 100. The score stays zero. Write what your project actually did.",
      "Which rule would you check again? Choose a result that surprised you. If the score changed on a bump, retest the crystals to find out why."
    ]
  },
  "log": {
    "duration": "0:56",
    "revision": "e19f94ef90",
    "transcript": [
      "In Partner check, record your classmate’s own words. Name the rule they watched and what your first test showed.",
      "How can a test guide a change? Suppose a left tap gives plus 20. That is a move to the right. Change the left block to minus 20, reset, and tap left again.",
      "If the new x is minus 20, the retest shows the fix worked. If your first test already worked, explain why you kept the code. Use your own results.",
      "Why do the touching checks belong inside forever? Player moves after the flag starts. Repeating the checks lets Player notice a touch later in the round.",
      "In Scratch, choose File, then Save to your computer. Put your name in the SB3 filename.",
      "Choose Download Word log. Check that you have both your named Scratch project and your Word log."
    ]
  },
  "present": {
    "duration": "0:37",
    "revision": "0657ca714e",
    "transcript": [
      "Start your one-minute demo with the flag. Show the starting score and both arrow keys.",
      "Catch Star. Pause so your audience can see the point.",
      "Start again and show what happens when you hit the crystals.",
      "Here is one explanation: “This if checks whether Player is touching the crystals. When it is true, Player says Try again and goes back to the middle.”",
      "For your demo note, name the rule you actually showed. Give one next step, such as retesting the same bump after a reset. Then turn in your game and log."
    ]
  },
  "part-2": {
    "duration": "0:36",
    "revision": "f494274842",
    "transcript": [
      "Open your Part 1 game. Save a second copy with Part 2 in its filename.",
      "On Star, keep the starting position. Add switch costume to Golden star.",
      "Why change x by minus four inside forever? Each repeat takes Star four units left. Many small steps make Star travel across the stage.",
      "When x drops below minus 220, Star is at the left edge. Set x to positive 220 to bring it back on the right. Switch to Golden star so it can be caught again."
    ]
  },
  "collected-costume": {
    "duration": "0:26",
    "revision": "fb49281959",
    "transcript": [
      "Select Star and open Costumes. Keep Golden star.",
      "Move over Choose a Costume at the bottom left. Click the paintbrush to create a new costume.",
      "Name the empty costume Collected. Its blank canvas makes Star disappear after a catch while its movement script keeps running.",
      "Click Golden star to bring the star back. Switch to Code."
    ]
  },
  "keep-scoring": {
    "duration": "0:29",
    "revision": "e2a952857b",
    "transcript": [
      "Find your old Star rule. Take out the Caught! message and stop all. Keep the point.",
      "Broadcast Star collected to tell Star that Player scored. Wait until they are apart so that a single touch earns just one point.",
      "On Star, make a separate message stack. When Star receives that same message, switch to Collected.",
      "Stand still. Watch the gold star disappear and the score change to one."
    ]
  },
  "scroll-obstacle": {
    "duration": "0:37",
    "revision": "6ccf7a0aaf",
    "transcript": [
      "Start Obstacle at x 220, y minus 100. Wait 0.65 seconds before forever. Star starts moving first, so there is time to catch it before the crystals arrive.",
      "Attach forever. Move left by four. When x is less than minus 220, send the crystals back to x 220.",
      "On Player, keep Try again for one second. Replace the go to block with stop all.",
      "Stand still this time. Collect one star, touch the crystals, and watch the round end."
    ]
  },
  "jump": {
    "duration": "0:41",
    "revision": "669373daf6",
    "transcript": [
      "Why check whether y equals minus 100? That is the ground. The check lets Space start a jump only after Player has landed.",
      "Change y by positive 12 ten times. Bigger y moves Player up, for a total rise of 120 units. Wait a quarter of a second at the top.",
      "Change y by minus 12 ten times to come down 120 units. The two distances match, so Player lands at the same height it started.",
      "Stand still for Star. Tap Space when the crystals are about one player-width away. Land and catch the next star for two points."
    ]
  }
};
