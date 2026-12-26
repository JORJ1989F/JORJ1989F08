# What was done to make these games load faster

Produced by Jack Orville Rose Jr

Every page in this repo was loaded and timed. The slow ones were profiled, and the slowest start-up steps were rewritten. The numbered lists below say what was changed in each one. Levels, rules, sounds and pictures are meant to be the same as before.

**On a Windows PC with Intel graphics.** The first visit is mostly spent building shaders, and the table below does not show that, because it was timed without a graphics card. Measured on a Windows PC with Intel UHD 630 graphics: twenty ordinary shaders took about 10 seconds one after another and 4.7 seconds started together. The texture painters that were split up went from 9 to 2.4 seconds (Kitefur), from 7.8 to 1.2 seconds (Duskbell, Quiltwake, Tidelost) and from over 60 seconds to about 1 second for ten materials (Seamrippers). These are shader timings, not whole page loads. After the first visit Chrome keeps the finished shaders.

**How it was timed.** The original page and the patched page were opened one after the other in Chrome with an empty profile, over a stand-in for GitHub Pages held to 100 Mbit a second and 30 ms, on a slow two-core computer with no graphics card. "Ready" is when the first screen is up and answers. Each figure is one visit, and two visits to the same page can differ by a tenth, so a small change either way means nothing. That computer cannot show what is gained from more processor cores or from a graphics driver that builds shaders side by side.

**Later visits.** What a game has downloaded is kept on the computer, so it starts without asking the site for each file again, and it also starts without a connection. A new publish clears it.

**If you build a game again** from its source folder, run `node speed/repatch.mjs ../JORJ1989F08/games/the-game` from the JORJ1989F10 repo afterwards. It puts the three.js patches back.

| Game | Ready before | Ready now | Changes |
|---|---:|---:|---:|
| Amber Orchard | 1.6 s | 1.4 s | 12 |
| Aurora Hauler | 5.7 s | 4.4 s | 14 |
| Bible Verses | 0.6 s | 0.4 s | 5 |
| Cafe Corner | 6.7 s | 5.6 s | 15 |
| Cinderglaze | 12.8 s | 10.8 s | 12 |
| Clay Studio | 3.2 s | 1.7 s | 7 |
| Clay Studio | 3.9 s | 2.1 s | 11 |
| Dab and the Colourless Book | 0.7 s | 0.6 s | 6 |
| Domes of Coral | 3.9 s | 3.1 s | 12 |
| EasyMix Studio | 0.2 s | 0.2 s | 4 |
| First Warm Rain | 3.1 s | 2.6 s | 15 |
| Foundry Nine | 5.2 s | 3.3 s | 11 |
| Fretly | 0.4 s | 0.3 s | 2 |
| Frostbound | 0.3 s | 0.3 s | 7 |
| Kart Kingdom | 0.8 s | 0.8 s | 3 |
| Kitefur Trilogy | 5.9 s | 4.9 s | 12 |
| ManicRulesGuitar | 0.2 s | 0.2 s | 7 |
| ManicRulesGuitar – fretboard, scales, chords, lessons and games | 0.6 s | 0.5 s | 10 |
| Neon Borough | 0.3 s | 0.2 s | 6 |
| NewStart | 0.2 s | 0.3 s | 3 |
| Paper and Clay Studios | 0.2 s | 0.2 s | 3 |
| Pocket Ref | 1.0 s | 0.9 s | 3 |
| Rain Walk | 3.3 s | 3.2 s | 17 |
| Six Lantern Towns | 3.2 s | 2.6 s | 16 |
| Soufflé Tower | 1.7 s | 1.4 s | 11 |
| Wanderkith | 8.6 s | 7.5 s | 18 |

## Amber Orchard
`games/amber-orchard/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 11 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 15 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. 1 PNG picture is packed tighter with not one pixel changed, which saves 15 KB.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## Aurora Hauler
`games/aurora-hauler/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 58 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 2 typeface files are fetched with the page, so words do not appear late.
10. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
11. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
12. 2 PNG pictures are packed tighter with not one pixel changed, which saves 268 KB.
13. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
14. Pointing at Play in the library starts its downloads before you click.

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
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 19 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
8. 7 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
9. 7 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
10. 6 typeface files are fetched with the page, so words do not appear late.
11. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
12. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
13. 2 PNG pictures are packed tighter with not one pixel changed, which saves 21 KB.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## Cinderglaze
`games/cinderglaze/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 26 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 17 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
8. 257 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
9. 4 typeface files are fetched with the page, so words do not appear late.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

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
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. 6 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
7. 1 picture, model and data file start downloading at once, behind the code, instead of waiting for the game to ask.
8. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
9. Its libraries were shipped with every comment and space. They are now squeezed, which saves 258 KB of download.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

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
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
7. 28 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. 1 PNG picture is packed tighter with not one pixel changed, which saves 14 KB.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## EasyMix Studio
`games/easymix/`

1. 1 typeface file is fetched with the page, so words do not appear late.
2. Its libraries were shipped with every comment and space. They are now squeezed, which saves 9 KB of download.
3. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
4. Pointing at Play in the library starts its downloads before you click.

## First Warm Rain
`games/first-warm-rain/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
7. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
8. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
9. 1 code file is asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
10. 37 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
11. 4 typeface files are fetched with the page, so words do not appear late.
12. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
15. Pointing at Play in the library starts its downloads before you click.

## Foundry Nine
`games/foundry-nine/`

1. The 36 metal, brick and slag photos are fetched and unpacked together; they used to go one after another, each waiting for the last.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Laptops with two graphics chips are asked for the faster one.
6. 1 file the game waits for before anything else is marked as urgent, so it goes ahead of the rest of the downloads.
7. 45 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
11. Pointing at Play in the library starts its downloads before you click.

## Fretly
`games/fretly/`

1. 6 typeface files are fetched with the page, so words do not appear late.
2. Pointing at Play in the library starts its downloads before you click.

## Frostbound
`games/frostbound/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Laptops with two graphics chips are asked for the faster one.
5. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
6. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
7. Pointing at Play in the library starts its downloads before you click.

## Kart Kingdom
`games/kart-kingdom/`

1. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
2. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
3. Pointing at Play in the library starts its downloads before you click.

## Kitefur Trilogy
`games/kitefur/`

1. The animals are sculpted from soft shapes on the computer’s processor. That step now uses flat number lists and finishes in well under half the time, with the same result.
2. The shader that paints the textures was one giant program for all materials; it is now one small program per material, all built side by side (same picture).
3. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
4. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
5. Shaders are built once, for the picture the game draws into. They used to be built a second time for a screen format that was never used.
6. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
7. Laptops with two graphics chips are asked for the faster one.
8. 2 typeface files are fetched with the page, so words do not appear late.
9. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
10. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
11. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
12. Pointing at Play in the library starts its downloads before you click.

## ManicRulesGuitar
`games/fretlab/live/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 3 typeface files are fetched with the page, so words do not appear late.
7. Pointing at Play in the library starts its downloads before you click.

## ManicRulesGuitar – fretboard, scales, chords, lessons and games
`games/fretlab/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 1 code file is asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
8. 3 typeface files are fetched with the page, so words do not appear late.
9. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
10. Pointing at Play in the library starts its downloads before you click.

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

1. The shader that paints the textures was one giant program for all materials; it is now one small program per material, all built side by side (same picture).
2. The texture-painting shaders are all built side by side instead of one after another.
3. Bumps are painted in one short loop instead of three to five written-out copies of the whole material, so Windows builds the shader several times faster (same picture).
4. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
5. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
6. Shaders are built once, for the picture the game draws into. They used to be built a second time for a screen format that was never used.
7. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
8. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
9. Laptops with two graphics chips are asked for the faster one.
10. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
11. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
12. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
13. 60 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
14. 3 typeface files are fetched with the page, so words do not appear late.
15. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
16. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
17. Pointing at Play in the library starts its downloads before you click.

## Six Lantern Towns
`games/six-lantern-towns/`

1. Words show at once in a stand-in typeface and change over when the game’s own arrives, instead of staying invisible.
2. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
3. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
4. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
5. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
6. Laptops with two graphics chips are asked for the faster one.
7. 39 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
8. 14 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
9. 19 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
10. 2 typeface files are fetched with the page, so words do not appear late.
11. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
12. Its libraries were shipped with every comment and space. They are now squeezed, which saves 7 KB of download.
13. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
14. 6 PNG pictures are packed tighter with not one pixel changed, which saves 1143 KB.
15. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
16. Pointing at Play in the library starts its downloads before you click.

## Soufflé Tower
`games/souffle-tower/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. 2 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
7. 6 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
8. 4 typeface files are fetched with the page, so words do not appear late.
9. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
10. 3 PNG pictures are packed tighter with not one pixel changed, which saves 57 KB.
11. Pointing at Play in the library starts its downloads before you click.

## Wanderkith
`games/wanderkith/`

1. Every shader the first view needs is started at once, so the graphics driver builds them side by side instead of one after another.
2. Whenever something new comes into view, all the shaders it needs are started together. Before, the game started one, waited for it, drew, and only then started the next.
3. Shader logs are no longer read back after every build. Each read made the page stop and wait for the graphics card.
4. Large pictures for the 3D surfaces are unpacked on other processor cores, so loading them no longer freezes the page.
5. Laptops with two graphics chips are asked for the faster one.
6. The lighting script starts building its five picture shaders as soon as the canvas exists, not on the first frame.
7. The lighting script’s safety check on the first six surfaces is remembered, so only the first visit waits for it.
8. The lighting script no longer reads the view size back from the graphics card. That made every single frame wait.
9. 25 code files are asked for at the top of the page, all together. Before, each was found only after the one before it had arrived.
10. 3 files the game waits for before anything else are marked as urgent, so they go ahead of the rest of the downloads.
11. 40 pictures, models and data files start downloading at once, behind the code, instead of waiting for the game to ask.
12. 2 typeface files are fetched with the page, so words do not appear late.
13. The loading cover clears in 0.15 seconds once the game is ready, instead of a slow fade.
14. Its libraries were shipped with every comment and space. They are now squeezed, which saves 3 KB of download.
15. What it downloads is kept on the computer, so later visits do not ask the site for each file again. A new publish clears it.
16. 5 PNG pictures are packed tighter with not one pixel changed, which saves 26 KB.
17. Distances are worked out with a routine about five times faster than the browser’s own Math.hypot, from the first line of the page.
18. Pointing at Play in the library starts its downloads before you click.
