const starterFile = 'files/catch_the_star_starter.sb3';
const scratchURL = 'https://scratch.mit.edu/projects/editor/';
const chapters = [
  {name:'Set up your project', icon:'folder', tint:'peach', summary:'Open the starter and meet the three sprites.'},
  {name:'Build the game', icon:'blocks', tint:'lavender', summary:'Connect the blocks for movement, scoring and collisions.'},
  {name:'Test and present', icon:'flag', tint:'mint', summary:'Test your own game, finish your log and practise your demo.'}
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
      'Fit a light blue <b>touching [ ]?</b> block from Sensing into each six-sided hole. Choose <b>Star</b> for the first and <b>Obstacle</b> for the second. Leave space inside each if for its actions.'
    ],
    visual:'<div class="stacks">'+stack('checks','Player · add below the reset blocks','Forever contains two separate if blocks. The first tests touching Star. The second tests touching Obstacle.')+'</div>',
    check:'Trace the orange outline. Forever wraps around both if blocks. Each if has its own space for actions.',
    fix:'If the second if is inside the first, drag it down until the snap line appears just below the first if, still inside forever.'
  },
  {
    id:'star', chapter:1, title:'Give one point for Star', lead:'A condition is a question with a yes or no answer. When “touching Star?” is true, Player runs the blocks inside that if.',
    instructions:[
      'Inside the <b>Star</b> if on Player, put <b>change [score] by (1)</b> from Variables.',
      'Below that, add the purple <b>say [Caught!] for (1) seconds</b> block from Looks. Use the timed version so the message stays visible for a second.',
      'Add <b>stop [all]</b> from Control below the message, inside the same if. This ends the running scripts after the catch. Click the flag to start the next round.'
    ],
    visual:'<div class="stacks">'+stack('star-rule','Player · inside forever','If touching Star, change score by 1, say Caught! for 1 second, then stop all.')+'</div>',
    check:'Click the flag and tap right until Player touches Star. Score should become 1, “Caught!” should appear for one second, and the score should stay at 1.',
    fix:'If the score keeps climbing, look for stop all below the timed message. If it scores before a touch, check that all three actions are inside the Star if.'
  },
  {
    id:'obstacle', chapter:1, title:'Send Player back after a bump', lead:'Touching Obstacle gives the player another try in the same round. The message comes first so you can see what happened.',
    instructions:[
      'Inside the <b>Obstacle</b> if on Player, add <b>say [Try again] for (1) seconds</b> from Looks.',
      'Snap <b>go to x: (0) y: (-100)</b> from Motion below the message, still inside this if. Leave the score alone and let forever keep running.',
      'Click the flag and move left until Player touches Obstacle. Release the key. After the message, try moving right again.'
    ],
    visual:'<div class="stacks">'+stack('obstacle-rule','Player · inside forever','If touching Obstacle, say Try again for 1 second, then go to x 0 y minus 100.')+'</div><details><summary>See how both rules fit on Player</summary><div class="stacks">'+stack('player-rules','Player · complete green-flag stack','The reset blocks come first. Inside forever, the Star if and the Obstacle if sit one after the other.')+'</div></details>',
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
    id:'present', chapter:2, title:'Present your saved game', lead:'On exam day, open your saved Scratch game and your game log. You have 60 seconds to show the game and explain one if block in English.',
    instructions:[
      '<b>Reset.</b> Click the green flag. Point out the starting positions and the score of 0.',
      '<b>Show both controls.</b> Tap left, then right. Move right until you touch Star. Pause so the audience can see “Caught!” and score 1.',
      '<b>Show the other rule.</b> Click the flag for a new round. Move left to Obstacle and release the key. Let the audience see the message and Player’s return.',
      '<b>Explain one if.</b> Point to it on Player. Finish this sentence in your own words: “This if checks whether ____. When that is true, Player ____.”',
      'After your demo, answer the question below. Open <b>Game log</b> and choose <b>Download Word log</b> to save your final copy. In Google Classroom, open <b>Catch the Star</b>, attach your named SB3 and DOCX, then choose <b>Turn in</b>.'
    ],
    check:'Show all five actions and explain one condition within a minute. Check that both named files appear on your Classroom submission.',
    fix:'If you miss class, arrange a time with your teacher to finish and practise before presenting. Use the same saved game and log for your make-up.'
  }
];
