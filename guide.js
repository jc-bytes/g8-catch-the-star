const starterFile = 'files/catch_the_star_starter.sb3';
const scratchURL = 'https://scratch.mit.edu/projects/editor/';
const chapters = [
  {label:'Part 1 · Chapter 1', name:'Set up your project', icon:'folder', tint:'peach', summary:'Open the starter and meet the three sprites.'},
  {label:'Part 1 · Chapter 2', name:'Build the game', icon:'blocks', tint:'lavender', summary:'Connect the blocks for movement, scoring and collisions.'},
  {label:'Part 1 · Chapter 3', name:'Test and save', icon:'flag', tint:'mint', summary:'Run five tests, retest one rule and save your Part 1 game and log.'},
  {label:'Part 2', name:'Part 2 · Make it scroll', icon:'blocks', tint:'lavender', summary:'Open your saved game. Catch the gold star, jump over the crystals and catch the next star.'},
  {label:'Final step', name:'Presentation', icon:'flag', tint:'mint', summary:'Play your finished Part 2 game and explain one rule in English.'}
];
function stack(file, label, description) {
  return '<figure class="stack"><figcaption>'+label+'</figcaption><img src="blocks/'+file+'.svg" alt="'+description+'"></figure>';
}
const steps = [
  {
    id:'open', chapter:0, title:'Open your starter', lead:'Keep Scratch open next to this guide. Build the game in Scratch and answer questions here as you go.',
    instructions:[
      'Download the Scratch starter below. If you already started your game, open your saved SB3.',
      'Open the Scratch editor. Choose <b>File → Load from your computer</b> and select <b>catch_the_star_starter.sb3</b>. If Scratch asks to replace a project you want to keep, save that project first.'
    ],
    visual:'<div class="resource-row"><a class="resource" href="'+starterFile+'" download>↓ &nbsp; Scratch starter <small>SB3</small></a></div><a href="'+scratchURL+'" target="_blank" rel="noopener">Open the Scratch editor ↗</a>',
    check:'Look for the moonlit mountain backdrop. Below the stage you should see three sprite thumbnails named Player, Star and Obstacle. Their Code areas start empty.',
    fix:'If you see the Scratch cat, load the downloaded SB3 through the File menu. If you are using the installed Scratch app, the same starter opens there.'
  },
  {
    id:'sprites', chapter:0, title:'Meet the three sprites', lead:'A sprite is something you can program in Scratch. Your goal is to move Player to Star while avoiding Obstacle.',
    instructions:[
      'Click each sprite thumbnail below the stage and find its <b>Size</b> box. Keep Player, Star and Obstacle at <b>50</b> (50%).',
      'Select <b>Player</b>, then choose the <b>Code</b> tab. The colored lists on the left hold the blocks. Drag a block into the big empty area to give the selected sprite an instruction.'
    ],
    visual:'<div class="roles">'+[['player','Player','Move the blue-hooded scout with the arrow keys.'],['star','Star','Catch the golden star to score a point.'],['obstacle','Obstacle','Touch the red crystals and Player goes back to the start.']].map(([id,n,t])=>'<div><img src="assets/'+id+'.png" alt=""><b>'+n+'</b><span>'+t+'</span></div>').join('')+'</div>',
    check:'Click Star, then Player. The selected thumbnail changes. Each sprite has its own Code area.',
    fix:'If you see a backdrop editor or cannot find the Size box, click a sprite thumbnail below the stage.'
  },
  {
    id:'reset', chapter:1, title:'Set the starting positions', lead:'The green flag starts a round. Each sprite listens for that same flag and goes to its own starting spot.',
    instructions:[
      'Select <b>Player</b>. From <b>Events</b>, drag out <b>when green flag clicked</b>. Snap <b>set [score] to (0)</b> from Variables under it. The starter already has a variable called score. It stores the number of points.',
      'Snap a blue <b>go to x: ( ) y: ( )</b> block from Motion below it. Type <b>0</b> for x and <b>-100</b> for y. The x number sets the side-to-side position. The y number sets the height.',
      'Select <b>Star</b> and build its two-block stack. Then select <b>Obstacle</b> and build its stack. Both use y = -100, so all three line up. Only Player needs to reset score.'
    ],
    visual:'<div class="stacks">'+stack('player-start','Player','Green flag, set score to 0, go to x 0 y minus 100.')+stack('star-start','Star','Green flag, go to x 120 y minus 100.')+stack('obstacle-start','Obstacle','Green flag, go to x minus 120 y minus 100.')+'</div>',
    check:'Drag the sprites apart on the stage. Click the flag. Obstacle should return to the left, Player to the middle and Star to the right. Look for score 0.',
    fix:'If just one sprite stays where you dragged it, select its thumbnail. Check that its blue go to block is snapped to its own green-flag stack.'
  },
  {
    id:'arrows', chapter:1, title:'Move Player with two keys', lead:'Player starts at x = 0. Moving left subtracts 20 from x. Moving right adds 20. The height stays the same.',
    instructions:[
      'Select <b>Player</b>. Drag <b>when [space] key pressed</b> from Events into an empty spot. Open its menu and choose <b>left arrow</b>.',
      'Under it, snap <b>change x by</b> from Motion and type <b>-20</b>. Build a separate stack for <b>right arrow</b> with <b>20</b>.',
      'Click the flag and tap left once. Read the x box above the sprite thumbnails. Click the flag again and tap right once.'
    ],
    visual:'<div class="stacks">'+stack('left','Player · left key','When left arrow key pressed, change x by minus 20.')+stack('right','Player · right key','When right arrow key pressed, change x by 20.')+'</div>',
    check:'From a fresh start, one left tap gives x = -20. From another fresh start, one right tap gives x = 20. Both keep y at -100.',
    fix:'If the second tap leaves Player in the same place, check for change x by. A set x to block would send Player to one fixed spot.'
  },
  {
    id:'loop', chapter:1, title:'Keep checking for a touch', lead:'When you click the flag, Player starts away from both sprites. It has to keep asking what it touches as you move.',
    instructions:[
      'On <b>Player</b>, snap <b>forever</b> from Control to the bottom of the green-flag stack, under the blue starting-position block.',
      'Drag two <b>if … then</b> blocks from Control inside forever. Put them one below the other, at the same level. The first checks Star. The second checks Obstacle.',
      'Fit a light blue <b>touching [ ]?</b> block from Sensing into each six-sided hole. Choose <b>Star</b> for the first and <b>Obstacle</b> for the second. Leave both if blocks empty. In the next two steps you will fill these same blocks.'
    ],
    visual:'<div class="stacks">'+stack('checks','Player · add below the reset blocks','Forever contains two separate if blocks. The first tests touching Star. The second tests touching Obstacle.')+'</div>',
    check:'Trace the orange outline. Forever wraps around both if blocks. Each if has its own space for actions.',
    fix:'If the second if is inside the first, drag it down until the snap line appears just below the first if, still inside forever.'
  },
  {
    id:'star', chapter:1, title:'Give one point for Star', lead:'A condition is a question with a yes or no answer. When “touching Star?” is true, Player runs the blocks inside that if.',
    instructions:[
      'Select <b>Player</b>. Find <b>forever</b> in its green-flag stack. Inside the <b>top if (touching Star?)</b>, put <b>change [score] by (1)</b> from Variables.',
      'Below that, add the purple <b>say [Caught!] for (1) seconds</b> block from Looks. Use the timed version so the message stays visible for a second.',
      'Add <b>stop [all]</b> from Control below the message, inside the same if. This ends the running scripts after the catch. Click the flag to start the next round.'
    ],
    visual:'<div class="stacks">'+stack('star-rule','Player · fill the top if inside forever','Forever wraps both checks. The top Star if adds 1, says Caught! for 1 second and stops all. The lower Obstacle if is still empty.')+'</div>',
    check:'Click the flag and tap right until Player touches Star. Score should become 1, “Caught!” should appear for one second, and the score should stay at 1.',
    fix:'If the score keeps climbing, look for stop all below the timed message. If it scores before a touch, check that all three actions are inside the Star if.'
  },
  {
    id:'obstacle', chapter:1, title:'Send Player back after a bump', lead:'Touching Obstacle gives the player another try in the same round. The message comes first so you can see what happened.',
    instructions:[
      'Find the same <b>forever</b> on <b>Player</b>. Below the filled Star rule, find the <b>lower if (touching Obstacle?)</b>. Inside it, add <b>say [Try again] for (1) seconds</b> from Looks.',
      'Snap <b>go to x: (0) y: (-100)</b> from Motion below the message, still inside this if. Leave the score alone and let forever keep running.',
      'Click the flag and move left until Player touches Obstacle. Release the key. After the message, try moving right again.'
    ],
    visual:'<div class="stacks">'+stack('obstacle-rule','Player · fill the lower if inside forever','The upper Star if still scores once and stops all. Inside the lower Obstacle if, say Try again for 1 second, then go to x 0 y minus 100.')+'</div><details><summary>See the full green-flag stack</summary><div class="stacks">'+stack('player-rules','Player · complete green-flag stack','The reset blocks come first. Inside forever, the Star if and the Obstacle if sit one after the other.')+'</div></details>',
    check:'“Try again” should appear for one second. Player should return to (0, -100), score should stay at 0, and you should be able to move again.',
    fix:'If Player returns to the middle on every key press, move the go to block inside the Obstacle if.'
  },
  {
    id:'tests', chapter:2, title:'Run five fresh tests', lead:'Test your own Scratch game. Start a new round for each test. Answer the questions below with what actually happens in your game, even if a rule fails.',
    instructions:['Select <b>Player</b> so you can read its x and y boxes. Use the green flag before each test.','Compare what happened with the expected result.'],
    visual:'<div class="test-table"><table><thead><tr><th>Test</th><th>What to do in Scratch</th><th>What to look for</th></tr></thead><tbody>'+[
      ['Reset','Move the sprites away from their starts, then click the flag. Try again after scoring.','Score 0. Player (0, -100), Star (120, -100), Obstacle (-120, -100).'],
      ['Left','Click the flag. Tap left once.','Player x = -20.'],
      ['Right','Click the flag. Tap right once.','Player x = 20.'],
      ['Star','Click the flag. Move right to Star.','Score 1. “Caught!” for one second. Scoring stops.'],
      ['Obstacle','Click the flag. Move left to Obstacle, then release the key.','“Try again” for one second. Player returns to (0, -100).']
    ].map(row=>'<tr><th scope="row">'+row[0]+'</th><td>'+row[1]+'</td><td>'+row[2]+'</td></tr>').join('')+'</tbody></table></div>',
    check:'Your log has five observations from your game. A result like “x stayed at 0” tells you more than the word “failed.”',
    fix:'If a key seems to do nothing, click the stage and tap it again. Check the selected sprite and its key event before changing a movement number.'
  },
  {
    id:'log', chapter:2, title:'Retest one rule and save', lead:'Use one classmate’s observation to decide whether a rule needs a change. Keep their real comment in your game log.',
    instructions:[
      'During practice, ask a classmate to watch one test and name a rule to check. On exam day, use their saved comment and run the test yourself.',
      'If the rule fails, change the block responsible. If it works, explain which result convinced you to keep it. Repeat the same test from the same start and write the new result.',
      'In Scratch, choose <b>File → Save to your computer</b>. Name the file <b>G8_CatchTheStar_Firstname_Lastname.sb3</b>. Open <b>Game log</b> and choose <b>Download Word log</b> to save your entries as <b>G8_ExamLog_Firstname_Lastname.docx</b>. Use your name for both files. Load the saved SB3 and try the flag to check you have the right version.'
    ],
    check:'Find both files on your computer. Your log should include the goal, all three sprite jobs, the movement explanation, five test results, the comment, your decision, the repeated result and both reflections.',
    fix:'If the project downloads with a different name, rename the downloaded file and keep its .sb3 ending. If Scratch is unavailable, keep your block plan on paper and arrange time to finish in the editor.'
  },
  {
    id:'part-2', chapter:3, title:'Make Star move left',
    lead:'Open the Catch the Star game you already built. You will turn it into a side-scroller, starting with Star.',
    instructions:[
      'Keep your original SB3. Save a second copy of your game as <b>G8_CatchTheStar_Part2_Firstname_Lastname.sb3</b>. Use your own name.',
      'Select <b>Star</b>. In its green-flag stack, keep <b>go to x: 120 y: -100</b>. Under it, add <b>switch costume to Golden star</b> from Looks.',
      'Add <b>forever</b>. Inside it, <b>change x by -4</b>. Below that, add <b>if x position &lt; -220 then</b>. Inside the if, <b>set x to 220</b> and <b>switch costume to Golden star</b>. This brings the gold star back on the right for each lap.'
    ],
    visual:stack('scroll-star','Star · green flag','Go to (120, -100) and switch to Golden star. Forever move left by 4. When x is below -220, set x to 220 and switch to Golden star.'),
    check:'Click the flag. Star moves left toward Player. Your Part 1 catch rule still stops the game at the first catch.',
    fix:'Find x position in Motion and the less-than block in Operators. Put both the set x and switch costume blocks inside the if.'
  },
  {
    id:'collected-costume', chapter:3, title:'Give Star a blank costume',
    lead:'A sprite can change how it looks while its code keeps running. Give Star a blank costume to wear after a catch.',
    instructions:[
      'Select <b>Star</b> and open <b>Costumes</b>. Keep the costume named <b>Golden star</b>.',
      'At the bottom left, move over <b>Choose a Costume</b> and select <b>Paint</b>. Name the new costume <b>Collected</b>. Leave the canvas empty.',
      'Click <b>Golden star</b>, then <b>Collected</b> in the costume list. Watch Star on the stage.'
    ],
    check:'Star appears in Golden star and disappears in Collected. Select Golden star again, then go back to Code.',
    fix:'If Collected still shows a drawing, select that costume and remove the drawing. Keep both costumes in the list.'
  },
  {
    id:'keep-scoring', chapter:3, title:'Make a catch disappear',
    lead:'Player counts the point and sends a message. Star listens for that message and changes into its blank costume.',
    instructions:[
      'Select <b>Player</b>. Find the <b>top if (touching Star?)</b> inside its existing forever loop. Keep <b>change score by 1</b>. Remove the <b>Caught!</b> message and its <b>stop all</b> block.',
      'Under the score block, add <b>broadcast</b> from Events. In its menu choose <b>New message</b> and type <b>Star collected</b>. Under broadcast, add <b>wait until</b> with <b>not</b> around <b>touching Star?</b>.',
      'Select <b>Star</b>. Start a separate stack with <b>when I receive Star collected</b> from Events. Under it, add <b>switch costume to Collected</b> from Looks.'
    ],
    visual:'<div class="stacks">'+stack('scroll-catch','Player · edit the top if inside forever','The top Star if adds 1, broadcasts Star collected and waits for separation. The lower Obstacle if still sends Player to the start.')+stack('scroll-collected','Star · new message stack','When I receive Star collected, switch costume to Collected.')+'</div>',
    check:'Click the flag and stand still. Star disappears when the score reaches 1. Watch the right edge. Star comes back gold and you can catch it again for 2.',
    fix:'If the score changes but Star stays gold, check that both yellow blocks use the same message and that Collected is blank. If Star never comes back, check the costume switch under set x to 220.'
  },
  {
    id:'scroll-obstacle', chapter:3, title:'Send Obstacle across the path',
    lead:'The crystals wait while Star starts moving. This gives Player time to catch Star before jumping.',
    instructions:[
      'Select <b>Obstacle</b>. In its green-flag stack, set the starting position to <b>x: 220 y: -100</b>. Under it, add <b>wait 0.65 seconds</b> from Control.',
      'Below the wait, add <b>forever</b>. Inside it, <b>change x by -4</b>. If <b>x position &lt; -220</b>, <b>set x to 220</b>.',
      'Select <b>Player</b>. Inside the same forever loop, find the <b>lower if (touching Obstacle?)</b>. Keep <b>say Try again for 1 seconds</b>. Replace the go to block below it with <b>stop all</b>.'
    ],
    visual:'<div class="stacks">'+stack('scroll-hazard','Obstacle · green flag','Go to (220, -100), wait 0.65 seconds, then forever move left by 4. When x is below -220, set x to 220.')+stack('scroll-hit','Player · edit the lower if inside forever','The upper Star if still counts each catch. The lower Obstacle if says Try again for 1 second and stops all.')+'</div>',
    check:'Click the flag and stand still. Star moves first and disappears when you score. When the crystals reach Player, you see “Try again” for one second and the round ends.',
    fix:'If the crystals creep left in tiny steps, move the wait above forever. Obstacle waits once at the start of each round.'
  },
  {
    id:'jump', chapter:3, title:'Jump over Obstacle',
    lead:'Stay on the ground to collect Star. Tap the space bar to jump over Obstacle.',
    instructions:[
      'Select <b>Player</b>. Start a separate <b>when space key pressed</b> stack. Add <b>if y position = -100</b> so a jump starts on the ground.',
      'Inside the if, repeat <b>change y by 12</b> ten times to rise. Wait <b>0.25 seconds</b> at the top. Then repeat <b>change y by -12</b> ten times to land.',
      'Click the flag and stand still. When Star disappears, check that the score is 1. Wait until the crystals are about one player-width away, then tap <b>Space</b>. After you land, stay on the ground for the next star.'
    ],
    visual:stack('scroll-jump','Player · new space-bar stack','When space is pressed, if y position equals -100, repeat 10 times: change y by 12. Wait 0.25 seconds. Repeat 10 times: change y by -12.'),
    check:'Can you catch Star, jump over Obstacle and catch Star again in one round? Look for score 2. Save your Part 2 game in Scratch when it works.',
    fix:'If you land on Obstacle, jump a little later. If you hit it as you take off, jump a little earlier. After landing, Player should be back at y = -100.'
  },
  {
    id:'present', chapter:4, title:'Present your finished game', lead:'You have 60 seconds to play your finished Part 2 game and explain one rule in English.',
    instructions:[
      'In Scratch, open your saved <b>G8_CatchTheStar_Part2_Firstname_Lastname.sb3</b>. Click the <b>green flag</b> and show the score at 0. Tap the left arrow, then the right arrow to return to the middle.',
      'Stay on the ground for the first star. Point out that Star disappears and the score reaches 1. When the crystals are about one player-width away, tap <b>Space</b>. Land and catch the next star to reach 2.',
      'Click the flag again. This time let the crystals touch Player. Show the audience the “Try again” message and the end of the round.',
      'Select <b>Player</b>. Point to one of the two <b>if</b> blocks inside the same <b>forever</b> loop. What does it check? What happens when Player touches that sprite?',
      'After presenting, answer the game-log question below. Choose <b>Game log → Download Word log</b>. In the <b>Catch the Star</b> assignment in Google Classroom, attach <b>G8_CatchTheStar_Part2_Firstname_Lastname.sb3</b> and <b>G8_ExamLog_Firstname_Lastname.docx</b> with your own name, then choose <b>Turn in</b>.'
    ],
    visual:stack('scroll-hit','Player · the two checks in your finished game','Inside forever, the upper if checks for Star, adds one point, broadcasts Star collected and waits for separation. The lower if checks for Obstacle, says Try again for one second and stops all.'),
    check:'Could your audience see score 2, see what ends a round, and hear how one if block made something happen?',
    fix:'If you miss class, arrange a time with your teacher to finish and practise before presenting. Use the same saved game and log for your make-up.'
  }
];
