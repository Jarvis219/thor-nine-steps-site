---
title: 'Devlog: The Storm Anchor Problem, or How to Fly Into a Wall'
description: 'A skill that pulls Thor to his hammer sounds simple. How Storm Anchor flew him backwards, pinned him to rock and took his thunder, and what fixed it.'
date: 2027-01-01
image: skills/storm-anchor_fist_art.png
imageAlt: Thor, bare-handed, is pulled across a pit of spikes along a line of lightning to a glowing mark
tags: [Devlog]
---

For up to two thirds of a second, Thor would lie flat against a rock face with lightning running out of his fist, going nowhere. Then the game let him drop, kept the 20 thunder he had paid, and made him wait for the skill to come back.

That was Storm Anchor at its worst. The idea fits in a sentence: throw the hammer, and instead of calling it back, fly to it. Nearly every word of that sentence gave us trouble.

## Flying the wrong way round

The first fault was funny. If you threw the hammer, turned round to deal with someone behind you, and then used the skill, Thor flew to his hammer backwards. He kept facing the way he had been looking. Now the pull turns him to where he is going before anything else.

The second was harder to see. It was not clear when the skill could be used at all. So a hammer that can be flown to now wears a throbbing ring of blue light, out where you are already looking.

## Where exactly is "at the hammer"?

A thrown hammer leaves from Thor's outstretched fist, at the height of his shoulder. If you pull the middle of his body to it, he ends up too high.

So the pull aims his throwing fist at the hammer, not his chest. When a level throw has lodged it in a wall, he arrives with his hand on the handle and his feet back on the floor.

For a while the bare-handed version had a similar slip. The mark he flies to hung at the height of his waist, and the lightning ran to the height of his hand, so the two did not meet.

## Why did Storm Anchor fail in narrow places?

Because the game only asked half the question. With the hammer in hand it looked for a wall ahead, and one and a half tiles of space were enough to let him go. He hopped that far and the full wait was spent. With the hammer away it did not look at all.

The obvious answer is a stricter check: draw a line to the hammer and refuse if rock is in the way. But the pull does not work like a line. Thor slides up walls and past the corners of ledges, so a check like that would turn down flights that would have got there.

What we do now is fly the route before he does. The game walks him along the pull in advance, step by step, sliding up walls and off edges just as the real pull does. Then it decides:

- If he would reach the hammer, he goes.
- If he would get at least half of the way, he goes, and the hammer comes to him for the rest.
- If not, the button shows a padlock. A press does nothing and costs nothing.

With nothing to fly to, he needs two and a half tiles of open space in the direction you point.

The part that makes it work is dull and important. The rehearsal and the flight use the same step. If they were two pieces of reasoning, sooner or later they would disagree, and the button would lie.

And if rock does stop him on the way, he is let go after a twentieth of a second.

## And then you are among them

The point of flying to a hammer is often what stands round it. So there is a short moment after arriving, about an eighth of a second, in which Attack begins a combo at once. If you are not steering, Thor turns to the last foe he flew through, if it is close.

You can press a little early. It counts.

## What we did not change

Nothing can strike Thor while he is being pulled, and each foe on the line is hit once. The speed stayed as it was too. The trouble was never the flight. It was everything the game promised before it.

Garmr teaches it by losing, in [chapter 8](/chapters/the-gate-of-the-dead/). How to use it well is in the [Storm Anchor guide](/news/storm-anchor-guide/), and the other six are in the [skills guide](/guide/skills/).
