SAMA — A LITTLE LOVE WEBSITE
=============================

FILES
-----
index.html   First page: animated flower bouquet and YES / NO question.
love.html    Second page: romantic letter and an empty photo frame.
style.css    All visual styles and animations.
script.js    Floating hearts, bouquet reveal, and button interactions.
assets/      Put your photo here if you want.

HOW TO RUN
----------
1. Extract the ZIP file.
2. Open the folder.
3. Double-click index.html.
4. The website opens in your browser.

HOW TO ADD YOUR PHOTO
---------------------
1. Put your photo inside the assets folder.
2. Rename it to: our-photo.jpg
3. Open love.html in a text editor.
4. Find these two lines:
   <!-- <img src="assets/our-photo.jpg" alt="Our favorite memory together"> -->
   <div class="photo-placeholder">
5. Remove the HTML comment around the img line, and remove the photo-placeholder div.
   The photo section should contain:
   <img src="assets/our-photo.jpg" alt="Our favorite memory together">

HOW TO EDIT THE LOVE MESSAGE
----------------------------
Open love.html and edit the paragraphs inside:
<div class="letter-message">

NOTES
-----
- Tailwind CSS is loaded from its CDN, so an internet connection is needed for Tailwind.
- Google Fonts also use an internet connection. The site still works offline with fallback fonts.
- This is a static website; no server or database is required.


HOW TO ADD YOUR SONG
--------------------
1. Put your audio file inside the assets folder.
2. Rename it to: music.mp3
3. Keep the audio file at: assets/music.mp3
4. Open index.html. The site tries to start the music automatically.
   Some browsers block autoplay with sound. In that case, the song starts
   after the visitor's first tap, click, or key press.
5. Use music that you have permission to use.


Update included: the bouquet is now a realistic rose bouquet image, the name is Basmati, and the crescent moon illustration is much smaller.
