# Graz rail stops and first/last mile parking

This small web map looks at rail stops and nearby bike and car parking around Graz Hauptbahnhof and Koeflacher Bahnhof.
The main goal is to compare what is around the two stations and also notice what is missing or incomplete in OpenStreetMap.

## What this project is about
When we look at a map of transport and parking, it is easy to treat the dots and numbers as a complete picture of real life.
Since OpenStreetMap is built by volunteers and community mappers, some places have detailed tags like capacity and cover, while other spots say "Unnamed" or "not recorded".
Here, Graz Hauptbahnhof and Koflacher Bahnhof are put in one view, making it easy to jump between them, click markers, and see what changes as you move around.

## How to run it
You do not need to install packages or run a build step :)
1. Open the project folder in VS Code.
2. Make sure data/graz-rail-parking.geojson is inside the data folder.
3. Open index.html using Live Server so your browser can load the local GeoJSON file.
4. You need an internet connection for the map tiles and Leaflet library.

## Files in this folder
- index.html: Sets up the page title, station buttons, live summary bar, and map box.
- style.css: Controls the colors, spacing, and map height.
- app.js: Loads the GeoJSON file, draws the markers, adds popups, handles the jump buttons, and updates the visible counts when the map moves.
- data/graz-rail-parking.geojson: The exported OpenStreetMap data for the area.
- tutorial-notebook.md: My step by step notes on building the map and what stood out in the data.

## Things to try and notice
1. Click the Overview, Graz Hauptbahnhof, and Koeflacher Bahnhof buttons and watch how the counts in the top bar change for the current view.
2. Click a few bike and car parking markers and check their name, capacity, and covered status.
3. Notice how many features have no name or no recorded capacity. Ask yourself if a rack or parking spot really is not there, or if nobody added those tags yet.
4. Pan and zoom and see how the visible counts update after each move.

## Data Source and Limits
The data comes from OpenStreetMap through Overpass Turbo and is saved as a static GeoJSON file.
It is not live parking availability, and missing tags reflect mapping gaps rather than a full official count.