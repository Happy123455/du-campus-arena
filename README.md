# DU Campus Arena

[Play in a browser](https://happy123455.github.io/du-campus-arena/) or save index.html and open it locally. This game-only edition uses a stylized campus, with original bots and simulated movement.

## Play with friends

Select **Play with friends → Create a room**. Share the QR displayed in the room or copy its invite link. Keep the host in the foreground. Anyone with the code can join while seats remain. The host can switch teams by tapping a name, allow friendly fire in team mode, then start the match.

* Co-op pits the squad against three waves of flying sentries.
* Teams and Free for all end at ten tags. Players return after three seconds.
* A room supports up to eight browsers. Online play uses PeerJS for discovery and direct WebRTC connections. Some networks block direct connections. The host decides hits and scores. Rooms are intended for friends and trust player movement.

## Same Wi-Fi without internet

Install Node and run `npm ci` once with an internet connection. Use `npm run lan` to host the included page and local relay. Open the printed Wi-Fi address on the host, create a room and scan that room QR on the other phones. Only use trusted Wi-Fi because this local mode uses HTTP. Stop with Control+C.

## Controls

Tap the fullscreen icon on the mission screen or in Pause. On desktop press L. J swings the sword, G throws a bomb and T fires the flamethrower.

On touch screens, move or steer and accelerate with the left stick. Swipe on open space to look and aim. Hold forward and drag to steer on foot. Hold the fire button and drag to shoot while aiming. Use Sword at close range, Bomb to throw and hold Fuel to use the flamethrower. Collect purple bombs and orange fuel. Change weapons on the right, travel modes on the left and view with 1P/3P. The round radar opens the map.

On desktop, use WASD and mouse, Shift to sprint, V to slide, C for camera, 1–3 for weapons, 4–7 for travel, E/Q to rise or dive in flight, B to brake, R to reload, I for invites, M for map, P to pause locally. The online match stays live.

The files here exclude the survey viewer, phone measurements, TP documents and satellite layers. Textures and sky from Poly Haven. Library credits are embedded in the page.
