---
title: 'Devlog: Making Every Blow Land, and Making It Felt'
description: 'One in ten of Thor''s blows hit nothing but air. How we made every blow land in THOR: NINE STEPS, from freezing the picture to chasing the foe mid-combo.'
date: 2027-01-01
image: screens/touch_controls.jpg
imageAlt: A bolt of lightning strikes the giant Thrym for 4110 while Thor stands below him, with the touch buttons in the corners
tags: [Devlog]
---

We counted. Every kind of foe in the game, four seconds each, the Attack button pressed again and again and nothing else touched. With bare hands Thor struck 638 times and hit 572. With the hammer, 510 of 569.

One blow in ten was going into empty air. It is maddening, because you remember the tenth.

This devlog is about that tenth blow, and about an older problem: the nine that did land and did not seem to.

## When a hit does not feel like one

Early on, Thor's attacks looked weak. The natural guess was that the numbers were too low. They were not. A blow that landed showed a red flash and nothing more. The swing left no trace, the view never moved, and the picture stopped for three or four ticks out of sixty, about a twentieth of a second.

So we left the damage alone and changed what surrounds it:

- **The freeze.** At the moment of contact both fighters stand still. Now that is a twelfth of a second for a plain blow and a little over an eighth for a heavy one.
- **The trace.** Each swing leaves an arc, and a spark shows where it met the body.
- **The jolt.** The view shakes, lightly for a plain blow and more for a finisher. You can turn that down in Settings.

The longer freeze brought a danger of its own. A tap is remembered only for a moment, and people tap in rhythm, so taps made during the freeze would have been forgotten and combos would have stopped halfway. That is why a tap does not age while Thor is frozen. The combo you pressed is the combo you get.

## Thor walks, but he used to give up

The first cure for missed blows was to let Thor close the distance: tap Attack with a foe a few steps away and he runs to it.

It worked when you tapped once. When you hammered the button, which is what everybody does, the second tap cut the run short and he swung at nothing. Now a tap made on the way waits. The first blow is struck when he arrives, and the tap becomes the second.

Then came the foe that is knocked back. Blow three pushes it out of reach, and blows four and five fall where it used to be. First we had Thor break off the combo, run after it and start again. That was better, and one blow in ten still missed: this is where the count at the top comes from. So we added a small slide. Until each blow hits, Thor glides along with the foe he has marked, and he only runs when it has been thrown well out of reach.

## Who is he aiming at?

"The nearest foe" sounds like a rule and is not one. In a crowd the nearest changes every moment, and a combo that follows it is spread over five foes.

So a marked foe stays marked, unless another comes nearer by a clear margin. When it falls, the rest of the combo goes to the next one. A foe behind solid rock is never picked, nor one still hiding under the ice. And if there is nothing in front of him while something bites him from behind, he turns.

There is one thing he never does. If you begin a combo at a cracked wall, no passing wolf can pull him away from it, since the last blow is the one that [breaks the wall](/news/cracked-walls-and-hidden-chests/).

## The hammer that flew over the wolves

The thrown hammer had a miss of its own. It left from Thor's hip, which did not match his arm, and even there it passed over a wolf's back without touching it. Raised to the fist it looked right, and would have missed low foes by still more.

The line of flight stayed at the shoulder. What changed is how far under it the hammer strikes. It flies where it looks right and hits what is below.

## Counting again

We ran the same count afterwards, and this time included foes that fly.

| | Before | After |
|---|---|---|
| Bare hands | 572 of 638 | 679 of 709 |
| Hammer | 510 of 569 | 609 of 634 |

About nineteen blows in twenty. What still missed was aimed at foes in hiding, whom nothing can strike, and at one with a wall between.

We do not want the last few. Thor takes care of the footwork, and you still choose the moment, the direction and when to stop. Push the stick the other way, dash or jump, and he lets go at once.

The full list of blows is in [combos and heavy blows](/news/combos-and-heavy-blows/). The wolves of [chapter 1](/chapters/thunder-over-midgard/) are quick, low and easily knocked away, so they are the best place to feel the difference.
