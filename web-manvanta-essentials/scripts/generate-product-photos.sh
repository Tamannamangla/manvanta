#!/usr/bin/env bash
# Regenerates product photos that kpmanish.com does not have.
# Each grade gets its own photo, with the ingredient shown in its true powder colour.
# Output: PNGs in $OUT (convert to 1200px webp as public/images/products/p-<name>.webp).
set -u
OUT="${OUT:-$TMPDIR/gen2/png}"
LOG="${LOG:-$TMPDIR/gen2/log}"
mkdir -p "$OUT" "$LOG"

STYLE="Real unretouched commercial food-ingredient photograph, shot on a Canon EOS R5 with a 100mm macro lens at f/4, soft natural window light from the side, true-to-life colour accuracy, visible fine powder grain texture and a few stray specks of powder on the surface, subtle natural imperfections, shallow depth of field, landscape composition, photorealistic, indistinguishable from a real photo, not CGI, not illustration. Absolutely no text, letters, labels, logos, brand names or printed packaging."

gen() {
  ( rork ai image "$2 $STYLE" --name "p-$1" --aspect-ratio 3:2 --opaque -o "$OUT/"; echo "exit $?" ) > "$LOG/$1.txt" 2>&1 &
}

# Dairy
gen lactobake "A rounded heap of fine pale cream-yellow whey protein concentrate powder in a brushed stainless steel scoop on a lightly floured white marble baker's slab, a halved high-protein muffin beside it showing its soft crumb."
gen lactobar "Fine ivory-white whey protein isolate powder in a clear glass bowl on grey linen, next to dense chewy protein bars cut into pieces showing the interior."
gen mpc "Fine creamy off-white milk protein concentrate powder in a matte white ceramic bowl with an olive-wood spoon resting in it, a glass bottle of fresh milk softly blurred behind, light oak table."
gen sodium_caseinate "A neat mound of very fine bright white sodium caseinate powder on a dark slate board with a small steel measuring scoop, a cup of coffee with creamer swirling in it softly blurred in the background."
gen wpi_native "Brilliant white ultra-fine native whey protein isolate powder in a glass laboratory beaker and a small spill on a white counter, a tall glass of crystal-clear sparkling protein water with ice beside it."
gen wpc35 "Light cream to pale yellowish whey protein concentrate 35 powder, slightly coarser texture, poured from an aluminium scoop into a wide shallow wooden bowl, a few cubes of milk-based caramel fudge and a glass of milk nearby, rustic wooden table."

# Plant proteins
gen rice_protein "Light tan beige brown-rice protein powder with a faint grey-brown tint in a polished coconut-shell bowl, raw brown rice grains spilled around it on natural linen."
gen pea_hydrolysate "Fine pale yellow-cream pea protein hydrolysate powder in a small white porcelain dish, a glass of water beside it with the powder dissolved into a slightly cloudy pale yellow drink, a few dried green peas on the table."
gen pea_isolate "A heap of creamy beige-yellow pea protein isolate powder on a sheet of baking parchment with a small brass spoon, dried yellow split peas and a few fresh green pea pods around it."
gen wheat_gluten "Pale tan beige vital wheat gluten powder in a steel mixing bowl, a stretchy kneaded ball of gluten dough beside it pulled to show elastic strands, golden wheat ears on a wooden board."

# Cocoa (alkalized grades, true colours)
gen cocoa_dark "A sharp conical heap of deep dark-brown alkalized cocoa powder, rich espresso colour, on a pale stone surface with a wooden spoon, a glass of dark chocolate milkshake beside it."
gen cocoa_red "A heap of warm reddish-brown alkalized cocoa powder with a distinct mahogany red tone on a white ceramic plate, a slice of red-brown chocolate sponge cake beside it."
gen cocoa_black "A heap of jet black charcoal-coloured black cocoa powder on a white marble slab with a steel spoon, round black cocoa sandwich cookies with white cream filling stacked beside it."

# Flavours
gen flav_3d "Three small clear glass bowls of fine spray-dried fruit flavour powders in pale strawberry pink, soft mango yellow and pale lime green, fresh strawberries, mango cubes and lime slices beside each bowl, white stone surface."
gen flav_captarome "Fine off-white small-particle encapsulated flavour powder in a steel scoop, an instant cappuccino with frothy foam in a cup being stirred beside it, warm morning light on a wooden counter."
gen flav_durarome "Fine pale orange glassy encapsulated orange flavour granules in a small glass dish, a tall glass of bright orange powdered soft drink with ice and fresh orange halves beside it."
gen flav_thermarome "Fine pale beige heat-stable encapsulated flavour powder in a small bowl, next to golden crispy battered fried snacks and extruded corn puffs on brown kraft paper."
gen flav_flexarome "Medium-size flavour granules in caramel brown and amber tones on a wooden spoon, some sprinkled over a bowl of breakfast cereal, a mug of hot chocolate behind."
gen flav_freezestorm "White and pale icy-blue sugar-free mint pellets and chewing gum pellets on frosted glass with real ice crystals and cold mist, cool blue-white light."
gen flav_functional "Three small amber glass dropper bottles without labels, a pipette releasing a drop of golden flavour liquid, fresh lemon, ginger root and mixed berries around them on a clean white surface."
gen flav_indian "Fine pale yellow saffron-cardamom flavour powder in a small brass katori, saffron threads, green cardamom pods and crushed pistachios around it, a kesar pista kulfi on a stick beside it, dark wood table."
gen flav_liquid "A row of small clear glass vials of liquid flavours in amber, golden and pale yellow, a glass pipette drawing liquid from one, a small dish of cream-coloured powdered flavour in front."
gen flav_saltprint "Fine off-white savoury seasoning powder in a small ceramic bowl, crunchy potato chips lightly dusted with seasoning and a bowl of bhujia namkeen beside it, dark slate."
gen flav_tastegem "A glass of smooth chocolate milk and a bowl of strawberry yoghurt with fresh strawberries, a tiny dish of fine white flavour powder in front, bright airy kitchen."
gen flav_vanillin "Macro shot of white fine needle-like vanillin crystals in a small glass dish, two dark glossy vanilla pods lying beside it on cream linen."

# Carrageenan (one photo per application grade; powder is fine cream to off-white)
CP="a small dish of fine cream-coloured carrageenan powder in the foreground"
gen carr_water_jelly "Clear wobbly fruit water jelly cups with lychee and mango pieces suspended inside, $CP, white surface."
gen carr_jelly_premix "A bowl of red sweetened jelly premix crystals being whisked into hot water in a glass jug, $CP, kitchen counter."
gen carr_dessert_jelly "Layered dessert jelly in a glass with red, orange and white layers and fresh fruit pieces, $CP, pastel table."
gen carr_choc_milk "Smooth chocolate milk being poured into a tall glass with a silky stream, $CP, light wood table."
gen carr_flav_milk "Two plain unlabelled glass bottles of pink rose milk and pale yellow badam milk with chilled condensation, $CP, light blue background."
gen carr_sauces "Ramekins of glossy tomato ketchup, creamy garlic sauce and chilli sauce with french fries, $CP, wooden board."
gen carr_cheese "Processed cheese slices stacked with a bowl of smooth cheese sauce and tortilla chips being dipped, $CP, dark table."
gen carr_chewy "Colourful soft chewy fruit candies, some unwrapped and pulled to show stretch, $CP, white marble."
gen carr_marshmallow "Fluffy pink and white marshmallows piled up, one squeezed to show its soft spring, $CP, pale pink surface."
gen carr_glaze "A fruit tart topped with strawberries, kiwi and blueberries under a shiny clear cold glaze, $CP, pastry kitchen counter."
gen carr_cakes "A slice of moist vanilla sponge cake next to a glass of thick mixed berry smoothie, $CP, light wooden table."
gen carr_bars "Cereal and nut bars bound together, one broken in half, $CP, dark slate."
gen carr_whipped "Stiff white whipped cream being piped from a piping bag onto a cupcake, $CP, cool grey background."

# Pectin (powder is fine light beige to cream)
PP="a small dish of fine light beige pectin powder in the foreground"
gen pectin_fruit_jelly "Sugar-coated fruit jelly candies in orange, lemon and raspberry colours on a white plate, $PP."
gen pectin_juice "A glass of pulpy mango juice and a glass of orange juice with fresh fruit halves, $PP, sunny kitchen."
gen pectin_jelly "Glossy translucent fruit jelly cubes in red and green on a cutting board, $PP."
gen pectin_lassi "A clay kulhad of thick sweet lassi with a cream layer on top, and a steel tumbler of spiced buttermilk with mint, $PP, rustic table."
gen pectin_crushes "A glass jar of strawberry fruit crush with visible fruit pieces, a spoonful drizzling over vanilla ice cream, $PP."
gen pectin_glazing "A round cake with a mirror-shiny glaze and fruit crush topping, $PP, cake stand."

# Other gums
gen cmc "A heap of white slightly granular free-flowing sodium carboxymethyl cellulose powder on a black tray with a steel scoop, a glass of thick smooth fruit syrup beside it."
gen xanthan_200 "Fine cream-white xanthan gum powder in a small bowl, a spoon lifting a thick glossy transparent ribbon of xanthan gel above a glass of water, light stone surface."
gen xanthan_mesh "Slightly granular pale cream xanthan gum powder in a wooden scoop, a bottle of creamy salad dressing and a bowl of salad beside it, bright kitchen."

# Starch (all white, told apart by application)
gen fybrin "Brilliant white resistant starch powder in a glass bowl, high-fibre wholegrain crackers and opaque white panned candies beside it."
gen pure_dent "Fine squeaky pure white corn starch powder in a wooden bowl with a spoon, a fresh yellow corn cob and kernels beside it."
gen foodstar "Fine white wheat starch powder heap with wheat ears, fruit-filled shortbread cookies and a small jug of white sauce beside it."
gen mayofix "A glass bowl of thick creamy pale eggless vegan mayonnaise with a spoon, a small dish of white wheat starch powder and fresh lettuce beside it."
gen regg "A sliced golden eggless pound cake on a board showing a fine moist crumb, a small dish of white starch powder beside it."
gen inscosity "A small bowl of white cold-water-swelling starch powder, a whisk stirring it into cold milk to make a smooth instant vanilla pudding in a glass."
gen pure_set "Glossy colourful gummy bears and jelly sweets on white starch powder in a confectionery mould tray."
gen pure_cote "Crispy golden coated peanuts and crunchy coated french fries in bowls with a small dish of fine white starch powder, dark slate."
gen pure_gel "A cherry pie with glossy thick filling cut open, a bowl of creamy custard and a small dish of fine white starch."

# Sweeteners & polyols
gen isomalt "White isomalt granules in a glass bowl beside clear glassy isomalt sugar-art decorations and sugar-free hard candies catching the light."
gen isomaltulose "White crystalline isomaltulose sugar in a bowl with a spoon, a sports drink bottle without label and fresh fruit beside it."
gen stevia "Fine bright white stevia Reb A sweetener powder in a small bowl with fresh green stevia leaves around it and a cup of tea."
gen sorbitol "White sorbitol granular crystalline powder in a bowl next to white sugar-free chewing gum pellets and mint candies."

echo started
