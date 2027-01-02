# DU Campus Arena

[Play in a browser](https://happy123455.github.io/du-campus-arena/play/?rooms=11) or save index.html and open it locally. This game-only edition uses a stylized campus, with original bots and simulated movement.

## Play with friends

Select **Play with friends → Create a room**. Share the QR displayed in the room or copy its invite link. Keep the host in the foreground. Anyone with the code can join while seats remain. The host can switch teams by tapping a name, allow friendly fire in team mode, then start the match.

* Co-op pits the squad against three waves of flying sentries.
* Teams and Free for all end at ten tags. Players return after three seconds.
* A room supports up to eight browsers. Online play uses the Cloudflare [room server](relay/README.md). The QR includes the room code. No Mac launcher or USB is needed. The host decides hits and scores. Rooms are intended for friends and trust player movement.

## Same Wi-Fi without internet

Install Node and run `npm ci` once with an internet connection. Use `npm run lan` to host the included page and local relay. Open the printed Wi-Fi address on the host, create a room and scan that room QR on the other phones. Only use trusted Wi-Fi because this local mode uses HTTP. Stop with Control+C.

## Online relay on Mac

If direct connections time out, run `npm ci` once and then `node online.mjs` in the repository. Chrome opens a room after a temporary localhost.run tunnel passes a WebSocket check. Share the full QR or link. Keep Chrome and Terminal open. Stop hosting with Control+C.

This sends player aliases and game traffic through a third-party relay. Only the guest socket is forwarded. The free address can expire and latency may be high. For friends on the same network, use the Wi-Fi server above.

## Controls

Tap the fullscreen icon on the mission screen or in Pause. On desktop press L. J swings the sword, G throws a bomb and Y fires the flamethrower.

On touch screens, move or steer and accelerate with the left stick. Swipe on open space to look and aim. Hold forward and drag to steer on foot. Hold the fire button and drag to shoot while aiming. Use Sword at close range, Bomb to throw and hold Fuel to use the flamethrower. Collect purple bombs and orange fuel. Change weapons on the right, travel modes on the left and view with 1P/3P. The round radar opens the map.

On desktop, use WASD and mouse, Shift to sprint, V to slide, C for camera, 1–3 for weapons, 4–7 for travel, E/Q to rise or dive in flight, B to brake, R to reload, I for invites, M for map, P to pause locally. The online match stays live.

The files here exclude the survey viewer, phone measurements, TP documents and satellite layers. Textures and sky from Poly Haven. Library credits are embedded in the page.

Online matches compare the cloud and direct connection. Direct appears beside the ping when the direct path wins. Direct connections can reveal network addresses to other players. Share invitations only with trusted friends.
Hold forward and drag the scene to steer. Diagonal input adjusts your line through a turn. Pull back to reverse. Tap a weapon slot with a free finger while moving.

Touch the game once on mobile Chrome to enter fullscreen. Exit with the system Back gesture. Direct connections send time-sensitive movement separately from reliable game events.

## Controls and Campus Relay

Equip Arc 9 and tap Aim or hold right mouse for a 6× scope. Pause and choose **Edit controls & sensitivity** to move or resize a button or a group. Drag the panel header to uncover a button. Save separate portrait and landscape arrangements. Set horizontal and vertical swipe and gyro sensitivity independently. Motion input requires a compatible device and browser permission.

Settings stay on this device. In Profile, **Send this layout to creator** sends one voluntary snapshot of button locations, sizes, screen dimensions and preferences through Cloudflare. The feedback service keeps up to 1,000 submissions and excludes player names, IP addresses and game history from the report. The service uses the connection address for rate limiting.

In a room, slide into the gold ring, drive or ride through cyan, and fly over violet. Each leg gives active players a reward. Tap the relay prompt to hide or reveal it. The public game includes four original noncombat guides.

Meet guides at the cricket ground, library, main gate and Palm avenue. Approach on foot and tap the prompt or press H. Room hosts synchronize reactions to cars, bikes, low-flying birds and shots. Guides recover and award no combat points.

## Carrier Fall · Campus Sweep

Choose Story for standard weather, Tsunami for the flood or Hurricane for the moving eye. Tap Campus Sweep to start at the main gate. Beacon Defence is still the short cricket-field challenge.

* Jump or skip the flight. Pick a landing in the gate circle on the map. Clear the sentries and hold each mint relay for three seconds. Follow the path from the gate to the bus court, library, residences and cricket ground.
* Tap Kit or press T. Light every cell to earn one automatic revival, 90 seconds of flight, a four-second time shift, scope jump and paired portals. Use G or the on-screen cast button. Aim for a flat roof or ground. Place two portals and approach from the lit side. Clear the tool in Kit to restore normal actions.
* Hold forward and look up or down to fly or swim. Sprint spends swim energy. Glide to recharge. Collect turquoise rings and use Pulse near enemies. You can also use your regular weapons. In a storm, stay near the active relay.
* For the secret encounter, investigate the violet signal near the library. The monster effects setting is off by default. Pause to adjust it or the music. Move out of red rings in the final fight.
* V slides, Y uses collected flame fuel. Equip Arc 9 and aim to scope while flying.

## Room games

* Blackout needs three to eight friends. Keepers link five pads in sequence with G. The Shade can jam with J. Discuss over your own voice call. T opens a vote after the initial cooldown. Vote by player order with 1–8 or tap a name. G skips a vote. Ties continue the round. A wrong ejection or a timeout gives the Shade the win.
* Fuse Rush needs two to eight. Tap Toss or press G. Bounce, impact and anchor charges rotate every thirty seconds. First to five opponent tags wins.
* In Teams and Free for all, T slows the room for four seconds with a shared cooldown. Earn a drone strike every three tags and press K to call it on the nearest opponent. Everyone can dodge the marked zone.
* Weather, the hidden encounter, the kit and the carrier campaign are single-player. Combat rooms use the cricket arena.

## Open Series 3.1

Open Racing & Uttarayan. Pick an event and play against four computer rivals or choose Play with friends, create a room and share the QR inside it. The general game QR opens the menu. The QR inside a room includes its invitation. Each person should open the latest version.

GT and Moto follow two laps of a 1.71 km purpose-built circuit around campus. The course assists your heading. Steer with the left thumb and slide the right thumb up to accelerate or down to brake. On a keyboard use WASD or arrows. The Line button toggles the recommended path. Green means the current speed fits the corner. Yellow suggests easing off and red means brake.

Follow a rival closely to recharge more quickly. Boost or Space spends a full charge for two seconds of speed and protection. Pulse or F slows nearby rivals within 19 m for a short time. The pulse has a 10-second cooldown. View or C changes camera. Tap the map or press M to enlarge it.

In Eagle Run, the left thumb banks and changes height. Use the arrows on a keyboard and hold W for extra speed. Steer through the next mint ring and dodge rotating red blades. Missing a gate adds three seconds to your result. There are 24 gates. Boost and Pulse work in the air.

In Uttarayan and Sky Sprint, select Patang, Dart or Broad wing, then tissue, ripstop or film. The choice is saved on this browser. In a shared room everyone chooses their own. View cycles between chase, looking down from the kite and looking up from the field.

* Left thumb down pulls the line. Up loosens it. Move sideways to turn. Keyboard S pulls, W loosens and A/D steer.
* Right thumb up pays out line and down reels in. Use the up and down arrows on a keyboard. Release either thumb to return that control to neutral.
* Try paying out line while pulling with your other hand. Watch the tension and height. Use slack to turn, then pull to stabilise. The coloured strings, map and height list identify competing kites.
* Sky Sprint ends when one player holds 80 m for two seconds or the 90-second round expires. In Uttarayan, cross a rival's line, wait for CUT and pull sharply. Cut kites relaunch after three seconds. Height plus 15 m per cut determines the winner. A cut kite still waiting for launch scores zero.

## Blockworks and Snow

Blockworks is a solo playground with three new towers. Aim and tap Rocket (X) or Place (Z). Timers (N) opens the editor. Add up to six markers. Choose a delay from 1 to 20 seconds and tap Set next to an existing timer to change it. Start or pause them independently, or use Run all. Restart restores the scene.

In Campus Sweep, pause and select Voxels to enable the same tools on the main building groups. This setting is saved locally. Turning it off restores the originals. The blocks are fictional game geometry. They do not describe real construction or predict real damage.

Select Snow, then Campus Sweep. Look for a glowing ring where the next ice bolt will grow. Shoot the cyan base, then dodge sideways. A falling bolt can break nearby benches or cost 32 health. Normal story weather also includes occasional thunder and flashes. Reduced motion on your device suppresses the screen flash. Weather and destruction are solo features.
