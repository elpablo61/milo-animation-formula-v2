import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MILO: [LOCK]+[SCENE]+[ACTION]+[CAMERA]+[SOUND]+[GRADE]. LOCK (paste verbatim every scene): 'Milo, small orange tabby, round head, big amber eyes, white chest, pink nose, dark-tipped tail; Pixar-style soft fur, same proportions always.' SOUND LOCK: rain -18dB, lantern hum 220Hz -24dB, piano+strings 72bpm Am, Milo soft childlike whisper, no other voices, same mix every scene. SCENES: 1 rainy street — Milo under dripping awning, push-in; 2 puddle — ripples double the lantern light; 3 lantern shop — warm glow, paper lanterns, nose-to-glass; 4 alley — rain thickens, lantern flickers, Milo runs; 5 rooftop — wide shot, city rain, lantern held high; 6 lantern glow — close-up, eyes catch the flame, rain fades, hum swells. WORKFLOW: Midjourney v6 seed 4242 --ar 16:9 --style raw; Runway Gen-4 motion 5, camera fixed; Topaz 4K 24fps; Resolve: teal shadows, amber highlights, sat 1.15, grain .04. VISUAL LOCK: teal-blue night, amber lantern sole warm light, 35mm, eye-level, shallow depth of field.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
