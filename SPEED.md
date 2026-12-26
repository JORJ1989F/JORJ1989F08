# What was done to make these games load faster

Produced by Jack Orville Rose Jr

Every page in this repo was loaded and timed. The slow ones were profiled, and the slowest start-up steps were rewritten. The numbered lists below say what was changed in each one. Levels, rules, sounds and pictures are meant to be the same as before.

**How it was timed.** The original page and the patched page were opened one after the other in Chrome with an empty profile, over a stand-in for GitHub Pages held to 100 Mbit a second and 30 ms, on a slow two-core computer with no graphics card. "Ready" is when the first screen is up and answers. Each figure is one visit, and two visits to the same page can differ by a tenth, so a small change either way means nothing. That computer cannot show what is gained from more processor cores or from a graphics driver that builds shaders side by side.

**Later visits.** What a game has downloaded is kept on the computer, so it starts without asking the site for each file again, and it also starts without a connection. A new publish clears it.

**If you build a game again** from its source folder, run `node speed/repatch.mjs ../JORJ1989F08/games/the-game` from the JORJ1989F10 repo afterwards. It puts the three.js patches back.

| Game | Ready before | Ready now | Changes |
|---|---:|---:|---:|
| Amber Orchard | 1.6 s | 1.4 s | 11 |
| Aurora Hauler | 5.7 s | 4.4 s | 13 |
| Bible Verses | 0.6 s | 0.4 s | 5 |
| Cafe Corner | 6.7 s | 5.6 s | 14 |
| Cinderglaze | 12.8 s | 10.8 s | 11 |
| Clay Studio | 3.2 s | 1.7 s | 7 |
| Clay Studio | 3.9 s | 2.1 s | 10 |
| Dab and the Colourless Book | 0.7 s | 0.6 s | 6 |
| Domes of Coral | 3.9 s | 3.1 s | 11 |
| EasyMix Studio | 0.2 s | 0.2 s | 4 |
| First Warm Rain | 3.1 s | 2.6 s | 14 |
| Foundry Nine | 5.2 s | 3.3 s | 10 |
| Fretly | 0.4 s | 0.3 s | 2 |
| Frostbound | 0.3 s | 0.3 s | 6 |
| Kart Kingdom | 0.8 s | 0.8 s | 3 |
| Kitefur Trilogy | 5.9 s | 4.9 s | 9 |
| ManicRulesGuitar | 0.2 s | 0.2 s | 6 |
| ManicRulesGuitar – fretboard, scales, chords, lessons and games | 0.6 s | 0.5 s | 9 |
| Neon Borough | 0.3 s | 0.2 s | 6 |
| NewStart | 0.2 s | 0.3 s | 3 |
| Paper and Clay Studios | 0.2 s | 0.2 s | 3 |
| Pocket Ref | 1.0 s | 0.9 s | 3 |
| Rain Walk | 3.3 s | 3.2 s | 12 |
| Six Lantern Towns | 3.2 s | 2.6 s | 15 |
| Soufflé Tower | 1.7 s | 1.4 s | 10 |
| Wanderkith | 8.6 s | 7.5 s | 17 |

## Amber Orchard
`games/amber-orchard/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 11 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
6. 15 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
9. 1 PNG picture is packed tighter with not one pixel changed, which saves 15 KB.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Aurora Hauler
`games/aurora-hauler/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 58 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 2 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. 2 PNG pictures are packed tighter with not one pixel changed, which saves 268 KB.
12. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
13. Pointing at Play in the library starts its downloads before you click.

## Bible Verses
`games/bible-verses/`

1. 6 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
2. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
3. 3 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
4. 3 typeface files are fetched with the page, so words do not appear late.
5. Pointing at Play in the library starts its downloads before you click.

## Cafe Corner
`games/cafe-corner/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 19 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 7 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 7 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 6 typeface files are fetched with the page, so words do not appear late.
10. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. 2 PNG pictures are packed tighter with not one pixel changed, which saves 21 KB.
13. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
14. Pointing at Play in the library starts its downloads before you click.

## Cinderglaze
`games/cinderglaze/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 26 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 17 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 257 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 4 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Clay Studio
`games/clay-studio/`

1. The title card gives way to the studio after 0.9 seconds instead of 2.1.
2. 8 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
3. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
4. 4 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
5. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
6. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
7. Pointing at Play in the library starts its downloads before you click.

## Clay Studio
`games/claystudio/`

1. The title card gives way to the studio after 1.3 seconds instead of 2.7.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. 6 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
6. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
7. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
8. Its libraries were shipped with every comment and space. They are now squeezed, which saves 258 KB of download.
9. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
10. Pointing at Play in the library starts its downloads before you click.

## Dab and the Colourless Book
`games/dab/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
3. 71 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
4. 2 typeface files are fetched with the page, so words do not appear late.
5. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
6. Pointing at Play in the library starts its downloads before you click.

## Domes of Coral
`games/domes-of-coral/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
6. 28 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
9. 1 PNG picture is packed tighter with not one pixel changed, which saves 14 KB.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## EasyMix Studio
`games/easymix/`

1. 1 typeface file is fetched with the page, so words do not appear late.
2. Its libraries were shipped with every comment and space. They are now squeezed, which saves 9 KB of download.
3. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
4. Pointing at Play in the library starts its downloads before you click.

## First Warm Rain
`games/first-warm-rain/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
6. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
7. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
8. 1 code file is asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
9. 37 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
10. 4 typeface files are fetched with the page, so words do not appear late.
11. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
12. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
13. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
14. Pointing at Play in the library starts its downloads before you click.

## Foundry Nine
`games/foundry-nine/`

1. The 36 metal, brick and slag photos are fetched and unpacked together; they used to go one after another, each waiting for the last.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Laptops with two graphics chips are asked for the faster one.
5. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
6. 45 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
9. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
10. Pointing at Play in the library starts its downloads before you click.

## Fretly
`games/fretly/`

1. 6 typeface files are fetched with the page, so words do not appear late.
2. Pointing at Play in the library starts its downloads before you click.

## Frostbound
`games/frostbound/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Laptops with two graphics chips are asked for the faster one.
4. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
5. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
6. Pointing at Play in the library starts its downloads before you click.

## Kart Kingdom
`games/kart-kingdom/`

1. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
2. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
3. Pointing at Play in the library starts its downloads before you click.

## Kitefur Trilogy
`games/kitefur/`

1. The animals are sculpted from soft shapes on the computer’s processor. That step now uses flat number lists and finishes in well under half the time, with the same result.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Laptops with two graphics chips are asked for the faster one.
5. 2 typeface files are fetched with the page, so words do not appear late.
6. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
7. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
8. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
9. Pointing at Play in the library starts its downloads before you click.

## ManicRulesGuitar
`games/fretlab/live/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 3 typeface files are fetched with the page, so words do not appear late.
6. Pointing at Play in the library starts its downloads before you click.

## ManicRulesGuitar – fretboard, scales, chords, lessons and games
`games/fretlab/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 1 code file is asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 3 typeface files are fetched with the page, so words do not appear late.
8. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
9. Pointing at Play in the library starts its downloads before you click.

## Neon Borough
`games/neon-borough/`

1. 5 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
2. 3 typeface files are fetched with the page, so words do not appear late.
3. The connection to the store of big files (game-data) is opened early.
4. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
5. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
6. Pointing at Play in the library starts its downloads before you click.

## NewStart
`games/newstart/`

1. 3 typeface files are fetched with the page, so words do not appear late.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Pointing at Play in the library starts its downloads before you click.

## Paper and Clay Studios
`games/paper-and-clay-studios/`

1. 1 typeface file is fetched with the page, so words do not appear late.
2. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
3. Pointing at Play in the library starts its downloads before you click.

## Pocket Ref
`games/pocket-ref/`

1. 3 typeface files are fetched with the page, so words do not appear late.
2. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
3. Pointing at Play in the library starts its downloads before you click.

## Rain Walk
`games/rain-walk/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
6. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
7. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
8. 60 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 3 typeface files are fetched with the page, so words do not appear late.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Six Lantern Towns
`games/six-lantern-towns/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 39 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 14 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 19 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 2 typeface files are fetched with the page, so words do not appear late.
10. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
11. Its libraries were shipped with every comment and space. They are now squeezed, which saves 7 KB of download.
12. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
13. 6 PNG pictures are packed tighter with not one pixel changed, which saves 1143 KB.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## Soufflé Tower
`games/souffle-tower/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
6. 6 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
7. 4 typeface files are fetched with the page, so words do not appear late.
8. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
9. 3 PNG pictures are packed tighter with not one pixel changed, which saves 57 KB.
10. Pointing at Play in the library starts its downloads before you click.

## Wanderkith
`games/wanderkith/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
3. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
4. Laptops with two graphics chips are asked for the faster one.
5. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
6. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
7. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
8. 25 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
9. 3 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
10. 40 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
11. 2 typeface files are fetched with the page, so words do not appear late.
12. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
13. Its libraries were shipped with every comment and space. They are now squeezed, which saves 3 KB of download.
14. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
15. 5 PNG pictures are packed tighter with not one pixel changed, which saves 26 KB.
16. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
17. Pointing at Play in the library starts its downloads before you click.
