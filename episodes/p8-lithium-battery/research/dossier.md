# Research dossier: the lithium-ion battery (Designed Otherwise P8; working title "The Separator That Forces Electrons Through Your Phone")

Researched 2026-12-02 (research mode; not fact-checked here). 33 claim entries in `claims.json`, grouped by beat. Every URL was opened with WebFetch, which returns short extracted fragments, so quotes are `webfetch_fragment` and were not machine-checked against raw text. Page locators are approximate. The fact checker must re-open every URL. No hazardous how-to is included or needed; safety content is limited to what the separator does and published shipping rules.

## Read this first

1. **Does the twist hold? Yes, with one refinement.** Inside the cell only lithium ions travel between the electrodes; electrons take the external circuit (1.1, 1.2). The refinement: the separator is not a sieve that is too fine for electrons. Its pores are far larger than an ion (30 to 200 nm). It works because it is a non-conducting plastic film that keeps the electrodes from touching, and ions move only once the pores are filled with liquid electrolyte (1.4). Say "the cell is built so the only road inside is for ions", not "the pores are too small for electrons". "Forces the electrons through your phone" is fair as a framing of the same fact (1.3, inference).
2. **The ions do not power anything; the electrons do.** The ions are the shuttle that keeps each electrode electrically balanced while electrons do work outside. (This is the explanation of 1.1, not a separately sourced claim; the fact check should confirm wording.)
3. **Intercalation: the cell does not "react"; it stores.** Ions slot between graphite layers (LiC6, 372 mAh/g) and go back out on the next cycle. Two Nobel pages say this; independent support is Kinoshita (LBNL) and Kim et al. (5.1 to 5.3).
4. **Not found / thin:** a clean ~10 percent graphite swelling number (the Kinoshita text gives a volume contraction when going from Li + 6C to LiC6, which is a different quantity; dropped); a second source for "Asahi Kasei first showed the PE fuse separator" (3.5); a source on Armand's biography (5.4); a second independent source for whiskers/dendrites (5.5); a definition of SEI (6.4); the 2026 IATA scope change (7.3).
5. **Conflicts:** Goodenough cathode date 1979 (Britannica) vs 1980 (Nobel); PP melting 160 (Lingappan) vs about 165 commonly quoted (not opened); separator collapse ranges differ by type (Zhou vs FAA): say without numbers (4.4); Whittingham's cell is the "first lithium-ion battery" (Britannica) vs "first functional lithium battery" (Nobel). Use the Nobel wording.

## The 3 most surprising true facts (for hook and title)

1. **Your battery's most important safety part is a 25-micrometre plastic film with a built-in fuse.** At about 130 C its polyethylene melts, the pores close and the ions stop (4.1, 4.2). It is the part that keeps the electrodes apart in the first place (1.2).
2. **Nothing is "used up" when the battery works; ions are parked between layers of graphite, the stuff in pencils, and rocked back and forth** (5.1 to 5.4). Fast charging is the ions arriving faster than the graphite can park them, so some pile up as metal on the surface and are lost (6.1, 6.2).
3. **The cell is shipped around 30 percent charged because a full one is more dangerous in a fire, and for the same reason it ages less sitting half full** (7.1, 7.2, 7.4). Careful: the 30 percent rule is for cells and batteries shipped on their own by air (7.3).

## Run-time map (8 to 10 min)

| Beat | Topic | Claims | About |
|---|---|---|---|
| 1 | Cold open: the road inside the cell is for ions only; electrons must go round | 1.1 to 1.3 | 1:15 |
| 2 | Cell anatomy: graphite, a lithium-storing cathode, liquid electrolyte, the separator in the middle | 1.4, 2.1 | 1:15 |
| 3 | The separator up close: plastic film, 25 micrometres, 40 percent holes, soaked in electrolyte | 3.1 to 3.5 | 1:30 |
| 4 | The fuse, and its limit | 4.1 to 4.5 | 1:30 |
| 5 | Intercalation and how it was found: whiskers, graphite, rocking chair, the three laureates | 5.1 to 5.8 | 2:00 |
| 6 | Why fast charge and heat shorten life | 6.1 to 6.6 | 1:30 |
| 7 | Why it ships partly charged (and why half-full is happier) | 7.1 to 7.4 | 1:00 |
| 8 | Close: electrons do the work, ions keep the books | none | 0:30 |

## Beat 1. Ions inside, electrons outside

- **1.1** UL (research institutes), Argonne, and the Nobel committee's background: ions through the electrolyte, electrons through the circuit. Three independent sources.
- **1.2** Separator purpose: two reviews (Lingappan; Lee and Zhang), a Celgard patent and Argonne all describe preventing physical (and electrical) contact. 
- **1.3** Shorts: FAA report ("Electrical shorts allow a huge current flow between electrodes that produces heat"), Lee review. Our inference: if electrons could cross inside, that same current would be wasted as heat. Present as explanation.
- Everyday check for the viewer (not a claim): phone dies when you stop the electron road, i.e. disconnect the circuit. Skip unless sourced.

## Beat 2. Cell anatomy and the refinement

- **1.4** (partial) The separator holds electrolyte; Lee: "ion transport occurs only after they are filled with liquid electrolyte". Pores are submicron (3.4).
- **2.1** Graphite anode "the same material found in many pencils" (Argonne). Both electrodes store lithium (Argonne).

## Beat 3. The separator

- Material PE or PP (3.1), about 25 micrometres (3.2), about 40 percent porosity (3.3), 30 to 200 nm pores (3.4).
- The safety angle (3.5): the Polymer Journal history credits Asahi Kasei with the fuse separator. Thin; get a second source or soften.

## Beat 4. The fuse

- Shutdown closes pores at a set temperature (4.1) around 130 C for PE (4.2); trilayer designs (4.3). Limit: past shutdown the film can collapse and electrodes touch (4.4). Keep non-alarmist: this is why separators are engineered in layers and coated, and why battery management systems stop charging early. (The BMS statement is in the FAA report intro as "prompting the battery management system to stop the cell"; add as its own claim if used.)

## Beat 5. Intercalation and history

- 5.1 to 5.3 mechanism; 5.4 rocking chair; 5.5 why not lithium metal (whiskers); 5.6 the steel weight test (historical anecdote, no how-to); 5.7 timeline; 5.8 who the three laureates were, one line each.
- Two things the Nobel committee says that make a good turn: the first working cell used lithium metal and it could short; the fix was to stop using lithium as a metal at all.

## Beat 6. Fast charge and heat

- Plating (6.1, 6.2), heat (6.3, 6.4), time at 100 percent (6.5, 6.6). The link to beat 5: intercalation has a speed limit; past it, metal.
- Do not give a "how to charge" recipe beyond sourced generalities (Michigan's tips).

## Beat 7. Shipped partly charged

- 30 percent for UN3480 on their own by air (7.1), why (7.2), history and scope (7.3), storage echo (7.4).
- Careful to separate "regulation" from "what is in your phone box". The sources do not say phones ship at 30 percent.

## Competition and gap (not fact-checked; from general knowledge, verify before the README claims anything)

Existing explainers cover "ions go from anode to cathode" and the 2019 Nobel. The gap: the separator as an engineered object (fuse, pores, thickness), intercalation as a speed limit (plating), and the shipping rule. No competitor audit was run in this pass; the showrunner may want one.
