# gps-clocks (candidate episode; number and slot set by Michael)

Working title: "GPS Clocks Are Set Wrong On Purpose" (alt: "Your Phone Checks Einstein Every Second"). Research: `research/dossier.md`, `research/claims.json` (39 claims, not yet fact-checked), `research/assets.md`, `research/decisions.md`. Run-time target 8 to 10 minutes.

## Verdict on the catalogue twist
Holds. The satellite clocks are set before launch to 10.22999999543 MHz (nominal 10.23 MHz), a fractional offset of about -4.46e-10, because in orbit gravity speeds them up by about 45 us/day and orbital speed slows them by about 7 us/day, net about +38 us/day. Wording fix: set slow on purpose, not "built wrong".

## Angle
The famous half (clocks tick differently up there) is everywhere (MinutePhysics, Britannica and others turn up; competition not watched). The gap we fill: the **engineering**: (1) a number in a synthesizer set on the ground; (2) the **switch** on the first satellite because engineers doubted it (NTS-2, 1977; 20 days uncorrected, 442.5 vs about 445 parts per trillion, then switched on); (3) the **second correction your receiver does itself**, for the slightly elliptical orbit; (4) why timing becomes position (light travel time, four unknowns).

## Beats (draft)
1. Hook (0:45): the numbers. 38 us a day; ruler at 30 cm per nanosecond; more than 10 km after a day, about 8 m after a minute (derived).
2. The set-slow decision (1:30): 10.23 MHz to 10.22999999543 MHz, done before launch.
3. Why fast: speed vs gravity, 7 vs 45 (1:30); orbit-height slider, cancellation at about 9,545 km (needs second source).
4. The switch on NTS-2 (2:30): Cocke, Alley, doubting engineers, 20 days, result.
5. From timing to position (2:00): travel time, four unknowns, receiver clock to 3 ns.
6. The leftover: eccentricity (1:30), receiver does delta t_r = F e sqrt(A) sin E.
7. Close (0:30): "longest-running test of Einstein's theories" (NIST).

## Three most surprising true facts
1. The clocks are set slow before launch. 2. The fix matters within a minute (about 8 m, the size of GPS.gov's whole error budget). 3. The first satellite had an on/off switch because engineers doubted relativity.

## Shorts candidates
Set slow on purpose; 1 ns = 30 cm; the switch; four satellites for three coordinates; the receiver fixes the orbit-shape error itself.

## Visuals
Mostly our own drawings; GPS.gov image library (stated public domain), NASA and USSF photos (verify). Details in `research/assets.md`.

## Weak spots for the fact check
(a) 3.6, that production satellites launched pre-set; (b) 4.4, the 9,545 km cancellation radius (single source); (c) person lines for Allan, Easton, Parkinson, Einstein (single source family); (d) 10 vs 11 km, eccentricity ns figures, offset digits (conflicts, wording given); (e) derived arithmetic 2.3, 2.4, 5.4; (f) competition not watched.
