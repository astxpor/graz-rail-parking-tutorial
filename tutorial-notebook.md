# Working notes: Graz rail stops and parking map

These are my working notes from building and testing the Graz rail stops and parking map.

## Why these two stations
I chose Graz Hauptbahnhof and Koflacher Bahnhof because they sit (fairly) close to each other while feeling very different as places to arrive or transfer. 
In Overpass Turbo, I queried rail stations and halts together with bike parking and car parking so I could see how first and last mile options show up around them (in transport planning, people say "first and last mile" for the start or end of a trip, nobody is walking a literal mile just to park their bike)
((The exact query being:
[out:json][timeout:25];
(
  nwr["railway"~"^(station|halt)$"]({{bbox}});
  nwr["amenity"="bicycle_parking"]({{bbox}});
  nwr["amenity"="parking"]({{bbox}});
);
out center tags;))
## How the pieces connect
Most of the work happens in app.js, it reads data/graz-rail-parking.geojson, puts the markers onto the map in index.html, and uses style.css so the layout stays clean.
One detail I noticed is that the summary counts depend on what is currently inside the map frame. Moving or zooming changes the numbers, which is helpful for comparing areas, though it also means the counts are tied to the current view.

## What I saw while testing & clicking
When I clicked on markers, a lot of bike and car parking points had no name, they showed up as "Unnamed". Many also showed "not recorded" for capacity or covered status.
Some bike parking spots had clear capacity numbers or a covered tag, while other car parking spots often had blank or missing details.

## Data and inequality
Because OpenStreetMap is edited by volunteers and contributors, what appears on the map reflects who mapped what and which details they chose to fill in.
If a spot has no capacity listed or is missing from the export, that does not prove the physical space is not there, and a fuller set of tags in one area does not automatically mean fairness or equal access for everyone.
Uneven details in crowd mapped data can make some places better documented than others, so it is worth reading map numbers with a bit of care.