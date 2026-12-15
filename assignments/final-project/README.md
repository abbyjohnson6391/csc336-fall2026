https://csc336-fall2026-final.onrender.com/

My app allows players on the AU Women's Ultimate Frisbee Team to display 
core statistics: points scored, discs blocked, and a score for game spirit.
 It allows users to enter their stats, and their name and stats to the "roster". "Rosters" of players 
 and their stats added in the same web session are saved in Mongo. 

My going deeper section consisted of using chart js library from which I made two graphics which 
 display points scored per player in a bar chart, and how much of the team has a spirit score of at least
 5 to measure overall team spirit in a pie chart-both visuals change with each player added in the same 
 web session. Look at chart.jsx and pie.jsx. 

 My getBestDefender api get call is wonky. It works sometimes and others doesn't. Ofte, it won't display the bestDefender until the whole page is refreshed-I think because that then the current roster then becomes the most recent roster saved to mongo which the call searches from to find the player with the most blocks. I tried to add await func(); so it wouldn't run until save was finished but didn't work. 


 Also, my logo picture isn't loading render. 