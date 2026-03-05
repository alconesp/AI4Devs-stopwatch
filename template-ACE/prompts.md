# First prompt

# Role
Expert on web development using HTML, JS and CSS

# Stack
- HTML5
- Vanilla JS (ES6). Don't use any framework
- CSS

# Requirements
Create a web page to have a stopwatch and a countdown with the following elements:
- The first screen should have only two options, one to show the stopwatch and another to show the countdown
- When clicking on an option, the screen should show the option selected using an animation.
- Stopwatch
  - The screen should have two sections. One to show the timer, and a second to show two buttons.
  - Start button. When clicking on start button, the timer will start and we will see it changing in the timer section. After clicking the button, the label will change to "Pause". When clicking on pause, the timer will stop counting and the button label will change to "Continue". Clicking on continue, the timer will continue counting.
  - Clear button. The second button will be used to reset the timer to 0. When clicking this button, the timer will be reset and the Start button's label will be changed to "Start"
  - We should also provide a link to come back to the first screen
- Countdown
  - The screen should have two main sections. One to show the timer, and a second to show the buttons needed to start the countdown and to clear it.
  - In the second section we will have 10 buttons with numbers, from 0 to 9. A button to set the countdown and a button to clear it.
  - Clicking on any number button will add a value to the timer. E.g: first value of the timer 00:00:00, if we click on 2, the timer will be updated to 00:00:02, clicking on 4 will update the timer as follow 00:00:24, clicking on 5 will update the timer to 00:02:45.
  - When clicking on Start, the countdown will start. The button's label will be changed to "Pause" and all the buttons to add new values will be disabled. If we click on "Pause", the timer will stop counting and the label will be changed to "Continue". If we click on "Continue", the label will be changed to "Pause" and the timer will start counting again.
  - Clicking on Clear button will set the countdown to 0, it will stop the timer, it also enables all the buttons again and the Start button's label will change to "Start"
  - We should also provide a link to come bak to the first screen.

# Technical requirements
- You will use only two files: index.html (html and css) and script.js
- Use the image provided to learn about the desired style