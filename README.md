# Graz rail stops and first/last mile parking
 
This small web map looks at 2 rail stops (Graz Hauptbahnhof and Koeflacher Bahnhof) and nearby first/last mile bike and car parking (in transport planning, people say "first and last mile" for the start or end of a trip, nobody is walking a literal mile just to park their bike ;).
The goal is to compare what is around the two stations and also notice what is missing/incomplete in OpenStreetMap.
 
## What this mini-project is about
When we look at a map of transport and parking, it's easy to think of the dots and numbers as a full picture of real life.
Since OpenStreetMap is built by volunteers and community mappers, some places have detailed tags like capacity and cover, while other spots say "Unnamed" or "not recorded".
Here, Graz Hauptbahnhof and Koeflacher Bahnhof are put in one view, making it easy to jump between them, click markers, and see what changes as you move around.
  
## How to run it
You do not need to install packages or run a build step :)
1. Open the project folder in VS Code
2. Make sure data/graz-rail-parking.geojson is inside the data folder
3. Open index.html using Live Server
4. You need an internet connection for the map tiles & Leaflet library
 
## Files in this folder
- index.html: Sets up the page title, station buttons and map box.
- style.css: colors, spacing, and height.
- app.js: Loads the GeoJSON file, draws the markers, adds popups, the jump buttons and updates the visible counts when the map moves.
- data/graz-rail-parking.geojson: The exported OpenStreetMap data for the area.
 
## Getting the data
In Overpass Turbo, I queried rail stations and halts together with bike parking and car parking so I could see how first and last mile options show up around them (in transport planning, people say "first and last mile" for the start or end of a trip, nobody is walking a literal mile just to park their bike).
 
The exact query:
 
```
[out:json][timeout:25];
(
  nwr["railway"~"^(station|halt)$"]({{bbox}});
  nwr["amenity"="bicycle_parking"]({{bbox}});
  nwr["amenity"="parking"]({{bbox}});
);
out center tags;
```
 
I ran it, exported the result as GeoJSON, and saved it as a static file in the data folder.

## What I saw while testing & clicking
When I clicked on markers, a lot of bike and car parking points had no name, they showed up as "Unnamed". Many also showed "not recorded" for capacity or covered status.
Some bike parking spots had clear capacity numbers or a covered tag, while other car parking spots often had blank or missing details.
 
## Things to try and notice
1. Click the Overview, Graz Hauptbahnhof, and Koeflacher Bahnhof buttons and watch how the counts in the top bar change for the current view.
2. Click a few bike and car parking markers and check their name, capacity, and covered status.
3. Notice how many features have no name or no recorded capacity. Ask yourself if a rack or parking spot really is not there, or if nobody added those tags (yet)
4. Pan and zoom and see how the visible counts update after each move.
 
## Data and inequality
The data comes from OpenStreetMap through Overpass Turbo. It is not live parking availability, and missing tags reflect mapping gaps rather than a full official count.
 
Because OpenStreetMap is edited by volunteers and contributors, what appears on the map reflects who mapped what and which details they chose to fill in.
If a spot has no capacity listed or is missing from the export, that does not prove the physical space is not there, and a fuller set of tags in one area does not automatically mean fairness or equal access for everyone.
Uneven details in crowd mapped data can make some places better documented than others, so it is worth reading map numbers with a bit of care.
 