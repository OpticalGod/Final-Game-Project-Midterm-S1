//Game Project


//Global Variables

//Game Character Position
var gameChar_x;
var gameChar_y;
var floorPos_y;

//Arrays for World Elements
var tree_x = [];
var clouds = [];
var cloud_move = [];
var mountains = [];
var mountains_move =[];
var collectable_x = [];
var collectables = [];
var canyon = [];

//Camera Control (used for scrolling)
var cameraPosX = 0;

//Score (for collected gems)
var collectable_score = 0;

//Game Character Color Pallet
let skin = "#FFD7B3";
let body = "#F2A86B";
let charcoal = "#2E2E2E";

//Control Flags
let isFalling = false;
let isLeft = false;
let isRight = false;
let isPlummeting = false;
let gameIsOver = false;


//Setup Function
function setup()
{
	//Creates canvas
	createCanvas(
		1024,
		576,
	);
	//Sets the floor height
	floorPos_y = height * 3/4;
	//Sets initial position of game character
	gameChar_x = width/2;
	gameChar_y = floorPos_y;

	
	//Initialize the collectable objects
  	collectables = [
    {x_pos1 : 420,y_pos1 : 405,isFound : false},
    {x_pos1 : 950,y_pos1 : 360,isFound : false},
    {x_pos1 : 1200,y_pos1 : 405,isFound : false},
    {x_pos1 : 1850,y_pos1 : 405,isFound : false},
    {x_pos1 : 2150,y_pos1 : 360,isFound : false},
  ]


  	//Initialize the non-moving cloud objects
	clouds = [
    {x_pos: 200, y_pos: 100, size: 1},
    {x_pos: 500, y_pos: 80, size: 0.8},
    {x_pos: 920, y_pos: 100, size: 1},
    {x_pos: 1500, y_pos: 120, size: 1.2},
    {x_pos: 2200, y_pos: 90, size: 1},
  ]


  	//Initialize the moving cloud objects
	cloud_move = [
    {x_pos: 410, y_pos: 100, size: 0.7},
    {x_pos: 630, y_pos: 80, size: 0.6},
    {x_pos: 1110, y_pos: 120, size: 0.7},
    {x_pos: 1910, y_pos: 90, size: 0.6},
  ]


	//Initialize the mountain objects  
	mountains = [
    { x_pos: 400, y_pos: floorPos_y, width: 250, height: 250 },
    { x_pos: 950, y_pos: floorPos_y, width: 180, height: 180 },
    { x_pos: 1900, y_pos: floorPos_y, width: 300, height: 300 },
    { x_pos: 1350, y_pos: floorPos_y, width: 300, height: 300 },
  ]


  	//Initialize the moving mountain objects
  	mountains_move = [
    { x_pos: 450, y_pos: floorPos_y, width: 250, height: 250 },
    { x_pos: 750, y_pos: floorPos_y, width: 180, height: 180 },
    { x_pos: 1200, y_pos: floorPos_y, width: 300, height: 300 },
    { x_pos: 2200, y_pos: floorPos_y, width: 180, height: 180 },
  ]


  	//Initialize the x-positions for trees
	tree_x = [
		300,
		600,
		800,
		1100,
		1500,
		1700,
		2100,
		2600,
	]
  
 
	//Initialize the canyon objects
  	canyon = [
    {x_pos :100,y_pos :432,width:100,length:150},
    {x_pos :700,y_pos :432,width:100,length:150},
    {x_pos :1350,y_pos :432,width:100,length:150},
    {x_pos :1950,y_pos :432,width:100,length:150},
  ]
}

//Draw Function (Main Game Loop)
function draw()
{
	//Sky
	background("#7DE6FF");

	
	//Floor
	noStroke();
  	fill("#A6FFB5");
  	rect(
		0,
		floorPos_y,
		width,
		height - floorPos_y,
	);
	
	
	//Camera Position (Offset to keep character centered)
	cameraPosX = gameChar_x -width/2;

	//To keep world elements relative to camera postion
	push();
	
	//To make the world scroll as character moves
	translate(
		-cameraPosX,
		0,
	);


	//Sun
  	stroke("#4A4A4A");
  	strokeWeight(1);
  	fill("#FFDFA3");
	//Sun's x-position is fixed so it follows the character
  	ellipse(
		160 + cameraPosX,
		100,
		80,
		80,
	);
	

	//Mountain_move (Moving mountains in the background)
  	for (var i = 0; i < mountains_move.length; i++) {
    	var mountain = mountains_move[i];

    	push();
		scale(0.7); //Draw them smaller
		stroke("#4A4A4A");
		strokeWeight(1);
    	fill("#E4A7FF");
    	
		//Draw the main shape
		triangle(
      	mountain.x_pos+ cameraPosX * 0.6, //Apply 0.6 parallax factor
      	mountain.y_pos + 185,
      	mountain.x_pos + mountain.width / 2+ cameraPosX * 0.6,
      	mountain.y_pos + 185 - mountain.height,
     	mountain.x_pos + mountain.width+ cameraPosX * 0.6,
      	mountain.y_pos + 185,
    	);

    	fill("#CC7CFF"); //Darker color for shade effect
    	
		//Draw the shaded part
		triangle(
      	mountain.x_pos+ cameraPosX * 0.6,
      	mountain.y_pos + 185,
      	mountain.x_pos + mountain.width / 2+ cameraPosX * 0.6,
      	mountain.y_pos + 185 - mountain.height,
      	mountain.x_pos + 100+ cameraPosX * 0.6,
      	mountain.y_pos + 185,
    	);
    	
		pop();
  	}


	//Mountains (Main Mountains)
  	for (var i = 0; i < mountains.length; i++) {
        var mountain = mountains[i];
    	
		stroke("#4A4A4A");
    	strokeWeight(1);
    	fill("#E4A7FF");
    	
		//Draw the main shape
		triangle(
      	mountain.x_pos,
      	mountain.y_pos,
      	mountain.x_pos + mountain.width / 2,
      	mountain.y_pos - mountain.height,
      	mountain.x_pos + mountain.width,
      	mountain.y_pos,
    	);

    	fill("#CC7CFF"); //Darker color for shade effect
    	
		//Draw the shaded part
		triangle(
      	mountain.x_pos,
      	mountain.y_pos,
      	mountain.x_pos + mountain.width / 2,
      	mountain.y_pos - mountain.height,
      	mountain.x_pos + 100,
      	mountain.y_pos,
    	);
  	}


	//Cloud_move (Moving clouds in the background)
  	noStroke()
  	for (var i = 0; i < cloud_move.length; i++){
        var cloud = cloud_move[i];

		//Draws the shadow offset by a few pixels
    	fill("#CFCFCF")
    	ellipse(
			cloud.x_pos - 17 + cameraPosX * 0.9, //Apply 0.9 parallax factor
			cloud.y_pos + 2,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + 16 + cameraPosX * 0.9, //Apply 0.9 parallax factor
			cloud.y_pos + 2,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos - 2 + cameraPosX * 0.9, //Apply 0.9 parallax factor
			cloud.y_pos - 3,
			75 * cloud.size,
			75 * cloud.size,
		);
        
		//Draws the main cloud
    	fill("#FFFFFF");
    	ellipse(
			cloud.x_pos - 15 + cameraPosX * 0.9, //Apply 0.9 parallax factor
			cloud.y_pos,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + 18 + cameraPosX * 0.9, //Apply 0.9 parallax factor
			cloud.y_pos,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + cameraPosX * 0.9, //Apply 0.9 parallax factor
			cloud.y_pos-5,
			75 * cloud.size,
			75 * cloud.size,
		);
  	}


	//Clouds (Main clouds)
  	noStroke()
  	for (var i = 0; i < clouds.length; i++){
        var cloud = clouds[i];

		//Draw the shadow
    	fill("#CFCFCF")
    	ellipse(
			cloud.x_pos-3,
			cloud.y_pos+3,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + 67 * cloud.size,
			cloud.y_pos+3,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + 27 * cloud.size,
			cloud.y_pos - 7 * cloud.size,
			80 * cloud.size,
			80 * cloud.size,
		);
        
		//Draws the main cloud 
    	fill("#FFFFFF");
    	ellipse(
			cloud.x_pos,
			cloud.y_pos,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + 70 * cloud.size,
			cloud.y_pos,
			60 * cloud.size,
			60 * cloud.size,
		);
    	ellipse(
			cloud.x_pos + 30 * cloud.size,
			cloud.y_pos - 10 * cloud.size, 
			80 * cloud.size, 
			80 * cloud.size,
		);
  	}
	
	
	//Trees
  	stroke("#4A4A4A");
  	strokeWeight(1);
  	for (var i = 0 ; i < tree_x.length; i++){
    	var treePos_x = tree_x[i];
    	var treePos_y = floorPos_y-60; //Base of the trunk

		//Draw the tree trunk
    	fill("#E6A96B");
    	rect(
			treePos_x + 20,
			treePos_y - 10,
			20,
			72
		);

		//Draw the foliage (3 overlapping triangles)
    	fill("#79F8D0");
    	triangle(
			treePos_x,
			treePos_y,
			treePos_x+30,
			treePos_y - 40,
			treePos_x + 60,
			treePos_y,
		);
    	triangle(
			treePos_x + 5,
			treePos_y - 20,
			treePos_x + 30,
			treePos_y - 50,
			treePos_x + 55,
			treePos_y - 20,
		);
    	triangle(
			treePos_x + 10,
			treePos_y - 40,
			treePos_x + 30,
			treePos_y - 60,
			treePos_x + 50,
			treePos_y - 40,
		);

		//Draw a small decoration at the top
    	fill("red")
    	ellipse(
			treePos_x + 30,
			treePos_y - 60,
			5,
			5,
		);
  	}

	
	//Canyon
  	for (var i = 0 ; i < canyon.length; i++){
  		var canyons = canyon[i];
  
  		//Draw the canyon
		noStroke();
  		fill("#FFD8B0");
  		rect(
			canyons.x_pos,
			canyons.y_pos,
			canyons.width,
			canyons.length,
		);
  		
		//Draw borders
		stroke("#4A4A4A");
  		strokeWeight(1);
  		line(
			canyons.x_pos,
			canyons.y_pos,
			canyons.x_pos,
			576
		);
  		line(
			canyons.x_pos+canyons.width,
			canyons.y_pos,
			canyons.x_pos+canyons.width,
			576
		);
  	}

  
	//Collectable gem
  	for (var i = 0 ; i < collectables.length; i++){
    	var collectable = collectables[i]
  		
		//Only draw the gem if it hasn't been collected
		if (!collectable.isFound){
			//Draw the main shape of the gem
    		noStroke();
    		fill("#B5D9FF");
    		triangle(
				collectable.x_pos1,
				collectable.y_pos1,
				collectable.x_pos1+20,
				collectable.y_pos1,
				collectable.x_pos1+10,
				collectable.y_pos1+15,
			); //Bottom facet

    		fill("#BFD0FF");
    		triangle(
				collectable.x_pos1,
				collectable.y_pos1,
				collectable.x_pos1+5,
				collectable.y_pos1-6,
				collectable.x_pos1+5,
				collectable.y_pos1,
			);
    		triangle(collectable.x_pos1 + 20,
				collectable.y_pos1,
				collectable.x_pos1 + 15,
				collectable.y_pos1-6,
				collectable.x_pos1 + 15,
				collectable.y_pos1
			);
    		rect(
				collectable.x_pos1+5,
				collectable.y_pos1-6,
				10,
				6,
			); //Top middle facet

			//Draws the outlines
    		stroke("#4A4A4A");
    		strokeWeight(1);
    		line(
				collectable.x_pos1,
				collectable.y_pos1,
				collectable.x_pos1+10,
				collectable.y_pos1+15,
			);
    		line(
				collectable.x_pos1,
				collectable.y_pos1,
				collectable.x_pos1+5,
				collectable.y_pos1-6,
			);
    		line(
				collectable.x_pos1+5,
				collectable.y_pos1-6,
				collectable.x_pos1+15,
				collectable.y_pos1-6,
			);
    		line(
				collectable.x_pos1+15,
				collectable.y_pos1-6,
				collectable.x_pos1+20,
				collectable.y_pos1,
			);
    		line(
				collectable.x_pos1+20,
				collectable.y_pos1,
				collectable.x_pos1+10,
				collectable.y_pos1+15,
			);

			//Check for collision with the game character
    		var d = dist( 
				gameChar_x,
				gameChar_y,
				collectable.x_pos1,
				collectable.y_pos1,
			);
    		
			if (d < 40){ //If the distance is less than 40 pixels
      			collectable.isFound = true //Mark as collected
      			collectable_score ++ //Increment the score
    		}
  		}
		//Score Display
    	fill(255)
    	stroke("#4A4A4A");
    	strokeWeight(2);
    	textSize(20);
		//Display the score in the top left, fixed on the screen
    	text('Score ' + collectable_score, 20 + cameraPosX , 30 );
	}


	//Game Characater Drawing
  	stroke("#4A4A4A");
  	strokeWeight(1);

	//The drawing code uses a series of ellipses, rects, and triangles
	//To render the character in different poses based on the state flags.
  	
  	//Jumping left
  	if(isLeft && isFalling){
    	fill(skin);
		ellipse( //Head
			gameChar_x-3,
			gameChar_y-45,
			20,
		);
    	rect(gameChar_x-15, //Left Arm
			gameChar_y-35,
			5,
			18,
		);
    	
		fill(charcoal);
		triangle( //Tail
			gameChar_x+10,
			gameChar_y,
			gameChar_x+10,
			gameChar_y-8,
			gameChar_x+20,
			gameChar_y-4,
		);
    	ellipse( //Left Eye
			gameChar_x-6,
			gameChar_y-47,
			3,
		);
    	
		fill(body);
		rect( //Body
			gameChar_x-10,
			gameChar_y-33,
			20,
			35,
		);
    	
		fill(charcoal);
		rect( //Legs
			gameChar_x-8,
			gameChar_y-5,
			5,
			15,
		);
		rect(
			gameChar_x,
			gameChar_y-5,
			5,
			15,
		);
    	
		fill(skin);
		rect( //Right Arm
			gameChar_x+8,
			gameChar_y-35,
			5,
			18,
		);
  	}

  	// jumping right
  	else if(isRight && isFalling){
    	fill(skin);
		ellipse( //head
			gameChar_x+3,
			gameChar_y-45,
			20,
		);
    	rect( //Right Arm
			gameChar_x+10,
			gameChar_y-35,
			5,
			18,
		);
    	
		fill(charcoal);
		ellipse( //Right Eye
			gameChar_x+6,
			gameChar_y-47,
			3,
		);
    	triangle( //Tail
			gameChar_x-10,
			gameChar_y,
			gameChar_x-10,
			gameChar_y-8,
			gameChar_x-20,
			gameChar_y-4,
		);
    	fill(body);
		rect( //Body
			gameChar_x-10,
			gameChar_y-33,
			20,
			35,
		);
    	fill(charcoal);
		rect( //Legs
			gameChar_x-5,
			gameChar_y-5,
			5,
			15,
		);
		rect(
			gameChar_x+3,
			gameChar_y-5,
			5,
			15,
		);
    	fill(skin);
		rect( //Left Arm
			gameChar_x-13,
			gameChar_y-35,
			5,
			18,
		);
  	}

  	// walking left
  	else if(isLeft){
    	fill(skin);
		ellipse( //Head
			gameChar_x-3,
			gameChar_y-40,
			20
		);
    	rect( //Left Arm
			gameChar_x-15,
			gameChar_y-25,
			5,
			18,
		);
    	
		fill(charcoal);
		triangle( //Tail
			gameChar_x+10,
			gameChar_y+3,
			gameChar_x+10,
			gameChar_y-5,
			gameChar_x+20,
			gameChar_y-1,
		)
    	rect( //Left Leg
			gameChar_x-8,
			gameChar_y,
			5,
			15,
		);
		rect( //Right Leg
			gameChar_x,
			gameChar_y,
			5,
			15,
		);
		ellipse( //Left Eye
			gameChar_x-6,
			gameChar_y-42,
			3,
		);

    	fill(body);
		rect( //Body
			gameChar_x-10,
			gameChar_y-30,
			20,
			35,
		);

    	fill(skin);
		rect( //Right Arm
			gameChar_x+8,
			gameChar_y-25,
			5,
			18,
		);
  	}

  	// walking right
  	else if(isRight){
    	fill(skin);
		ellipse( //Head
			gameChar_x+3,
			gameChar_y-40,
			20,
		);
    	rect( //Right Arm
			gameChar_x+10,
			gameChar_y-25,
			5,
			18,
		);
    	
		fill(charcoal);
		rect( //Left Leg
			gameChar_x-5,
			gameChar_y,
			5,
			15,
		);
		rect( //Right Leg
			gameChar_x+3,
			gameChar_y,
			5,
			15,
		);
    	triangle( //Tail
			gameChar_x-10,
			gameChar_y+3,
			gameChar_x-10,
			gameChar_y-5,
			gameChar_x-20,
			gameChar_y-1,
		);
    	
		ellipse( //Right Eye
			gameChar_x+6,
			gameChar_y-42,
			3,
		);
    	
		fill(body);
		rect( //Body
			gameChar_x-10,
			gameChar_y-30,
			20,
			35,
		);
    	
		fill(skin);
		rect ( //Left Arm
			gameChar_x-13,
			gameChar_y-25,
			5,
			18,
		);
  	}

  	// jumping facing forward
  	else if(isFalling || isPlummeting){
    	fill(skin);
		ellipse( //Head
			gameChar_x,
			gameChar_y-45,
			20,
		);
    	rect( //Left Arm
			gameChar_x-15,
			gameChar_y-35,
			5,
			18,
		);
		rect( //Right Arm
			gameChar_x+10,
			gameChar_y-35,
			5,
			18,
		);
    	
		fill(charcoal);
		ellipse( //Eyes
			gameChar_x-3,
			gameChar_y-47,
			3,
		);
		ellipse(
			gameChar_x+3,
			gameChar_y-47,
			3,
		);
    	
		fill(body);
		rect( //Body
			gameChar_x-10,
			gameChar_y-33,
			20,
			35,
		);
    	
		fill(charcoal);
		rect( //Legs
			gameChar_x-8,
			gameChar_y-5,
			5,
			15,
		);
		rect(
			gameChar_x+3,
			gameChar_y-5,
			5,
			15,
		);
  	}

  	//Standing still
  	else{
    	fill(skin);
		ellipse( //Head
			gameChar_x,
			gameChar_y-40,
			20,
		);
    	rect( //Left Arm
			gameChar_x-15,
			gameChar_y-25,
			5,
			18,
		);
		rect( //Right Arm
			gameChar_x+10,
			gameChar_y-25,
			5,
			18,
		);
    	
		fill(charcoal);
		rect( //Legs
			gameChar_x-8,
			gameChar_y,
			5,
			15,
		);
		rect(
			gameChar_x+3,
			gameChar_y,
			5,
			15,
		);
		ellipse( //Eyes
			gameChar_x-3,
			gameChar_y-42,
			3,
		);
		ellipse(
			gameChar_x+3,
			gameChar_y-42,
			3,
		);
    	
		fill(body);
		rect( //Body
			gameChar_x-10,
			gameChar_y-30,
			20,
			35,
		);

		//End the translation block
    	pop()
  	}


	//Game State Logic
	//Check for Game Over
  	if(collectable_score == 5 || isPlummeting && gameChar_y > height){
    	gameIsOver = true;  
  	}
  	
	//Display Game Over message
	if(gameIsOver){
    	fill(255);
    	stroke("#4A4A4A");
    	strokeWeight(2);
    	textSize(50);
		//Center the text on screen
    	text(
			'Game Over',width/2 + cameraPosX,
			height/2,
		);
  	}

	//Character Movement And Interaction Code
  	if (!gameIsOver){
  		let Over_canyon = false //Flag to track if character is currently over a canyon
		//Check if the character is horizontally above any canyon
  		for (var i = 0 ; i < canyon.length; i++){
    		if (gameChar_x > canyon[i].x_pos && gameChar_x < canyon[i].x_pos + canyon[i].width){
      			Over_canyon = true;
      			break; //Exit the loop as soon as a canyon is found
    		}  
  		}
  		
		//Logic for falling into a canyon
		if(Over_canyon && gameChar_y >= floorPos_y){
    		isPlummeting = true;
    		gameChar_y += 20; //Accelerate the fall
  		}
  		
		//Reset plummeting flag when character is back on the floor
		else if(gameChar_y == floorPos_y){
    		isPlummeting = false;
  		}
  		
		//Handle horizontal movement (move left)
		if(isLeft){
    		gameChar_x -= 5;
  		}
  		
		//Handle horizontal movement (move right)
		if(isRight){
    		gameChar_x += 5;
  		}
  		//prevents player leaving world
  		gameChar_x = constrain(
			gameChar_x,
			20, //Minimum x-position
			2400, //Maximum x-position
		);

		//Gravity: Apply vertical movement if the character is above the floor
  		if(gameChar_y<floorPos_y){
    		gameChar_y += 3;
    		isFalling = true;
  		}
  		
		//Character is grounded
		else{
    		isFalling = false;
  		}
 	}

}

//Input Handlers
// Key Pressed Handler
function keyPressed()
{
	//Ignore input if the game is over
	if(gameIsOver){
    	return;
  	}

	//Handle move left
  	if(key == "a"){
    	isLeft = true;
	}
  	
	//Handle move right
	else if(key == "d"){
    	isRight = true;
  	}
  	
	//Handle jump ('w' or 'spacebar') only if not currently falling (to prevent double jump)
	else if(key == "w"&& !isFalling){
    	gameChar_y -= 130;
	}
  	
	else if(key == " "&& !isFalling){
    	gameChar_y -= 130;
  	} 
  	
	//If plummeting, stop all horizontal movement
	if(isPlummeting){
    	isLeft = false;
    	isRight = false;
	}
  	
	//If all collectables are found, stop all movement (Game Over - Win)
	if(collectable_score == 5){
    	isLeft = false;
    	isRight = false;
  	}  	
}

//Key Released Handler
function keyReleased(){
	//Stop moving left
	if(key == "a"){
    	isLeft = false;
  	}
  	
	//Stop moving right
	else if(key == "d"){
    	isRight = false;
	}
}
	

