# Train Wheels Are Cones. That's Also the Problem. (working title)

P6 · Designed Otherwise · Script v1 (for checkpoint 2)

Every line ends with the claim ids it relies on (`research/claims.json`, wording per `research/fact-check.md` PASS or FIX safe wording; no CUT claim used). `[none]` = no factual claim. `[ws]` = worked-example line, derived from sourced formulas with the stated assumptions (see decisions.md). `[role?]` = one-line "who they were" descriptor not yet covered by the fact check; the fact-check pass must confirm it.
Format (inauthentic-content rule): P1 paradox, P2 detective, P3 engineering challenge, P4 heist, P5 one cycle in slow motion. P6 is patch notes: the wheel as software with a version history, v0 to v5, each fix the next version's bug. Each chapter opens on a changelog card (version, year, fixed, known issues).
Michael's decisions (2026-11-30): patch notes; main angle "the cone is also the problem". No Feynman mention (showrunner decision).
Michael's standing notes applied: hook first, on the viewer, no photo opening; 1 s beat after the first line; intro sting after the cold open; every named person gets a line on who they were.
Worked example assumptions (stated aloud in v2): wheel about 36 inches across (running radius 0.46 m), contact points about 1.5 m apart (l = 0.75 m), taper 1 in 20 (conicity 0.05). Results are "about" numbers: shift 3.5 mm at 2000 m, 6.9 mm at 1000 m; radius difference at 1000 m 0.69 mm; weave wavelength 16.5 m at 1 in 20 and 23 m at 1 in 40; 100 km/h gives 1.7 per second.

## 1. Cold open (0:00 to ~0:40)

Next time you're on a train, or waiting at a crossing while one goes by, look at the wheels. [none]
(1 s beat)
They look like flat rollers. They aren't. [1.1]
Each one is a cone, sloping about one part in twenty. [1.1, 4.2]
That slope is what steers the train round the bend, with no sensor and no motor. [2.2]
But the same slope makes every wheelset weave from side to side, and it's one reason a train can't just go as fast as it likes. [3.1, 3.4]
So today we're reading the wheel's patch notes. Six versions. And every fix is the next version's bug. [none]

(soft landing: music eases out, intro sting)

## 2. Version zero: the cylinder (~0:40 to ~1:30)

[Card: v0 Cylinder. Fixed: nothing. Known issues: no steering, slips in curves.]
Version zero is the wheel you'd design first. A plain cylinder. Flat tread, no lip. [none]
Both wheels are fixed to one axle, so they always turn at the same rate. [2.1]
On a straight line, that's fine. [none]
But on a curve, the outer rail is longer than the inner one. [2.1]
Same turn rate, different distances. With equal-size wheels, one of them has to slip. [2.1]
And a plain cylinder gives no steering at all. If it drifts to one side, nothing pulls it back. [2.6]
Known issues: it slips, and it can't steer. [2.1, 2.6]

## 3. Version one: the flange (~1:30 to ~2:30)

[Card: v1 Flange. Fixed: stays on the rail. Known issues: works by touching.]
Version one adds a lip on the inner edge of each wheel. The flange. [1.2]
It's there to keep the train on the track. [1.2]
On straight track, running well, it barely touches the rail. [1.2]
But on a tight curve, the flange has to take the load. [2.4]
And a flange rubbing on a rail dissipates a lot of energy, mostly as heat and noise. [2.5]
That's the squeal you hear when a train goes round a sharp bend. [2.5]
So version one works, but only by touching. Known issues: heat, noise, wasted energy. [2.5]

## 4. Version two: the cone (~2:30 to ~5:00)

[Card: v2 Cone. Year: by 1821. Fixed: self-centring, steering. Known issues: weaves.]
Version two changes the shape of the tread. [1.1]
It's no longer flat. It's wider on the inside, next to the flange, and it tapers toward the outside. A cone. [1.1]
The usual slope is about one in twenty. [4.2]
By eighteen twenty-one, this cone was already well established on the early railways. One standard history of the subject says nobody knows when it was first introduced. [6.1]
Now watch what it does in a curve. [none]
The train swings toward the outside of the bend, and the whole wheelset drifts that way with it. [2.2]
That puts the outer wheel on a wider part of its cone, and the inner wheel on a narrower part. [2.2]
So the outer wheel covers more ground with every turn, the inner wheel covers less, and both still turn at the same rate. [2.1, 2.2]
Nothing slips. [2.2]
A car needs a differential gear to do that. A train gets it from a shape. [1.1, 2.1]
No sensor. No motor. No moving part. [2.2]
Let's put numbers on it. These are a worked example, with assumed figures, not any particular train. [ws]
A wheel about thirty-six inches across. Contact points about one and a half meters apart. A slope of one in twenty. [ws, 2.3]
On a curve with a radius of one kilometer, the wheelset only has to shift sideways by about seven millimeters. [ws, 2.3]
And the difference in radius between the two wheels, the part that does the steering, is about seven tenths of a millimeter. [ws, 2.3]
Under one millimeter. That's what steers a train around a curve a kilometer wide. [ws, 2.3]
On a gentler two-kilometer curve, the shift is about half of that. A tighter curve needs a bigger shift. [ws, 2.3]
And all of this happens at a patch of contact about the size of a coin. [1.3]
On a loaded North American freight car, each wheel carries about thirty-six thousand pounds through it. [1.3]
So where did the flange go? It's still there, but now it's the backup. [2.4]
For small movements on straight or gently curved track, the cone does the guiding. Engineers were describing it that way in the eighteen thirties. [2.4]
On sharper curves, switches and crossings, the flange becomes essential. And in the tightest curves, flange contact can't be avoided. [2.4]
The cone has one more trick. On straight track, it also nudges the wheelset back toward the center. [2.6]
Known issues. Remember that nudge. [none]

## 5. Version three: the maths (~5:00 to ~7:00)

[Card: v3 Maths. Years: 1855, 1883. Fixed: the weave becomes a formula. Known issues: speed makes it worse.]
Version three doesn't change the wheel. It changes what we can calculate. [none]
Start with that nudge back toward the center. A displaced wheelset steers back to the middle, overshoots, steers back, and snakes from side to side. [3.1]
A purely geometric weave. [3.1]
George Stephenson, the English railway engineer, had already described it in eighteen twenty-one. [3.2, role?]
Edge-railway wheels are conical, he wrote, and the wheels alternately gain and lose ground on each other. [3.2]
Which, he said, would cause an oscillatory but easy motion. [3.2]
Easy. Keep that word. [none]
The maths took a while. [none]
In eighteen fifty-five, Ferdinand Redtenbacher, a German engineering professor, gave the first theoretical analysis of how a wheelset curves. [6.2, role?]
That's where the seven millimeters came from. The sideways shift depends on the wheel's radius, half the spacing between the contact points, the radius of the curve, and the taper. [2.3]
A bigger taper, or a gentler curve, means a smaller shift. [2.3]
Then, in eighteen eighty-three, a German railway engineer called Klingel gave the first mathematical analysis of the weave on straight track. [6.2, 3.3, role?]
His result: the length of one full weave depends on the wheel radius, the spacing, and the taper. [3.3]
More taper, shorter and quicker weave. [3.3]
With our example figures, a one in twenty slope gives a weave about sixteen and a half meters long. At one in forty, about twenty-three meters. [ws, 3.3]
At a hundred kilometers an hour, that's about one point seven weaves every second. [ws, 3.3]
Sixty-two years between seeing the weave and being able to calculate it. [3.2, 3.3]
Now the bug. [none]
Below a certain speed, the weave dies away. Above it, the weave stops dying out and starts to grow. [3.4]
That critical speed limits how fast steel-wheeled trains can run. [3.4]
It's been a problem since the early railways. Early short-wheelbase coaches were reputed to hunt violently at any speed. [3.4]
Hunting is what the weave is called once you add the forces between wheel and rail, the creep forces. [3.1]
Those came into the analysis in the nineteen twenties, when F. W. Carter, a British engineer, brought creep forces into the study of locomotive hunting. [6.3, role?]
Same cone. The shape that steers the train is the shape that makes it weave. [3.1, 2.2]
Known issues: more speed, more weave. [3.4]

## 6. Version four: the compromise (~7:00 to ~8:20)

[Card: v4 Compromise taper. Fixed: a workable middle. Known issues: the tread wears.]
So what taper do you pick? [none]
A bigger taper steers round tighter curves without the flange touching. But it's less stable at speed. [4.1]
A smaller taper is stable at speed, but needs the flange sooner in a curve. [4.1]
More taper makes hunting worse. It raises the creep forces that cause it, and it lowers the speed at which hunting starts. [3.5]
A. H. Wickens, who wrote a history of railway vehicle dynamics, calls this the fundamental conflict between stability and curving. [4.1, role?]
You can't have both. So the usual answer is a compromise: about one in twenty. [4.2]
Some high-speed lines use one in forty instead, half the taper. [4.3]
Japan's long endurance test of Shinkansen cars at two hundred and forty kilometers an hour used wheels with exactly that one in forty cone. [4.3]
The wheel isn't left to cope alone, either. The truck, the frame that holds the wheelsets, and its suspension, are designed to raise the speed at which hunting starts. [4.4]
One analysis showed that coupling a truck with a lateral spring could stabilize it. [4.4]
Known issues: whatever taper you choose, the wheel won't keep it. [5.1]

## 7. Version five: the worn wheel (~8:20 to ~9:40)

[Card: v5 Profile. Years: 1937, 2020. Fixed: designed to wear in. Known issues: no single worn shape.]
A pure cone doesn't stay a cone. [5.1]
The tread wears quickly, and settles into a hollow shape. [5.1]
And a worn wheel steers and hunts differently from a new one. A hollowed tread can act like a much steeper cone, which lowers the speed at which hunting starts. [5.1]
So in nineteen thirty-seven, a German engineer named Heumann suggested something strange. [5.2, role?]
Stop making wheels with the purely coned treads then standard. Make them close to the fully worn shape instead. [5.2]
Design the wheel to look like an old one. [5.2]
That idea is still how it's done. [5.2]
The AAR2A, the main freight wheel profile in North America since January twenty twenty, started from measured wheels and rails that had worn in service. [5.2]
Its curves were fitted to match the most common worn shapes. [5.2]
In service tests, it wore its tread about forty percent less than the older AAR1B profile. [5.3]
And it spreads the wear more evenly across flange and tread. [5.3]
So is that the final version? Not quite. [none]
Worn wheel shapes are often similar, but they don't converge on a single shape across fleets. [5.5]
Known issues: the bargain is never closed. [4.1, 5.5]

## 8. Close (~9:40 to ~10:10)

[Card: Train wheel, release notes.]
That's the patch history. [none]
A cone, sloping about one in twenty, steers a loaded train round a bend with no sensor, no motor, and no computer. [2.2, 4.2]
The price is a weave that grows with speed. [3.1, 3.4]
More taper, tighter curves, less stability. Less taper, the other way round. [4.1]
And the best wheel isn't the sharp new cone. It's the one designed to look worn. [5.2]
Next time a train goes by, watch it take the bend. That's a shape, solving a problem. [none]
That's the wheel under a train. Designed otherwise. [none]
Next time on Designed Otherwise. [none]
