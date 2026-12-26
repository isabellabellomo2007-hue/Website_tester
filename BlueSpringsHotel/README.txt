BLUE SPRINGS HOTEL - NETLIFY-READY WEBSITE
===========================================

OPENING THE WEBSITE LOCALLY
1. Extract the BlueSpringsHotel folder from the ZIP.
2. Open the folder.
3. Open index.html in a modern browser.
4. Use the navigation menu to visit all pages.

PUBLISHING ON NETLIFY
1. Sign in to Netlify and create a new site using Netlify Drop, or deploy this folder from a Git repository.
2. Upload the contents of this BlueSpringsHotel folder (index.html must be at the published site's root).
3. In the Netlify site dashboard, open Forms and enable form detection if it is not already enabled.
4. Trigger a new deploy after enabling form detection if required.
5. Submit a test comment on the live Guest Book page.
6. Check the Forms area in the Netlify dashboard for the submission.

PAGES AND FILES
- index.html: home page (Netlify default homepage)
- acknowledge.htm: Acknowledgement of Country
- staff.htm: staff profiles with CSS hover/focus popups
- cossack.htm: information about Cossack
- interest.htm: nearby places, table, supplied fishing video and an embedded video
- activities.htm: activities
- guestbook.htm: guest book form and example reviews
- thank-you.html: confirmation page shown after a successful Netlify Forms submission
- styles.css: shared styling and print layout
- guestbook.js: validation and populate-fields functionality
- images/: logo, hotel image and supplied fishing video

GUEST BOOK / PHP CHANGE
The original actionpage.php file used a local USBWebserver MySQL database. Netlify does not run traditional PHP scripts, so that PHP handler has been removed from this Netlify deployment version.

The guest book form is now configured for Netlify Forms. After the site is deployed and Netlify form detection is enabled, submitted comments are stored in the Netlify dashboard under Forms. The form redirects visitors to thank-you.html after submission.

Important limitation: Netlify Forms stores submissions in the Netlify dashboard; it does not automatically insert them into the example comments table or display new submissions on the website. The two existing example comments remain static. To display new comments dynamically on the website, a separate database or backend integration would be needed.

CONTENT AND IMAGE NOTE
The Blue Springs logo and fishing.webm were supplied in the assessment ZIP. The hotel photograph is an AI-created illustrative image for this local prototype. The staff cards use initials as simple profile placeholders because no staff photographs were supplied. Replace these with client-approved photographs before a real hotel launch.

The embedded YouTube video requires internet access. All other pages and local assets work from the extracted folder.
