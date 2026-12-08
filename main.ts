import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MILO: [LOCK]+[SCENE]+[ACTION]+[CAMERA]+[SOUND]+[GRADE] each scene. LOCK, paste verbatim: 'Milo, small orange tabby, round head, big amber eyes, white chest, pink nose, dark-tipped tail; Pixar-style soft fur, same proportions always.' SOUND: rain -18dB, lantern hum 220Hz -24dB, piano+strings 72bpm Am, Milo whisper, no other voices, same mix. SCENES: 1 street: Milo under awning, push-in, rain loud, teal. 2 puddle: ripples double light, low angle, hum rises. 3 shop: warm lanterns, nose-to-glass, close-up, music swells. 4 alley: rain thickens, lantern flickers, Milo runs, handheld, hum wavers. 5 rooftop: wide, city rain, lantern high, rain+hum full. 6 glow: close-up, eyes catch flame, rain fades, hum swells, amber. CHECK: render scene 1; if drift, re-paste LOCK, reseed 4242. TOOLS: Midjourney v6 seed 4242 --ar 16:9 --style raw; Runway Gen-4 motion 5, fixed; Topaz 4K 24fps; Resolve teal/amber, sat 1.15, grain .04. LOOK: teal night, amber lantern light, 35mm, eye-level, shallow DOF.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
