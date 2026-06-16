//Creates sprites on the screen
var player1Paddle = createSprite(395,200, 10, 50);
var player2Paddle = createSprite(5,200, 10, 50);
var ball = createSprite(200,200, 10, 10);

//Tells score of the players
var player1Score = 0;
var player2Score = 0;

//Lets computer know what game mode we are in and times ball has bounced
var gameState = "serve";
var bounceCounter = 0;

function draw()
{
  //If ball toches the bars then it will incease the velocity of the ball
  if(ball.isTouching(player1Paddle) || ball.isTouching(player2Paddle))
  {
    bounceCounter += 1;
    
    //Increasing the speed
    if(bounceCounter % 3 == 0)
    {
      if(ball.velocityX > 0)
      {
        ball.velocityX += 1;
      }
      else
      {
        ball.velocityX -= 1;
      }
      if(ball.velocityY > 0)
      {
        ball.velocityY += 1;
      }
      else
      {
        ball.velocityY -= 1;
      }
    }
  }
  
  //If background no white then there will be gray lines from the bars
  background("white");
  
  //Displays text about how to serve the ball in the begining of the game
  if(gameState == "serve")
  {
    text("Press Space to serve", 150, 180);
  }

  //How to make the right bar move
  if (keyDown("up"))
  {
    player1Paddle.y -= 8;
  }
  if (keyDown("down"))
  {
    player1Paddle.y += 8;
  }
  
  //How to make the left bar move
  if (keyDown("w"))
  {
    player2Paddle.y -= 8;
  }
  if (keyDown("s"))
  {
    player2Paddle.y += 8;
  }
  
  //Makes the walls called their respectable Edge
  createEdgeSprites();
  
  //What the ball will bounce off of
  ball.bounceOff(player1Paddle);
  ball.bounceOff(player2Paddle);
  ball.bounceOff(topEdge);
  ball.bounceOff(bottomEdge);
  
  //Make it so the bars dont go past the upper and lower walls
  player1Paddle.bounceOff(topEdge);
  player1Paddle.bounceOff(bottomEdge);
  player2Paddle.bounceOff(topEdge);
  player2Paddle.bounceOff(bottomEdge);

  //Makes dotted line that goes dwon from the middle
  for(var i = 0; i < 400; i = i + 20)
  {
    line(200, i, 200, i + 10);
  }
  
  //If the space button is pressed and its time to serve then
  //it will serve the ball
  if(keyDown("space") && gameState == "serve")
  {
    serve();
    gameState = "play";
  }
  
  //If the ball crosses the right wall, awards point to left side
  if(ball.x > 400)
  {
    player2Score ++;
    reset();
  }
  
  //If ball goes across the left wall, awards point to right side
  if(ball.x < 0)
  {
    player1Score ++;
    reset();
  }
  
  //If either side gets over 5 points, then it will reset the game
  //Prompts on how to restart it and who won
  if(player1Score == 5)
  {
    gameState = "over";
    text("Game Over     Right Player Won", 130, 160);
    text("Press R to Restart", 160, 280);
  }
  if(player2Score == 5)
  {
    gameState = "over";
    text("Game Over     Left Player Won", 130, 160);
    text("Press R to Restart", 160, 280);
  }
  
  //If "r" is presses and the game is over then it will reset
  if(keyDown("r"))
  {
    gameState = "serve";
    reset();
    player2Score = 0;
    player1Score = 0;
  }
  
  //Shows score for the player1 and player2 on the top
  text(player1Score, 215, 20);
  text(player2Score, 180, 20);
  
  drawSprites();
}

//The ball starts moving once this function is called
function serve()
{
  //chooses a random number from -3 to 3 and the X and Y velocities
  ball.velocityX = randomNumber(-3, 3);
  ball.velocityY = randomNumber(-3, 3);
  
  //makes the random num ether 3 or -3
  if(ball.velocityX > 0)
  {
    ball.velocityX = 3;
  }
  else
  {
    ball.velocityX = -3;
  }
  if(ball.velocityY > 0)
  {
    ball.velocityY = 3;
  }
  else
  {
    ball.velocityY = -3;
  }
}

//Once a point is scored then the ball will return to 200,200 and not move
function reset()
{
  ball.x = 200;
  ball.y = 200;
  ball.velocityX = 0;
  ball.velocityY = 0;
  player1Paddle.y = 200;
  player2Paddle.y = 200;
  gameState = "serve";
}
