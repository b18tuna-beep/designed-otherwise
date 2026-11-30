# P6 fact check (2026-11-30, research commit 7406c40)

Checked cold: every source opened except where noted (FRA 1975 contact-stress review: fetch refused; Wikipedia not used). Verdict key: PASS keep as written, FIX use the safe wording, CUT drop.

Counts: PASS 16, FIX 12, CUT 1 (total 29).

## Cross-cutting findings
- Klingel: 1883. Scheffel's body text says 1887 but his own reference list says 1883 (Organ Fortschr. Eisenbahnwesens 38, 1883).
- Carter: 1916 (creep proportionality assumed), 1926 (driving wheel), 1928 (stability of running). Not a conflict; say 'the 1920s'.
- Heumann 1937: confirmed in Wickens. AAR-2A: adopted as the primary North American freight standard January 2020; 40 percent is tread wear vs AAR-1B in service tests (TTCI 39 percent, Trains.com 40 percent), not 'overall wear'.
- Square-root critical-speed law: cut. Scheffel states it only for fixed elastic constraint; Moody says the simple critical-speed estimate is independent of taper.
- Shinkansen 1/40: one study (Tanifuji and Sakuyama, 1987/1988). Moody separately says some high-speed routes use 1/40.
- Stephenson 1821 confirmed in Wickens; the book title in the claim could not be verified, dropped.
- Worked numbers: arithmetic correct; r = 0.46 m and l = 0.75 m are assumptions (r from a 36 in wheel, l from about 1.5 m contact spacing); flangeway clearance unsourced, so the 500 m and 300 m shifts probably exceed clearance and need flange contact.
- Patent 4,230,043 was filed 1978, granted 1980.

## Per claim
### 1.1 PASS
- Safe wording: Unchanged.
- Notes: Opened PE ('The wheels are actually conical'), SA/Science Buddies, patent 4,230,043, Moody. Four sources, independent.

### 1.2 PASS
- Safe wording: Unchanged.
- Notes: Moody, SA, patent all say it.

### 1.3 FIX
- Safe wording: The patch where a wheel meets the rail is small, about the size of a coin. A loaded North American freight wheel carries about 36,000 pounds.
- Notes: Fry (Railway Age, 'roughly the size of a U.S. dime - 0.4 square inches'; 36,000 lb) and Knothe/Stichel abstract (1.5 cm2) opened and confirmed. FRA 1975 (a/b semi-axes, 0.17 in2) NOT opened: fetch was refused. Dime is about 0.39 in2 = 2.5 cm2, so Knothe's 1.5 cm2 is smaller than a dime: say 'coin', not 'dime'. Do not use 0.17 in2 or any area number.

### 2.1 PASS
- Safe wording: Unchanged.
- Notes: PE, SA, Gizmodo, Moody opened; SA says 'both turning at the same speed'.

### 2.2 PASS
- Safe wording: Unchanged. 'No sensor, motor or moving part' is editorial, true of the geometry.
- Notes: PE, Wickens (Redtenbacher: wheelset moves outwards to achieve pure rolling), patent ('cone whose apex is at the center of the track curvature'), Moody.

### 2.3 FIX
- Safe wording: Formula PASS: y = r*l/(R*alpha), Redtenbacher 1855 (Wickens 'first theoretical analysis in 1855'; Moody Eq 1.1; Wickens gives the same geometric relation). Worked example only, with stated assumptions: wheel running radius r = 0.46 m (about a 36 in / 0.92 m wheel; Moody ch.4 uses 36 in wheels), l = 0.75 m (half the distance between contact points, i.e. 2l = 1.5 m; standard gauge is 56.5 in = 1.435 m between rail faces, so contact points sit a bit wider; using 0.718 m lowers every number about 4%), conicity 0.05 (1 in 20). Results: shift about 3.5 mm at R=2000 m, 6.9 mm at 1000 m, 13.8 mm at 500 m, 23 mm at 300 m. Rolling-radius difference at 1000 m about 0.7 mm (2*alpha*y = 0.69 mm). Say 'about'.
- Notes: Moody defines r = normal running radius with wheelset centred and 2l = distance between contact points (not 'average rolling radius'; reword). Arithmetic re-done: y = 0.46*0.75/(0.05*R) = 6.9/R m: 3.45, 6.9, 13.8, 23.0 mm all correct; delta-r = 0.69 mm correct. Assumed r and l are NOT sourced to a document (only Moody's 36 in wheel and 56.5 in gauge). Flangeway clearance is not sourced either: if it is a few millimetres, wheelsets follow only curves of roughly 1000 m and wider on cone alone and flanges engage on the 500 m and 300 m cases. So do not imply a wheelset steers a 300 m curve on the cone alone; claim 2.4 covers that.

### 2.4 PASS
- Safe wording: Unchanged. Keep 'Brunel, 1838' attributed to Wickens.
- Notes: Wickens quote confirmed ('for small displacements ... primary mode of guidance is conicity'), Scheffel p.498 (flange contact unavoidable in very tight curves/turnouts), PE (flanges keep a train on if a wheel lifts).

### 2.5 PASS
- Safe wording: Unchanged.
- Notes: Moody quote confirmed ('dissipates large amounts of energy', heat and noise part sits in the intro, partial fetch); PE confirms squeal from flanges rubbing.

### 2.6 PASS
- Safe wording: Unchanged.
- Notes: Moody ('un-coned wheel would provide no steering'), PE ('conical wheels want to stay on the tracks'), Lesics (self-centering force).

### 3.1 PASS
- Safe wording: Unchanged.
- Notes: Antali (kinematic oscillation; with creep called hunting), Wickens, PE, patent ('wobble or hunting fashion').

### 3.2 FIX
- Safe wording: George Stephenson described the effect in 1821: edge-railway wheels are conical, and the wheels alternately gain and lose ground on each other, giving an 'oscillatory but easy motion'. (Source: Wickens quoting Stephenson, 1821.)
- Notes: Opened Wickens p.6: 'the form of edge railway wheels are conical'; 'right wheel will expose a larger and the left one a smaller diameter'; 'alternately gaining and losing ground of each other which will cause the wheels to proceed in an oscillatory but easy motion on the rails'. Antali independently says it was observed by Stephenson (no year). The book title 'Observations on Edge and Tram Railways' is NOT in Wickens' reference list and I could not confirm it: drop it. Stephenson's own 'easy motion' is mild; he did not describe hunting.

### 3.3 PASS
- Safe wording: Klingel 1883, wavelength lambda = 2*pi*sqrt(r*l/alpha). Worked example with the same r and l: about 16.5 m at conicity 0.05 and about 23 m at 0.025. Speed 100 km/h gives about 1.7 Hz. Say 'about'; Klingel's model is the simple geometric one.
- Notes: Arithmetic checked: 2*pi*sqrt(6.9) = 16.5 m; sqrt(13.8)*2*pi = 23.3 m; 27.8 m/s / 16.5 m = 1.68 Hz. Klingel date: 1883 in Moody, Antali (text and reference), Wickens (text and reference list: Organ Fortschr. Eisenbahnwesens 38, 113-123, 1883) and even Scheffel's own reference list. Scheffel's body text 'In 1887' is a typo; use 1883. Antali's remark that the formula underestimates the accurate natural frequency was not re-opened by me; omit it.

### 3.4 PASS
- Safe wording: Unchanged. Use 'early short-wheelbase coaches were reputed to hunt violently at any speed' as Wickens' wording.
- Notes: Moody, Antali, Wickens (p.9 exact quote), PE all confirmed.

### 3.5 FIX
- Safe wording: More taper makes hunting worse: higher conicity raises the creep forces that cause hunting and lowers the speed at which it starts. Do not state the square-root law.
- Notes: Direction: patent 4,294,482 ('Increasing the conicity ... increases the creep forces causing hunting'; lowers critical speed) plus Moody ch.4 (worn high-conicity wheels: hunting speed 'drastically reduced', conicity 0.35 vs 0.05). Two families, PASS. Square-root law: Scheffel 1995 p.503 says it only 'for a constant elastic constraint and a given wheelset mass'; patent is same author; and Moody ch.3 says the basic critical-speed estimate 'is independent of the wheel taper'. So the law is conditional and single-family: CUT the number.

### 4.1 PASS
- Safe wording: Unchanged. Attribute 'fundamental conflict between stability and curving' to Wickens.
- Notes: Wickens p.12 quote confirmed; Scheffel p.498/503 and patent ('1 in 20 as a compromise') give the two sides. Wickens + Scheffel family = two independent.

### 4.2 PASS
- Safe wording: The usual taper is about 1 in 20 (conicity 0.05); some commuter-rail profile designs also come in a 1 in 40 variant.
- Notes: Patent ('of the order of 1 in 20'), Scheffel (0.05), Wickens ('usually to an angle of 1:20'), FRA RR08-20 (1:40 and 1:20 variants). FRA gives no nominal 1:20 figure for standard wheels; it does not claim 1:20 is standard.

### 4.3 FIX
- Safe wording: Some high-speed lines use a taper of 1 in 40 instead of 1 in 20. Japan's long endurance test of Shinkansen cars at 240 km/h used wheels with a 1/40 cone, half the usual taper.
- Notes: Tanifuji and Sakuyama: JSME Int J Ser.3 31(2) 1988 (English title and abstract opened on J-STAGE: 'In Case of Conical-Shaped Wheels with a Conicity of 1/40', 240 km/h) and the Japanese Trans JSME C 53(492) 1987 record (design value 1/40) are the same study, one source family. Second independent source for the general idea: Moody ch.4.2 ('Some high-speed routes use 1/40 instead of 1/20', with a warning about track resonance). Wickens does not give any Shinkansen conicity (p.16 only says first purpose-built high-speed railway). So: say 'tested with'/'some high-speed lines', not 'the Shinkansen uses 1/40'. 'Half the usual taper' is arithmetic on 1/20.

### 4.4 PASS
- Safe wording: Unchanged.
- Notes: PE ('wheel profiles and truck designs that raise the hunting onset speed'), Wickens Rocard quote confirmed (massless bogie, lateral spring, 'system could be stabilised').

### 5.1 PASS
- Safe wording: Unchanged.
- Notes: Wickens p.15 quote, FRA ('reducing wheel hollowing'), patent (worn arc radius raises effective conicity, lowers hunting stability), Moody ch.4.

### 5.2 FIX
- Safe wording: In 1937 Heumann suggested for the first time that profiles approximating the fully worn shape should be used rather than the purely coned treads then standard. Modern profiles still start from worn shapes: the AAR-2A freight wheel profile, the primary North American standard since January 2020, was designed from measured service-worn wheel and rail profiles.
- Notes: Heumann passage confirmed in Wickens ('suggested for the first time that profiles approximating to the fully worn should be used rather than the purely coned treads then standard'; ref: Organ Fortschr. Eisenb. 92, 1937). Railway Age/TTCI June 2020 confirmed: 'became the primary standard profile in North American freight operations in January 2020' (implementation began 2016); 'started with the collection of measured service-worn wheel and rail profiles'; 'Curves were fit to match the most commonly worn shapes'. '2020' is the adoption date, not a design date.

### 5.3 FIX
- Safe wording: The AAR-2A freight wheel profile wore its tread about 40 percent less than the AAR-1B profile in service tests, and it spreads wear more evenly across flange and tread.
- Notes: The 40 percent is not Practical Engineering's 'tiny change ... 40% less wear than the previous spec' (loose). Primary: TTCI TD17-012, eastern service test, about 140,000 miles: 'tread wear rate of the AAR-2A wheels is 39 percent less than the AAR-1B'. Trains.com (2019): 40% less tread wear after 115,000 miles vs AAR-1B. So tread wear, vs AAR-1B, 39 to 40 percent. Railway Age 2020: 'reduced overall wear in every case', more even wear distribution. Use 'about 40 percent less tread wear'. Do not say 'overall wear'. TTCI TD20-020 (locomotives, simulation) gives different numbers; do not mix.

### 5.4 CUT
- Safe wording: Cut.
- Notes: Single study (Tanifuji and Sakuyama, two language versions). Abstract says tread wear 'did not dominantly affect' vibration, the claim says 'did not significantly change': stronger than the source. Optional beat; drop.

### 5.5 PASS
- Safe wording: Worn wheel shapes are often similar but do not converge on a single shape across fleets.
- Notes: FRA: 'the final worn wheel profile for these systems does not converge on a single shape'; Railway Age: 'generally wear to similar shapes' in flange root and high-rail gage corner. Different scopes (transit fleets vs freight), so keep 'often similar, not identical'.

### 6.1 FIX
- Safe wording: By 1821 the cone was already well established on edge railways. Do not credit anyone as its inventor.
- Notes: 'It is not known when coning of the wheel tread was first introduced' and 'well-established by 1821' are in Wickens only. Antali only says Stephenson observed the oscillation. Do not say 'nobody knows' in the voice of the video; attribute, or say 'by 1821 the cone was already standard'.

### 6.2 FIX
- Safe wording: Redtenbacher gave the first theoretical analysis of curving in 1855, and Klingel the first mathematical analysis of the straight-track weave in 1883. (Cut the Mackenzie and centrifugal-force lines.)
- Notes: Redtenbacher 1855: Wickens + Moody. Klingel 1883: Wickens, Moody, Antali, Scheffel's reference list. Mackenzie 1883 'first essentially correct description of curving' and 'Previously, centrifugal forces were regarded as the cause of many derailments' are Wickens only: CUT or attribute to Wickens.

### 6.3 FIX
- Safe wording: In the 1920s F. W. Carter brought creep forces into the analysis of locomotive hunting.
- Notes: Carter 1916 vs 1928 is not a conflict of one fact: Wickens says Carter assumed forces proportional to creepage in a 1916 paper without derivation, analysed a locomotive driving wheel in 1926 and published 'On the stability of running of locomotives' in 1928 (Proc R Soc A121). Antali cites Carter 1926; Scheffel says 1928. Use '1920s' (Wickens refs + Antali + Scheffel, independent). Matsudaira (self-excited vibration, 1960 per Wickens) is Wickens-only: CUT.

### 6.4 PASS
- Safe wording: Richard Feynman explained how a train stays on the track in the BBC series Fun to Imagine (1983). Mention only; no quote, no claim about the clip's popularity.
- Notes: Series, year and subject confirmed by CosmoLearning ('Fun to Imagine, BBC 1983, part 7') and Big Think (Lesson 6, train puzzle; cones, inner wheel on narrower part, outer on wider). Flixxy not re-opened. These are aggregators and a summary, not the BBC; 'widely shared' is unsupported, drop it. Clip not licensed.

### 6.5 FIX
- Safe wording: Competition: Tadashi Tokieda's Numberphile video (cups taped together), Practical Engineering 2023, Lesics 2022, the Feynman clip.
- Notes: Gizmodo (13 Mar 2017, by A. Liszewski) says plastic cups taped at the tops, not paper cups rim to rim. Kottke 4 Oct 2021, Lesics 12 Aug 2022, PE 3 Oct 2023 dates confirmed. Lesics 'no hunting' not verified by me.

### 7.1 FIX
- Safe wording: A US patent filed in 1978 (granted 1980, inventor Thomas Aldington, US 4,230,043) says the flanges can be omitted without departing from the concept and that a rigid-axle coned wheelset rolls as a cone whose apex is at the centre of the curve.
- Notes: Google Patents page: filed 24 Mar 1978, granted 28 Oct 1980. 'A 1978 US patent' was wrong. Quotes confirmed. Moody supports only the shifting-wheelset geometry. The flangeless point is the patentee's claim, not evidence flangeless rail works; optional.


## Script v1 check (2026-11-30)

Scope: every [role?] line (6) plus a re-check of every other source note against the verdicts above. Counts: role lines PASS 3, FIX 3; other lines clean except 4 wording fixes. No CUT claim used (3.5 square-root law, 5.4, 7.1, 6.4 Feynman all absent). FIX wording respected for 1.3 (coin, no area), 3.2, 4.3, 5.2, 5.3, 6.1, 6.2, 6.3.

### Role lines
- Stephenson (S5, "English railway engineer"): PASS. Britannica: 'English engineer ... principal inventor of the railroad locomotive'; Science Museum Group: 'English colliery and railway engineer'. The 1821 quote itself stays per 3.2.
- Redtenbacher (S5, "a German engineering professor"): FIX. KIT (mach.kit.edu) and Deutsche Biographie both confirm professor of mechanical engineering at the Karlsruhe Polytechnic from 1841 (director 1857), and his 1855 book Die Gesetze des Locomotivbaues. Both give birth in Steyr, Upper Austria, so 'German' is shaky. New wording: "Ferdinand Redtenbacher, an engineering professor at Karlsruhe, gave the first theoretical analysis of how a wheelset curves."
- Klingel (S5, "a German railway engineer called Klingel"): FIX (soften). Only one source: his own 1883 paper in Organ fuer die Fortschritte des Eisenbahnwesens, byline 'Mitgetheilt vom Oberbaurath Klingel in Karlsruhe' (ekeving.se 1883 index). No second source gives his role, first name or employer (Wickens, Moody, Antali give the name only). New wording: "Then, in eighteen eighty-three, an engineer called Klingel, writing in Karlsruhe, gave the first mathematical analysis of the weave on straight track." Do not say 'railway engineer' or 'German' as a fact; if a second source is wanted, Michael decision: drop the descriptor to just 'a German engineer'.
- Carter (S5, "F. W. Carter, a British engineer"): PASS. Grace's Guide: Frederick William Carter (1870-1952), consulting engineer, British Thomson-Houston Co., Rugby. Royal Society (Making Science): Fellow elected 1932, papers on locomotive driving wheels and 'stability of running of locomotives' (Proc R Soc 1928). Neither states nationality outright; 'British engineer' is a safe reading of Rugby plus Royal Society. Alternative that needs no inference: "F. W. Carter, an engineer".
- Heumann (S7, "a German engineer named Heumann"): FIX. Organ 1937 byline: 'Prof. Dr.-Ing. Heumann, Aachen' (article on wheelsets running on straight track, 1 May 1937); TRID/Railway Gazette 1965 ('Prof. Heumann'; Heumann-Lotter tyre profile adopted by the German Federal Railway). New wording: "So in nineteen thirty-seven, a German engineering professor named Heumann suggested something strange."
- Wickens (S6, "who wrote a history of railway vehicle dynamics"): PASS. The history is his chapter in the Iwnicki Handbook (already confirmed in 6.2/4.1); Science Museum Group oral history: 'former Director of Research at British Railways'; Routledge/CRC lists him as author of Fundamentals of Rail Vehicle Dynamics (Loughborough University affiliation in retailer listings only). Optional richer line: "A. H. Wickens, a former research director at British Railways, who wrote a history of railway vehicle dynamics".

### Other line fixes
1. S1 "That slope is what steers the train round the bend": overclaims against 2.4 (flange is essential on sharp curves). Use: "That slope does the steering on most bends, with no sensor and no motor."
2. S4 "Under one millimeter. That's what steers a train around a curve a kilometer wide.": 'a kilometer wide' reads as diameter; example radius is 1 km, and flangeway clearance is unsourced (2.3 note). Use: "Under one millimeter. In this example, that's all it takes to steer around a curve with a one-kilometer radius."
3. S8 "the best wheel isn't the sharp new cone": 'best' is unsupported and clashes with 5.5 (no single worn shape). Use: "a better wheel isn't the sharp new cone. It's one designed to look worn."
4. S4 "Engineers were describing it that way in the eighteen thirties": attribute per 2.4: "Brunel was describing it that way in 1838" (Wickens), and keep 'small movements' (Wickens says small displacements; 'gently curved' is an extension, drop it).
Notes, no change needed: S5 "had already described it" for Stephenson is acceptable because the quote follows, but 'noticed' is more exact (3.2: he did not describe hunting). S3 "barely touches the rail" matches 1.2 'little contact'. Car differential line is covered by Moody 1.1. Worked example is framed as an example with assumptions stated aloud (36 in, 1.5 m, 1 in 20); all numbers re-derived and match 2.3/3.3.
