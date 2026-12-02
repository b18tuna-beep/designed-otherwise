# gps-clocks research decisions (2026-12-02, dossier mode, no fact check yet)

- **Twist wording.** "Built wrong on purpose" is kept as the hook but the dossier recommends "set to tick slow on purpose": the offset is a frequency setting applied before launch, not a defect in the clock (1.3, 1.4).
- **10 km vs 11 km.** Sources split; claims.json states "more than 10 km" and keeps both numbers in the note.
- **Eccentricity size.** Three sources give 23, 28 and 45.8 ns; the dossier says "tens of nanoseconds / several metres" without a number.
- **Fractional offset digits.** Four sources differ in the last digits; use "about 4.46 parts in ten billion" and 10.22999999543 MHz.
- **Derived numbers kept as 'derived', not facts:** 13 cm per second, 8 m per minute, 0.07 s overhead travel, 3,170 km cancellation altitude. The fact check must recompute.
- **Kaiser / AIP counted as one source family.** Cocke, Allan, Easton and Parkinson therefore have only one family; marked needs_check.
- **Dropped:** NASA Space Math "extra distance 0.17 m" (its own arithmetic gives 1.3 cm); the Pogge-site claim on 12 visible satellites; banking/cell-network timing (no source).
- **Not researched:** controller-side corrections and clock steering, Sagnac beyond a mention, quartz receiver oscillators, why the original designers chose 10.23 MHz.
- **Sources that failed to open:** Britannica (Einstein), springer.com main URL (the `%2F` variant worked but truncated at 100k characters).
