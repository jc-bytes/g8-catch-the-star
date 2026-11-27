const stepVideos = {
  "open": {
    "duration": "0:17",
    "transcript": [
      "Download the Scratch starter from the guide.",
      "In Scratch, open File and choose Load from your computer. Select catch_the_star_starter.sb3.",
      "Look for the moonlit stage and three sprites: Player, Star and Obstacle."
    ]
  },
  "sprites": {
    "duration": "0:23",
    "transcript": [
      "Click the blue scout below the stage. The sprite name changes to Player.",
      "Select Star. Check its Size box. Keep all three sprites at 50.",
      "The red crystals are Obstacle. Click Player again before you build its code.",
      "In Code, choose Events and drag a green flag block into the empty workspace."
    ]
  },
  "reset": {
    "duration": "0:30",
    "transcript": [
      "On Player, start with the green flag. Snap set score to zero underneath.",
      "Add go to x zero, y minus one hundred. This puts Player in the middle.",
      "Select Star. Give it its own flag stack. Use x 120 and y minus 100.",
      "On Obstacle, use x minus 120 and the same y.",
      "Click the flag. All three sprites return to their starting positions."
    ]
  },
  "arrows": {
    "duration": "0:19",
    "transcript": [
      "Choose left arrow in the Events hat. Add change x by minus 20.",
      "Make a separate right arrow stack. Change x by positive 20.",
      "Start from the flag for each test. Tap left for x minus 20. Reset and tap right for x 20."
    ]
  },
  "loop": {
    "duration": "0:20",
    "transcript": [
      "Attach forever below the starting position in Player’s flag stack.",
      "Put two if blocks inside forever. The second sits below the first, at the same level.",
      "Fill the first hole with touching Star. Fill the second with touching Obstacle. Both blocks come from Sensing."
    ]
  },
  "star": {
    "duration": "0:18",
    "transcript": [
      "Inside the Star if, add change score by one.",
      "Add the timed say block. Type Caught! and one second. Snap stop all below it, inside the same if.",
      "Press the flag and move right. Player says Caught! and the score stays at one."
    ]
  },
  "obstacle": {
    "duration": "0:20",
    "transcript": [
      "Use the other if on Player. When Player touches Obstacle, say Try again for one second.",
      "Snap go to x zero, y minus one hundred below the message.",
      "Click the flag. Move left and release the key when you touch the crystals. Watch Player return to the middle."
    ]
  },
  "tests": {
    "duration": "0:29",
    "transcript": [
      "Test reset. Move the sprites away and click the flag. Check all three positions and the score.",
      "Test the keys separately. From a fresh start, read Player’s x after one left tap. Reset and test one right tap.",
      "Test Star. Move right from a fresh start and check the message and score.",
      "Reset and test Obstacle. Record what happened in your own game for each of the five tests."
    ]
  },
  "log": {
    "duration": "0:29",
    "transcript": [
      "Open Partner check in your game log. Write your classmate’s real comment and name the rule you checked.",
      "Run the same test again. Write what you changed or kept and what happened the second time.",
      "In Scratch, choose File, then Save to your computer. Put your name in the SB3 filename.",
      "Choose Download Word log. Check that you have both your named Scratch project and your Word log."
    ]
  },
  "present": {
    "duration": "0:23",
    "transcript": [
      "Start your one-minute demo with the flag. Show the starting score and both arrow keys.",
      "Catch Star. Pause so your audience can see the point.",
      "Start again and show what happens when you hit the crystals.",
      "Point to one if block. Explain in your own words what it checks and what Player does. Then turn in your game and log."
    ]
  },
  "part-2": {
    "duration": "0:28",
    "transcript": [
      "Open your Part 1 game. Save a second copy with Part 2 in its filename.",
      "On Star, keep the starting position. Add switch costume to Golden star.",
      "Below that stack, add forever. Move left by four each time.",
      "Inside forever, test whether x is less than minus 220. If it is, set x to 220 and switch back to Golden star."
    ]
  },
  "collected-costume": {
    "duration": "0:22",
    "transcript": [
      "Select Star and open Costumes. Keep Golden star.",
      "Move over Choose a Costume at the bottom left. Click the paintbrush to create a new costume.",
      "Name the new costume Collected. Leave its canvas empty.",
      "Click Golden star to bring the star back. Switch to Code."
    ]
  },
  "keep-scoring": {
    "duration": "0:29",
    "transcript": [
      "Find your old Star rule. Take out the Caught! message and stop all. Keep the point.",
      "Add broadcast. Choose New message and name it Star collected. Under it, wait until Player is no longer touching Star.",
      "On Star, make a separate message stack. When Star receives that same message, switch to Collected.",
      "Stand still. Watch the gold star disappear and the score change to one."
    ]
  },
  "scroll-obstacle": {
    "duration": "0:32",
    "transcript": [
      "On Obstacle, start at x 220 and y minus 100. Wait 0.65 seconds before the loop.",
      "Attach forever. Move left by four. When x is less than minus 220, send the crystals back to x 220.",
      "On Player, keep Try again for one second. Replace the go to block with stop all.",
      "Stand still this time. Collect one star, touch the crystals, and watch the round end."
    ]
  },
  "jump": {
    "duration": "0:30",
    "transcript": [
      "On Player, start a separate space key stack. Only start a jump when y equals minus 100.",
      "Inside the if, repeat change y by 12 ten times. Then wait a quarter of a second.",
      "Add a second repeat below the wait. Change y by minus 12 ten times to land.",
      "Stand still for Star. Tap Space when the crystals are about one player-width away. Land and catch the next star for two points."
    ]
  }
};
