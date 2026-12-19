# The prompts behind the website pictures made with Higgsfield Soul 2.0: 15 locations (3 takes each) and 204 casting portraits.
# The takes and faces that were kept are listed in gen_selection.json. (The rooftops were re-done with a more exact description.)
import json, random, os
OUT = os.environ.get('OUT', 'req'); os.makedirs(OUT, exist_ok=True)
TECH = 'Clean modern digital cinematic capture, crisp natural detail, cinematic film still, rule of thirds.'
FILL = 'The scene fills the whole frame from edge to edge.'
LOC = [
 ('bathhouse', 'A turquoise bathhouse, empty. One shaft of daylight falls from the dome onto the water.',
  'Eye-level wide shot from inside the hall, camera level on the central axis. An octagonal stone pool is set into the middle of the floor; the walls and arched niches are covered in turquoise glazed tiles with thin gold borders; the ceiling is a low brick dome with a round glass oculus. Late-morning daylight comes down through faint steam and lands on the water, the rest of the hall in soft cool shadow. Worn marble floor, wet in places, reflecting the light. Empty deserted interior, still air. Palette of 60% turquoise tile, 30% deep blue-black shadow, 10% warm gold light.'),
 ('rooftops', 'The rooftops of a desert city at dusk. Wind towers against an indigo sky, and one window lit.',
  'High wide shot across the adobe rooftops and small domes of an old Iranian desert city just after sunset. Tall mud-brick wind-catcher towers rise against a deep indigo sky with the first stars; smooth hand-plastered clay walls; a single small window glows warm amber in the middle distance. Empty rooftops, still evening air. Palette of 60% indigo blue, 30% warm clay, 10% amber light.'),
 ('kaluts', 'A desert of sand castles at sunrise. Long shadows, and not one footprint.',
  'Wide establishing shot from ground level in a vast desert of towering wind-carved clay ridges that stand like ruined castles. Low sunrise light rakes in from the right, long hard shadows fall across rippled untouched sand, the sky is clear and pale. Empty, silent, immense. Palette of 60% burnt orange, 30% violet shadow, 10% pale gold sky.'),
 ('forest', 'A road through an old forest in fog. Two headlights, far away.',
  'Eye-level wide shot down the middle of a narrow wet asphalt road that runs through a dense ancient broadleaf forest. Huge moss-covered trunks lean over the road, thick morning fog fills the distance, and a pair of car headlights glows small and soft far down the road. Overcast diffuse light, wet leaves on the asphalt. Palette of 60% deep green, 30% grey mist, 10% warm headlight glow.'),
 ('redshore', 'A beach of red earth beside a turquoise sea. Noon, and nobody.',
  'High-angle wide shot looking along a shoreline where deep red ochre soil and red sand meet a calm turquoise sea. A white crust of salt marks the waterline, the wet red sand is streaked by retreating waves, low red cliffs recede into the distance. Hard overhead noon sun, short shadows. Empty deserted beach. Palette of 60% red ochre, 30% turquoise water, 10% white salt.'),
 ('stairwell', 'The stairwell of an old apartment block in Tehran. Afternoon sun through coloured glass.',
  'Eye-level wide shot looking up a mid-century apartment stairwell. Speckled terrazzo steps, a wrought-iron balustrade with a worn wooden handrail, pale mint-green painted walls. A tall window of coloured glass blocks throws patches of red, amber and blue light across the wall and the steps; dust hangs in the light. Empty, quiet. Palette of 60% mint green, 30% grey terrazzo, 10% coloured light.'),
 ('orchard', 'A pomegranate orchard at the end of autumn. The fruit has split on the branch. Mist.',
  'Eye-level wide shot down a row between pomegranate trees with yellowing leaves. Ripe pomegranates hang split open with ruby seeds showing, fallen fruit lies on dark wet soil, thin morning mist drifts between the trunks, a soft low sun glows behind the trees. Empty orchard, still air. Palette of 60% golden yellow, 30% dark earth, 10% deep red.'),
 ('citydawn', 'Tehran at dawn, seen from a rooftop. The mountains are white and the city is still asleep.',
  'High wide shot over a dense, sprawling city of pale concrete apartment blocks with water tanks on their roofs. A huge snow-covered mountain range fills the whole horizon behind the city; pink dawn light touches the snow while the city lies in cool blue shadow under thin haze, a few scattered lights still on. Palette of 60% cool blue, 30% pink-white snow, 10% amber lights.'),
 ('caravanserai', 'The courtyard of a caravanserai at night. One fire, and all the stars.',
  'Wide shot from inside the square courtyard of an old brick caravanserai, arcades of pointed arches on every side. A single small campfire burns on the stone paving at the centre and warms the nearest arches; above the walls the clear night sky is dense with stars and the band of the Milky Way. Empty courtyard, still air. Palette of 60% deep night blue, 30% dark brick, 10% fire orange.'),
 ('pool', 'An empty swimming pool in midsummer. Sky-blue walls and one white chair.',
  'High-angle wide shot looking down into a drained outdoor swimming pool. The concrete walls and floor are painted sky blue, the paint peeling, the lane lines faded; one white plastic chair stands alone on the floor of the deep end. Hard noon sun, one sharp short shadow. Empty, silent. Palette of 60% sky blue, 30% sun-bleached white concrete, 10% deep shadow.'),
 ('mirrorhall', 'A hall of a thousand mirrors. One candle is enough.',
  'Eye-level wide shot inside the reception hall of an old Persian mansion whose walls and vaulted ceiling are covered in intricate mirror mosaic, thousands of small faceted mirror pieces. A single lit candle on a low brass stand at the centre of the room is multiplied into countless points of light; the polished stone floor reflects the glow. Empty hall, still air. Palette of 60% silver glitter, 30% deep shadow, 10% candle gold.'),
 ('dyeyard', "A dyer's yard. The wool hangs to dry: crimson, saffron, indigo.",
  'Eye-level wide shot in the sunlit brick courtyard of a traditional dye workshop. Long skeins of hand-dyed wool hang in rows from wooden beams, crimson, saffron yellow and indigo blue, still dripping; puddles of coloured water lie on the stone floor beside large copper vats. Late-morning sun comes through the hanging yarn. Empty yard. Palette of 60% crimson, 30% saffron yellow, 10% indigo blue.'),
 ('canyon', 'A canyon as narrow as a corridor. The light comes in for one hour a day.',
  'Eye-level wide shot inside a narrow sandstone slot canyon. Smooth water-carved walls curve overhead, a blade of sunlight enters from above and strikes one wall, warm bounced light fills the passage, the floor is fine untouched sand. Empty, silent. Palette of 60% warm ochre, 30% deep umber shadow, 10% bright gold.'),
 ('harbour', 'A harbour on the Gulf at dusk. Wooden boats, and water the colour of copper.',
  'Wide shot from water level in a quiet harbour on the Persian Gulf. Traditional wooden dhow boats with tall curved prows are moored side by side, their weathered teak hulls dark against still water that reflects a copper and rose dusk sky; light haze, the sun just gone. Empty decks, calm water. Palette of 60% copper orange, 30% dusky violet, 10% dark teak.'),
 ('station', 'The last petrol station before the desert. One light is still on.',
  'Wide shot at dusk of a small old roadside petrol station at the edge of a flat desert. A plain concrete canopy shelters two old fuel pumps, the sign panels are blank and weathered, and a single fluorescent tube glows pale green under the canopy. An empty straight road runs past it; the sky is deep blue-violet with a band of orange on the horizon. Palette of 60% blue-violet dusk, 30% dark asphalt and concrete, 10% pale green light.'),
]
reqs, manifest = [], []
for li, (lid, sentence, body) in enumerate(LOC):
    for v in range(3):
        idx = 100 + li * 10 + v
        reqs.append({'index': idx, 'params': {'model': 'soul_2', 'aspect_ratio': '16:9', 'quality': '2k', 'use_case': 'places', 'prompt': f'{sentence} {body} {FILL} {TECH}'}})
        manifest.append({'index': idx, 'kind': 'loc', 'id': lid, 'take': v, 'sentence': sentence})

rnd = random.Random(7)
AGES = ['in her mid-twenties', 'in her late twenties', 'in her early thirties', 'in her mid-thirties', 'in her late thirties', 'in her early forties', 'in her mid-forties', 'around fifty', 'in her mid-fifties']
ORIGIN = ['an Iranian', 'an Iranian', 'an Iranian', 'an Iranian', 'a Persian', 'a Kurdish', 'an Azeri Iranian', 'a southern Iranian', 'a Lebanese', 'an Armenian Iranian', 'a Middle Eastern']
FACES = ['strong dark brows and almond-shaped dark eyes', 'a long aquiline nose and deep-set brown eyes', 'high cheekbones and hooded hazel eyes', 'a round face with full cheeks and large dark eyes',
         'a narrow face, a sharp jaw and grey-green eyes', 'freckles across the nose and warm brown eyes', 'thick straight brows and a small beauty mark near the lip', 'a broad forehead, soft features and honey-brown eyes',
         'a strong nose with a slight bump and heavy-lidded dark eyes', 'a heart-shaped face with a dimpled chin and dark eyes', 'olive skin, a wide mouth and amber eyes', 'pale skin, faint dark circles and intense black eyes']
HAIR = ['a sharp black chin-length bob', 'long straight black hair tucked behind the ears', 'dark curly hair to the shoulders', 'black hair in a tight low bun', 'short cropped dark hair', 'long wavy chestnut hair',
        'a messy top knot with loose strands', 'black hair with a heavy straight fringe', 'shoulder-length dark hair with silver streaks', 'a long dark braid over one shoulder', 'dark hair slicked back',
        'a loose charcoal headscarf showing dark hair at the front', 'short grey-and-black curls', 'henna-red wavy hair to the collarbone']
POSE = ['facing the camera and looking straight into the lens', 'turned three-quarters to the left with her eyes on the lens', 'turned three-quarters to the right, looking past the camera',
        'in near profile facing left, her eyes turned to the lens', 'with her chin slightly lowered, looking up into the lens', 'with her head tilted a little, looking off to one side']
EXPR = ['a calm, guarded expression', 'a faint knowing smile', 'a serious, searching look', 'tired eyes and a half-smile', 'a proud, steady gaze', 'a soft, open expression', 'one sceptical raised eyebrow',
        'her lips pressed together in thought', 'a small tense smile', 'an unreadable stillness']
DETAIL = ['thin black eyeliner', 'small gold hoop earrings', 'no make-up', 'round wire-rimmed glasses', 'a tiny nose stud', 'dark red lipstick', 'faint natural lines around the eyes', 'pearl stud earrings']
seen = set(); i = 0
while i < 204:
    combo = (rnd.choice(AGES), rnd.choice(ORIGIN), rnd.choice(FACES), rnd.choice(HAIR), rnd.choice(POSE), rnd.choice(EXPR), rnd.choice(DETAIL), rnd.choice(['upper left', 'upper right']))
    if combo[2:4] in seen: continue
    seen.add(combo[2:4]) if len(seen) < 150 else None
    age, origin, face, hair, pose, expr, detail, light = combo
    prompt = (f'Casting photograph for a film, head and shoulders of {origin} woman {age} with {face}, {hair}, wearing a plain black turtleneck, {detail}. '
              f'She is {pose} with {expr}. She stands close to a matte vermilion-red painted wall; a single hard key light from the {light} throws her crisp shadow onto the wall beside her. '
              'Natural skin texture with fine pores. Palette of 60% vermilion red, 30% black, 10% warm skin tone. 85mm portrait lens, her face centred in the frame, clean modern cinematic film still, true-to-life colour.')
    idx = 1000 + i
    reqs.append({'index': idx, 'params': {'model': 'soul_2', 'aspect_ratio': '3:4', 'quality': '1.5k', 'use_case': 'portrait_fashion', 'prompt': prompt}})
    manifest.append({'index': idx, 'kind': 'face', 'desc': f'{age}; {face}; {hair}'}); i += 1
for k in range(0, len(reqs), 12):
    json.dump({'requests': reqs[k:k + 12]}, open(f'{OUT}/b{k // 12 + 1:02d}.json', 'w'))
json.dump(manifest, open(f'{OUT}/manifest.json', 'w'), indent=0)
print(len(reqs), 'requests in', (len(reqs) + 11) // 12, 'batches;', sum(len(r['params']['prompt']) for r in reqs) // len(reqs), 'chars per prompt on average')
