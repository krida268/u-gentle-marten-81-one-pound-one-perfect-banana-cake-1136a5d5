import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `ONE POUND, ONE PERFECT BANANA CAKE
1 lb (454 g) each: flour, butter, sugar, eggs (~8), black bananas. +1 tsp baking powder, ½ tsp salt.
1. Oven 170°C/340°F. Grease+line 900 g/2 lb loaf tin.
2. Roast bananas 15 min till black+syrupy; mash with juices.
3. Beat butter+sugar 4 min till pale+fluffy. Eggs singly 30 sec each +spoon flour (no curdling).
4. Stir in banana. Sift flour+baking powder+salt over; fold till no dry streaks.
5. Bake 15 min; drop to 160°C/320°F, 50-55 min: golden dome, edges pulling away, skewer moist crumbs not batter, centre 96°C/205°F. Cool 15 min, turn out, wrap warm 1 hr. Moist crumb, caramel crust, toffee-banana perfume.
Variations: A Brown-butter walnut: brown butter, cool 5 min, 100 g toasted walnuts in, demerara top. B Coconut-lime: 80 g coconut, zest 2 limes in; warm lime glaze.
Tips: Moist: stop at last streak—overmixing toughens. Even rise: room-temp butter/eggs hold air; oven shut 50 min or centre sinks. Banana: blackest skins, roasted—banana leads.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT, "utf8");
