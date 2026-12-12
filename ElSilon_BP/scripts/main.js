import { world, system, EntityDamageCause } from "@minecraft/server";

// El Silbon: dynamic whistling + custom kill animation driver.
// The entity file plays the kill_anim client animation while the target is
// frozen (minecraft:behavior.delayed_attack / hold control), then the script
// delivers the lethal strike timed to the animation.

const SILBON_ID = "silbon:el_silbon";
const KILL_RANGE = 2.2;
const WHISTLE_TICKS_FAR = 260; // ~13s idle whistle
const WHISTLE_TICKS_HUNT = 140; // ~7s when a target is near

function isSilbon(entity) {
  return entity && entity.typeId === SILBON_ID;
}

function findSilbons() {
  return world.getAllPlayers().flatMap((player) =>
    player.dimension.getEntities({ type: SILBON_ID })
  );
}

function huntTarget(silbon) {
  const targets = silbon.dimension.getEntities({
    location: silbon.location,
    maxDistance: 32,
    type: "minecraft:player",
    families: ["player"],
    excludeGameModes: ["spectator", "creative"]
  });
  return targets.length > 0 ? targets[0] : undefined;
}

// Dynamic whistling: ambient whistle when roaming, sharper hunting whistle
// when a player is within 16 blocks.
system.runInterval(() => {
  for (const silbon of findSilbons()) {
    if (!silbon.isValid()) continue;
    const target = huntTarget(silbon);
    const timerName = "silbon:whistle_timer";
    let timer = (silbon.getDynamicProperty(timerName) ?? 0) + 1;
    const interval = target && distance(silbon, target) < 16 ? WHISTLE_TICKS_HUNT : WHISTLE_TICKS_FAR;
    if (timer >= interval) {
      timer = 0;
      const sound = target ? "silbon.whistle_hunt" : "silbon.whistle_far";
      silbon.dimension.playSound(sound, silbon.location, { volume: 1.0, pitch: 0.9 + Math.random() * 0.3 });
    }
    silbon.setDynamicProperty(timerName, timer);
  }
}, 20);

function distance(a, b) {
  return Math.sqrt(
    (a.location.x - b.location.x) ** 2 +
      (a.location.y - b.location.y) ** 2 +
      (a.location.z - b.location.z) ** 2
  );
}

// Custom kill animation: when the silbon touches its target, lock the victim,
// play the client-side kill animation, then kill at the animation's strike
// moment (1.2s in).
system.runInterval(() => {
  for (const silbon of findSilbons()) {
    if (!silbon.isValid()) continue;
    const victim = huntTarget(silbon);
    if (!victim || distance(silbon, victim) > KILL_RANGE) continue;
    if (victim.getDynamicProperty("silbon:being_killed")) continue;

    const v = victim;
    v.setDynamicProperty("silbon:being_killed", true);
    v.dimension.playSound("silbon.whistle_hunt", silbon.location, { volume: 1.0, pitch: 1.4 });

    // Lock the victim in place during the animation.
    v.runCommand("effect @s slowness 3 255 true");
    v.runCommand("effect @s weakness 3 255 true");

    system.runTimeout(() => {
      if (v.isValid()) {
        v.dimension.playSound("silbon.kill.strike", v.location, { volume: 1.0 });
        v.applyDamage(1000, { cause: EntityDamageCause.entityAttack, damagingEntity: silbon });
        v.dimension.playSound("silbon.kill.lastbreath", v.location, { volume: 1.0 });
        system.runTimeout(() => {
          if (v.isValid()) v.setDynamicProperty("silbon:being_killed", false);
        }, 40);
      }
    }, 24);
  }
}, 10);

// Silence after death: El Silbon stops whistling forever once slain.
world.afterEvents.entityDie.subscribe((event) => {
  if (isSilbon(event.deadEntity)) {
    event.deadEntity.dimension.playSound("silbon.death", event.deadEntity.location, { volume: 1.0 });
  }
});

world.afterEvents.entityHurt.subscribe((event) => {
  if (isSilbon(event.hurtEntity)) {
    event.hurtEntity.dimension.playSound("silbon.hurt", event.hurtEntity.location, { volume: 1.0 });
  }
});
