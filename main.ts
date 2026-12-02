import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `ONE POUND, ONE PERFECT BANANA CAKE
1 lb (454 g) each: plain flour, soft butter, sugar, eggs (~8 medium), very ripe black-freckled bananas.
1. Heat oven 160°C/320°F. Grease and line 900 g/2 lb loaf tin.
2. Beat butter and sugar 3-4 min till pale/fluffy. Beat eggs in singly, 30 sec each.
3. Mash bananas with fork; stir in. Sift flour over; fold till just combined, no dry streaks.
4. Level in tin. Bake 65-75 min till deep golden, risen, pulling from sides; centre skewer: moist crumbs, not wet batter. Cool 15 min in tin, turn out. Tender moist crumb, warm caramel-banana perfume.
Variations: A Brown-butter walnut: brown butter nutty-amber, cool 5 min, add 100 g toasted walnuts. B Spiced rum-raisin: soak 100 g raisins in 3 tbsp rum 10 min; add 1 tsp cinnamon, ½ tsp nutmeg.
Tips: Moist crumb: stop folding at last streak—overmixing toughens. Even rise: room-temp eggs/butter hold air; don't open oven before 50 min. Banana flavour: blacker skin=deeper sweetness; pinch of salt lifts banana.`;

const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), TEXT, "utf8");
