# Sewer fact check (2026-12-02, fresh clone, dossier not read)

Method: opened every cited URL except where noted; recomputed derived numbers; checked page images for the Bazalgette paper. Verdict key: PASS keep as written, FIX use the safe wording, CUT drop.

Counts: PASS 23, FIX 17, CUT 1 (total 41).

## Cross-cutting findings
- Reframed twist ('one speed sets a different slope for every pipe size') SURVIVES: Ten States 33.41 states the 2.0 ft/s full-pipe basis with Manning n = 0.013 and my recomputation gives 2.01 to 2.19 ft/s for all 13 sizes from 8 to 42 inches. Limits to say on air: it is 'up to 42 inches' (48 in and larger asks 3.0 ft/s), exact slopes are Ten States/Virginia only (EPA/Fairfax, WSSC differ), and 'flowing full' is a design basis, not what the pipe does on a dull day (EPA: low-flow design 1 ft/s).
- 'Too steep and the water outruns the solids': no support in sewer standards. For building drains it is a trade belief that lab work (NBS 1981, 2 to 6 percent; PERC 2012, 1 to 2 percent; Curtin/ICC BSJ 2026) does not support. Use only as a myth, scoped to house-size drains; NBS flags a possible optimum slope.
- NEW usable line: Bazalgette 1865 Middle Level Sewer, 17.5 ft/mile at the upper end falling gradually to 2 ft/mile at the outlet as the sewer grew from 4.5 x 3 ft to 9.5 x 12 ft: size sets slope in 1865 (6.6).
- Disraeli quote date is 15 July 1858 (Hansard), not 15 June; the cost line is 'about 3 million pounds guaranteed by government', not 'borrow'.
- README beat 1 'a pencil thickness per yard' is wrong: 3.7 mm per yard. Say '4 millimetres per metre'.
- Blocked or unopened: IRC code text (codes.iccsafe.org), Ask About Ireland, Gresham slides, Cholera and the Thames Faraday page, San Diego sewer design body, Hansard 15 June not needed. None load-bearing.

## Per claim
### 1.1 PASS
- Safe wording: Unchanged. Say 'recommended minimum' and attribute to the Ten States Standards: 8-inch sewer, 0.40 feet of fall per 100 feet (0.4 percent).
- Notes: Ten States 2014 33.41 table opened (pdftotext): 8 inch 0.40. Virginia 9VAC25-790-320 B.2 and Bentley/Walski (0.004) agree. Virginia's table is the same lineage as Ten States, not independent. EPA/Fairfax shows 0.47 and 0.42 and WSSC is steeper, so never say 'the' slope as universal.

### 1.2 PASS
- Safe wording: Unchanged, scoped: 'The Ten States Standards set 8 inches as the smallest public gravity sewer carrying raw wastewater.'
- Notes: Ten States 33.1 verbatim; EPA congrasew says the same. Virginia allows 6-inch (and 4-inch for settled sewage), so do not say all states.

### 1.3 FIX
- Safe wording: Unit conversions are right: 0.4 percent is about 0.05 inch per foot (0.048), 4 mm per metre, about 21 feet per mile (21.1). Safe house-drain line: 'A small house drain, 2 1/2 inches or smaller, is required to fall at least a quarter inch per foot, about 2 percent, roughly five times the street main.' Do NOT say 'a house drain' generally and do NOT say 'a pencil thickness per yard' (README beat 1).
- Notes: Recomputed: 0.4% x 12 = 0.048 in/ft; x 1000 = 4.0 mm/m; x 5280 = 21.12 ft/mi; 0.25/12 = 2.08%; 2.08/0.4 = 5.2. Per yard the main falls 0.4% x 36 in = 0.144 in = 3.7 mm, about two stacked quarters, not a pencil (pencil is 6 to 8 mm). The five-times ratio holds only for fixture drains 2.5 in and smaller; 3 to 6 inch building drains need 1/8 in/ft (1.04%, about 2.6x the main) under the model code per JASpector, and ICC says 3 inch and larger may be flatter than 1/4. Local codes differ. IRC text on codes.iccsafe.org could not be opened (blocked), JASpector is a paraphrase site.

### 2.1 FIX
- Safe wording: 'State design standards ask for sewers sloped so the water moves at least 2 feet per second, about 0.6 metres per second, when the pipe is flowing full, for pipes up to 42 inches.' Do not say 'on a dull day' or 'at every flow'.
- Notes: Ten States 33.41: 'mean velocities, when flowing full, of not less than 2.0 feet per second (0.6 m/s), based on Manning's formula using an n value of 0.013'. This is a full-pipe calculation. For a circular pipe the half-full velocity equals the full-pipe velocity in Manning's equation, which is why NJIT can say 'full or half full'. Real dry-weather flow is shallower and slower; EPA says typical low-flow design velocity is 1 ft/s (0.3 m/s) and peak dry weather above 2 ft/s. Virginia uses n 0.014 with the same slope table (internal mismatch, not our problem). NJIT notes also 2 fps at one-third peak. Conflicts to leave out: WSSC 2.5 fps half-full, Practical Engineering 'three feet or one meter per second'.

### 2.2 PASS
- Safe wording: Unchanged: slow flow lets solids settle and the pipe clogs.
- Notes: EPA ('A minimum velocity must be maintained to reduce solids deposition'), Bentley/Walski, Ten States ('self-cleansing velocities') all opened.

### 2.3 FIX
- Safe wording: 'For the biggest sewers, 48 inches and up, the Ten States Standards ask for at least 3 feet per second, full.' Attribute to Ten States; use only if needed.
- Notes: Ten States 33.41 verbatim. Searched for a second source: Virginia table stops at 36 in; NC DEQ and Iowa DNR have the 2.0 rule but nothing for 48 in+ (Iowa's 3.0 fps is for inverted siphons). Still single-source. Matters to the reframe: 'one speed at every size' is true only up to 42 inches; say 'up to 42 inches'.

### 2.4 PASS
- Safe wording: 'The speed is a stand-in for the push the flow puts on the pipe floor, called tractive or shear stress. The 2 foot per second rule works out to roughly 1 mm sand grains and about 0.87 newtons per square metre.' Say 'roughly'.
- Notes: Bentley/Walski (16 Feb 2021) quote verified: 1 mm sand grains, 0.0181 lb/ft2 (0.867 N/m2), 'velocity on the order of 2 ft/s'. Unit check: 0.0181 x 47.88 = 0.867. ASCE J. Environ. Eng. 135(12), 2009, 'Tractive Force Design for Sanitary Sewer Self-Cleansing' abstract (page opened; abstract only) says the 2007 ASCE/WEF manual recommends the TF method. Do not claim the manual itself was read.

### 2.5 PASS
- Safe wording: Unchanged: slopes slightly flatter than the table may be allowed where flow depth at design average flow is 0.3 of the diameter or more, with written maintenance assurance.
- Notes: Ten States 33.42 verbatim; Virginia B.3 agrees.

### 2.6 FIX
- Safe wording: 'Slow flow lets solids and slime build up, and that makes hydrogen sulfide, the rotten-egg gas that causes odours and corrodes pipe. Designers aim for 2 feet per second or more to help prevent it.' Skip the methane and explosion line unless attributed to EPA.
- Notes: Second source found: Ontario Design Guidelines for Sewage Works 5.7.6: 'Sulphide problems can be minimized by designing... at velocities of 0.6 m/s (2.0 ft/s) or higher' and 5.6 'Solids deposition and slime growth can lead to anaerobic conditions'. EPA congrasew (Qasim 1994) says the methane/explosion line. Ten States 33.41 also says steeper slopes may be desirable 'to control sewer gases'.

### 3.1 PASS
- Safe wording: Ten States table, attributed: 8 inch 0.40, 12 inch 0.22, 24 inch 0.08, 42 inch 0.037 feet per 100 feet, about a tenfold drop. Do not present these as universal.
- Notes: All 13 table rows checked against Ten States 33.41 text. 0.40/0.037 = 10.8. Virginia repeats the table (same lineage). EPA/Fairfax (0.47/0.42, 0.26/0.24, 0.08/0.088) and WSSC differ, so the shape holds but exact numbers are Ten States only.

### 3.2 PASS
- Safe wording: 'Plug each slope in the Ten States table into Manning's equation and every size from 8 to 42 inches comes out at about 2.0 to 2.2 feet per second. The table is one speed, written as a different tilt for each size.' Label as our own calculation.
- Notes: Recomputed independently: V = (1.486/n) (D/4)^(2/3) S^(1/2), n = 0.013, D in ft, full pipe. Results: 8 in 2.19; 10 in 2.13; 12 in 2.13; 15 in 2.04; 18 in 2.06; 21 in 2.08; 24 in 2.04; 27 in 2.02; 30 in 2.01; 33 in 2.03; 36 in 2.02; 39 in 2.02; 42 in 2.01. Matches the research table. Slope that gives exactly 2.00: 8 in 0.334, 12 in 0.194, 24 in 0.077, 42 in 0.0366, so the small sizes carry a little margin (rounded-up legacy values). Metric 0.6 m/s is 1.97 ft/s, fine. Derived, not a published statement; Ten States itself states the n = 0.013 / 2.0 ft/s basis, TxDOT gives the same full-pipe Manning form.

### 3.3 PASS
- Safe wording: 'A deeper stream pushes harder on the pipe floor for the same tilt, so a bigger pipe can lie flatter.' Attributed to the tractive-stress explanation (Walski; ASCE).
- Notes: Bentley/Walski 'The deeper the water and the steeper the slope, the greater the tractive stress' verified. ASCE abstract: TF slopes flatter for typical to larger flows, steeper for smaller flows (abstract only).

### 3.4 FIX
- Safe wording: 'The same pattern shows in buildings: small drains, 2 1/2 inches or less, need a quarter inch of fall per foot; the model code lets larger drains be flatter.' Add '1/8 inch per foot for 3 to 6 inch' only as 'under the model plumbing code', and never as universal.
- Notes: JASpector (paraphrase site) gives 1/4 for 2.5 in and smaller and 1/8 for 3 to 6 in. ICC Building Safety Journal verified: 'most common... 1/4 inch per foot' and '3-inch and larger... may be run at a slope less than 1/4 inch', but it does not give 1/8. Official IRC text could not be opened (blocked). Local codes vary.

### 3.5 FIX
- Safe wording: 'Robert Manning, an Irish engineer, presented the formula to the Institution of Civil Engineers of Ireland in December 1889 and it was published in 1891.' Optional: chief engineer of the Office of Public Works 1874 to 1891. Do not say he invented it or that it was his alone.
- Notes: SDSU Ponce page opened and confirms: born 1816 (Normandy, France), died 1897, proposed 4 Dec 1889 at age 73, appeared 1891, chief engineer OPW from 1874 to retirement in 1891. Ask About Ireland (second source) could not be re-opened (blocked), so only the Ponce-verified facts are cleared. Skip birthplace entirely.

### 4.1 PASS
- Safe wording: 'The steep limit is erosion, not clogging: above about 10 feet per second the standards call for special protection against scour and impact.'
- Notes: Ten States 33.45 verbatim; EPA congrasew (Qasim 1994) 'Velocities higher than 3.0 m/s (10 feet/second) should be avoided because they may cause erosion and damage to sewers and manholes'.

### 4.2 FIX
- Safe wording: If used, attribute: 'One utility's design manual warns of debris buildup, surcharging and hydrogen sulfide where a steep pipe is followed by a flatter one.' Or cut. Do not cite Practical Engineering for this.
- Notes: WSSC S-9-2008 verified: 'When steep pipe segments are followed by sections with flatter slopes, problems may occur' (debris accumulating, surcharging, hydrogen sulfide). Single source. The cited Practical Engineering quote does NOT support it: PE's 'too steep' means the sewer ends up too deep below the surface ('If the slope is too steep compared to the ground, the sewer can eventually become too deep'). EPA congrasew only says velocity and depth are affected when slope changes. San Diego guide has a hydraulic-jump chapter but the body text could not be read.

### 4.3 FIX
- Safe wording: Allowed only as a myth the video tests, never as fact. Safe wording: 'Plumbers are often taught that if a drain is too steep the water outruns the solids and leaves them behind. When researchers tested house-size drains, solids travelled farther on steeper pitches, not less far.' Scope every use to building drains at roughly 1 to 6 percent. Do NOT say 'busted' for sewers, do NOT say steeper is always better, and do NOT say ICC disputes it (see notes).
- Notes: BUSTING EVIDENCE CHECKED. (1) NBS 1981, NBSIR 81-2266 (Mahajan), opened: exploratory test, one 76 mm (3 in) pipe, slopes 0.02, 0.04, 0.06, cylindrical solids (not real waste). Abstract and conclusion 5(d): solid velocity and distance travelled increased with slope. But conclusion 4: with large water volumes velocity at 0.06 was lower than at 0.04, 'indicating the possible existence of an optimum value of the drain slope... requires further examination'. So the study does not prove 'steeper is always fine'; it also does not show water outrunning solids, it measured solid speed and travel distance. (2) ICC Building Safety Journal, 23 March 2026, Steve Wright (Curtin University research, 100 mm pipe, WC flushes, miso/soy-flour test solids): calls it 'an industry belief from some' and says tissue paper acts as a 'sliding dam' so solids are not left behind; increasing gradient restored transport. This is a contributed article by the researcher, NOT ICC policy, and its results are preliminary ('final validation currently underway'). The original URL with a double slash returns a 404; use the path without it. (3) PERC 2012 drainline study (Contractor magazine summary, Mader 2012): 2 percent beat 1 percent, slope the biggest variable; says nothing on liquid outrunning solids. (4) NBS cites Kamata et al. (Tokyo) that travel distance rises with slope. (5) Ballanco, PM Engineer, 1 Jan 2002: personal anecdote of a professor's forgotten equation; opinion column, weak, do not use as evidence. All evidence is building drains and flushes; none is municipal sewers. Whole lab range is 1 to 6 percent. Verdict: the folk belief has no experimental support at house-drain scales; the 'busting' is limited to that scale. Sewers: Ten States is silent on 'outrunning' and only limits steepness via scour (above 10 ft/s) and anchoring (20 percent). Also say 'plumbers' lore' or 'some' (ICC wording), not 'the trade'.

### 4.4 PASS
- Safe wording: 'Sewers on slopes of 20 percent or more must be anchored with concrete anchors so the pipe does not creep downhill.' Attribute to Ten States / Virginia.
- Notes: Ten States 33.46 verbatim (anchors every 36 ft at 20 to 35%, 24 ft at 35 to 50%, 16 ft above 50%); Virginia B.5 agrees. 'Creep' is our paraphrase of 'displacement'; Ten States wording is 'anchored securely'.

### 5.1 PASS
- Safe wording: 'A gravity sewer must keep sloping, so over flat ground it gets deeper and deeper until pumping is cheaper.'
- Notes: Practical Engineering (2022) 'sewers must always slope, meaning they often end up well below the ground surface... stops being feasible to chase the slope'; EPA 'Slope requirements may drive the pipe deep into the ground'.

### 5.2 PASS
- Safe wording: Unchanged.
- Notes: EPA lift-station fact sheet verbatim (lower to higher elevation; source not high enough or excessive excavation depth); Practical Engineering agrees.

### 5.3 PASS
- Safe wording: 'Trenches deeper than about 3 metres (10 feet) cost a lot more because of the shoring and bigger equipment.'
- Notes: EPA lift-station fact sheet verbatim ('deeper than three meters (10 feet)'); Practical Engineering says deeper excavation is harder, more dangerous, more expensive (no number).

### 5.4 PASS
- Safe wording: Unchanged: wet well, set level triggers pump, force main to a higher point.
- Notes: Practical Engineering states wet well, pump at set depth, force main; EPA lists wet-well and pumps and level-sensing controls.

### 5.5 PASS
- Safe wording: 'Force mains are designed for about 2 feet per second at least and about 8 feet per second at most.'
- Notes: Ten States 49.1 verbatim (2 ft/s cleansing; 8 ft/s max to avoid head loss and protect valves); EPA force-main fact sheet 'between 0.6 to 2.4 m/s (2 to 8 feet per second)'.

### 5.6 PASS
- Safe wording: Unchanged.
- Notes: EPA: power interruption stops conveyance and can flood upstream; 'less reliable'; standby and emergency power. Practical Engineering: 'clogs in lift stations can be a daily occurrence' (wipes).

### 5.7 FIX
- Safe wording: 'The EPA's own fact sheet says wastewater pumping should be avoided where gravity is feasible, because lift stations cost more to build, run and maintain.' Attribute to EPA.
- Notes: EPA lift-station fact sheet verbatim: 'wastewater pumping should be avoided, if possible and technically feasible'. Searched for an independent source; only more EPA-lineage text. Still single-source, so attribute it. Practical Engineering supports the weaker idea that pumping is the alternative when digging stops being feasible, not that pumping should be avoided.

### 5.8 FIX
- Safe wording: 'Even the wet well floor is sloped, steeply, toward the pump inlet so solids do not pile up.' Drop the number.
- Notes: Ten States 42.63: 'minimum slope of 1 to 1 to the hopper bottom'. EPA fact sheet says 'minimum recommended wet-well bottom slope is to 2:1 to allow self-cleaning'. The two numbers conflict (or use different conventions), so say it without a number.

### 6.1 PASS
- Safe wording: 'Joseph Bazalgette (1819 to 1891) was Chief Engineer of the Metropolitan Board of Works and primarily responsible for London's main sewer network.'
- Notes: Science Museum Group collection page, London Museum, Thames Water all opened.

### 6.2 FIX
- Safe wording: 'In the hot summer of 1858 the stench from the Thames, the Great Stink, was so bad that it pushed politicians to approve a huge sewer scheme.' Optional: sheets soaked in lime hung over Westminster windows (Thames Water). Say 'pushed', not 'disrupted'.
- Notes: Science Museum blog: 'In the hot summer of 1858'; Thames Water: Great Stink 1858, Parliament covered windows with lime-soaked sheets; Guardian (inkl): drove lawmakers to act. Wikipedia lead not needed. 'Disrupted Parliament' rests only on Wikipedia.

### 6.3 FIX
- Safe wording: 'On 15 July 1858 the Chancellor of the Exchequer, Benjamin Disraeli, told the House of Commons the Thames had become "a Stygian pool, reeking with ineffable and intolerable horrors." He put the cost of cleaning the river and finishing the main drainage at about 3 million pounds, which the government proposed to guarantee.' The date in claims.json (15 June) is wrong; the Guardian's 'unbearable horror' is a misquote.
- Notes: PRIMARY SOURCE FOUND AND VERIFIED: Hansard, HC Deb 15 July 1858 vol 151 cc1508-40 (api.parliament.uk/historic-hansard/commons/1858/jul/15/first-reading), speaker 'The Chancellor of the Exchequer'; the quote is at col. 1508 verbatim; the sum: 'It cannot, indeed, be computed at much less than 3,000,000 pounds', then a government guarantee proposal. Hansard's Disraeli person page lists Chancellor of the Exchequer 1858-1859. The 15 June 1858 Hansard item is a different exchange (Mangles, 'cesspool', no Stygian). 'Let the Metropolitan Board borrow 3 million' is not what Hansard says; use the guarantee wording. Wikipedia and Guardian are no longer needed for this line, so the Wikipedia-plus-news-feature weakness is resolved.

### 6.4 PASS
- Safe wording: 'About 82 miles of new brick-lined main sewers, fed by over 1,100 miles of street sewers, using 318 million bricks.'
- Notes: London Museum ('1,100 miles of drains... 82 miles of new brick-lined sewers... 318 million bricks'; note 'plans called for'), Thames Water ('about 82 miles of main brick-lined tunnels... over 1,100 miles of street sewers').

### 6.5 PASS
- Safe wording: 'The main intercepting sewers were built between 1859 and 1875; the system was officially opened in 1865.' Optional: Prince of Wales at Crossness, April 1865.
- Notes: London Museum ('officially opened in 1865, but wasn't completed until 1875'), Thames Water (1859 to 1875), Science Museum blog (Prince of Wales entered the new Crossness pumping house in early April 1865). Say 'opened', not 'opened with Crossness' as a defined event.

### 6.6 PASS
- Safe wording: 'The intercepting sewers carried sewage east by gravity, with a minimum fall of 2 feet per mile, about 1 in 2,640.'
- Notes: Bazalgette's 1865 ICE paper (page image checked, p. 20 of the printed paper, PDF p. 23): Middle Level Sewer 'varies from 17 1/2 feet per mile at the upper end, by a gradual reduction, to 2 feet per mile at the lower end', sizes from 4 ft 6 in by 3 ft up to 9 ft 6 in by 12 ft at the outlet; also 'reduced to a minimum uniform fall of 2 feet per mile'. Guardian (inkl) 'minimum fall of two feet per mile'. 2/5280 = 0.0379 percent, 1 in 2,640 (my arithmetic), nearly the same as the modern 42-inch value 0.037 in the Ten States table. NEW STRONG LINE for beat 6: London's own main fell from 17.5 ft/mile (about 0.33 percent, close to a modern 8 to 10 inch main) to 2 ft/mile as it grew bigger, the same size-sets-slope idea in 1865. Gresham slides could not be opened.

### 6.7 FIX
- Safe wording: 'In his 1865 paper to the Institution of Civil Engineers, Bazalgette wrote that the fall had to be economised to save pumping, yet enough speed to prevent deposit had to be kept. He accepted a mean velocity of about one and a half miles an hour, about 2.2 feet per second, in a main sewer running half full.' Cite as Bazalgette 1865, p. 13.
- Notes: OCR was garbled ('1|'), so I checked the page image (Google/Univ. Michigan scan, PDF p. 16, printed p. 13): it reads 'a mean velocity of 1 1/2 mile per hour, in a properly protected main sewer, when running half full, as sufficient, more especially when the contents have previously passed through a pumping station.' The 'economize the fall... save pumping' sentence confirmed. 1.5 mph = 2.2 ft/s exactly. The earlier writers he cites: Phillips 1847 'about 2 1/4 feet per second, or about 1 1/2 mile per hour' (2.25 ft/s, matches claim); Beardmore 150 feet per minute 'or 1 3/4 mph' (2.5 ft/s); Robison gives bottom velocities of 3 inches/s up. So 'around 2.25 ft/s' covers Phillips only. Still one document, but it is the primary source and now image-verified, so not a trust risk. No independent secondary source found stating the 1.5 mph figure. Notable: this closes the loop to the 2 ft/s standard.

### 6.8 FIX
- Safe wording: 'Where gravity was not enough, steam-driven pumping stations lifted the sewage: Western (at Chelsea), Deptford, Abbey Mills and Crossness.' Thames Water says the fall in the Thames was too low to carry the sewage away, so the low-level sewers needed pumping.
- Notes: Thames Water lists Western, Abbey Mills, Deptford, Crossness; London Museum lists Deptford, Crossness, Abbey Mills. Thames Water's Abbey Mills PDF: Bazalgette told the Saturday Journal 'the fall in the River Thames was too low to carry sewage', and the station originally lifted sewage over 13 metres. Lift heights conflict with the paper (36 ft Abbey Mills; 18 ft Deptford per decisions.md), so no height. 'Chelsea' station is the Western pumping station per Thames Water naming; the name 'Chelsea' itself is not on the Thames Water page.

### 6.9 FIX
- Safe wording: 'Bazalgette built broad, egg-shaped brick tunnels instead of the narrow pipes some contemporaries favoured, so the system could cope with growth.' No population numbers.
- Notes: Science Museum blog and Science Museum Group collection page both say this. The numbers conflict: Guardian 3 to 4.5 million design, about 6 million within 30 years; London Museum 5.5 million 'in inner London' at 1891; 1891 census geography differs. Say it without the number.

### 6.10 FIX
- Safe wording: 'Bazalgette's sewers are still in use today.' Crossness is now a museum. Abbey Mills: say the Victorian pumping station is kept on standby and used only in very heavy rain, not 'still active'.
- Notes: Thames Water history page: system 'still supports London's wastewater infrastructure today', 'Abbey Mills is still active, using electric motors', Crossness a museum. But Thames Water's own Abbey Mills PDF says the Victorian station has been on standby since 1997 and is used 'only... when it rains very heavily', and the same PDF says the steam era ran '1868 to the early 1930s' (so not an 1860s engine still running). Second source for 'still in use': WUSF/NPR 2025 ('Still in use today, Bazalgette's sewer system'). Do not use the 'eradicated cholera' line there.

### 6.11 FIX
- Safe wording: Miasma: 'Many Victorian doctors blamed cholera on bad air, called miasma.' Snow: 'John Snow published his water theory of cholera in 1849; in 1854 he persuaded local authorities in Soho to remove the Broad Street pump handle.' Faraday: 'In July 1855 Michael Faraday wrote to The Times that he had dropped pieces of white card into the Thames from a steamboat and they vanished from sight before sinking an inch.' Do not claim the handle removal ended the outbreak, and say 'white card', not 'paper'.
- Notes: UPGRADED OFF WIKIPEDIA. Snow: London Museum ('Snow published his theory in 1849, but he was mostly ignored'; 'They thought disease spread by inhaling dirty air, known as miasma'; 31 Aug 1854 Soho outbreak; 'Snow convinced the local authorities to remove the pump handle') and Science History Institute ('the accepted theory among both doctors and laypeople was that cholera was spread through miasmas'; 1849 first published; parish government removed the handle, returned after the epidemic ended). Neither says the removal ended it. Faraday: primary letter, 'Faraday to the Editor of the Times, 7 July 1855', Epsilon (Cambridge) edition: 'I tore up some white cards... before they had sunk an inch below the surface they were indistinguishable'; steamboat between London and Hungerford Bridges; called the river 'a real sewer'. Date is the letter date, 7 July 1855 (printed in The Times a day or two later). A second independent Faraday source (Cholera and the Thames site, ncse reprint) was not opened by me, so rely on the primary letter. Disraeli resolved in 6.3.

### 7.1 PASS
- Safe wording: Unchanged.
- Notes: NBS BMS126 ('interpose between the sewer and the interior of the building a water seal that will prevent sewer air'), ASHI ('Traps use a water seal to stop the flow of sewer gas'), ICC all opened.

### 7.2 PASS
- Safe wording: 'Under the International Plumbing Code the trap seal must be at least 2 inches and at most 4 inches deep.'
- Notes: ICC verbatim ('at least 2 inches (5 cm) and not more than 4 inches (10 cm)'); NBS BMS126 'normally from 2 to 4 inches in depth'.

### 7.3 PASS
- Safe wording: Unchanged.
- Notes: ASHI verbatim on negative pressure siphoning and positive pressure pushing gas past the seal; NBS BMS126 defines self-siphonage.

### 7.4 CUT
- Safe wording: Drop.
- Notes: ICC article verbatim (24 in vertical, 30 in horizontal) but no second source: Illinois plumbing code 890.410 uses a 24 in developed length and 30 in for something else, JLC covers trap-arm length. Codes differ and the figure adds little. Single source plus code variance.
