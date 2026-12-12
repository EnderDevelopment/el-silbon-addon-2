# El Silbón - The Whistler

El Silbón is a Minecraft Bedrock add-on that brings the terrifying Venezuelan legend of The Whistler into your world as a hostile custom creature. This add-on includes a custom 3D model of an extremely tall, thin figure wearing a wide-brimmed hat and carrying a bone-filled sack on his back, with glowing eyes and original whistling and ambient sound effects. El Silbón uses a unique reversed-distance whistle mechanic: a distant-sounding whistle means he is very close, while a loud, close whistle means he is actually far away. He hunts players with custom AI, plays a frightening custom kill animation when he reaches his victim, spawns rarely at night, and runs fully in Minecraft Bedrock Edition using behavior pack logic, resource pack animations, and the Script API.

## Install

1. Download the `.mcaddon` file for this project.
2. Open the file with Minecraft Bedrock Edition (version 1.26.40 or newer). Minecraft will import both the behavior pack and the resource pack automatically.
3. Create or edit a world and activate both packs: "El Silbon - The Whistler" (behavior) and its matching resource pack.
4. Set the world difficulty to Hard. El Silbón only spawns on Hard difficulty.
5. Add the two PNG texture and sound files listed below if you are building from source.

### Required manual assets (source builds only)

The repository contains code and JSON only. To get full visuals and audio, add:

- `ElSilon_RP/textures/entity/el_silbon.png` - a 64x64 texture matching the UV layout of `geometry.silbon`.
- Sound files under `ElSilon_RP/sounds/entity/silbon/` with the names used in `sound_definitions.json`: `whistle_far`, `whistle_far_2`, `whistle_hunt`, `whistle_hunt_2`, `kill_strike`, `last_breath`, `hurt`, `death`.

Without them, the add-on still works: El Silbón spawns and hunts, but he is silent and renders with a missing texture.

## Use

1. Load a Hard-difficulty survival world at night. El Silbón spawns naturally on the surface in plains-tagged biomes with a low spawn weight (herd size 1), so encounters stay rare.
2. Listen for the whistle. If the whistle sounds faint and distant, El Silbón is dangerously close - check behind you. If it sounds loud and near, he is actually far away. The whistle interval also changes: he whistles more frequently while hunting a nearby player.
3. Avoid melee contact. El Silbón has 80 HP, ignores knockback, takes no fall damage, and deals high melee damage. If another hostile mob attacks you, El Silbón prioritizes attacking that mob first, then returns to hunting you.
4. If he reaches you within his kill range, the custom kill animation plays: he reaches out, grabs you, and the animation ends with a lethal strike. Slowness and weakness effects lock you in place during the animation.
5. Defeating him drops custom loot and grants experience. Once slain, his death sound plays and the whistling stops.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/df0a104e-42c0-44ed-9f86-71803f1500c4?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=df0a104e-42c0-44ed-9f86-71803f1500c4
