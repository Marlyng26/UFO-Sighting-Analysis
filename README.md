# Searching UFO reports by date

The table starts with 111 reported sightings. Each row includes the date, location, reported shape, duration, and the observer’s comments. I wanted a reader to be able to find the accounts from a single day while keeping the original wording in view.

Open the [Level 1 page](UFO-level-1/index.html/index.html) from a downloaded copy of the repository. Enter `1/1/2010` and select **Filter Table**, or press Enter. Clear the field and submit again to bring back every report.

The [JavaScript](UFO-level-1/js/app.js) builds the rows from the [included records](UFO-level-1/js/data.js). The dates use month/day/year without leading zeros. The interface uses D3 and Bootstrap from a CDN.
