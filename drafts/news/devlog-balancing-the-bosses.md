---
title: 'Devlog: Balancing the Bosses, One Wrong Number at a Time'
description: 'Balancing the bosses of THOR: NINE STEPS took five passes over their health. What was too soft, what was too much, and two faults that were not health at all.'
date: 2027-01-01
image: screens/boss_loki.jpg
imageAlt: Thor and Loki fight in front of tall frost-hung arches and broken mirrors, Loki's bar at the top of the screen
tags: [Devlog]
---

For a while the boss of chapter 5 had less health than the boss of chapter 4. So did three others, further on: chapters 6, 9 and 11 each stepped down from the fight before. Each fight had been tuned by itself, and it only showed when we wrote all twelve numbers in one row.

Balancing the bosses has been a string of discoveries like that, wrong turns included.

## Pass one: a line that only goes up

Two rules came first. Every boss has more health than the one before, and every boss hits harder than the one before. A check in the game's own tests now fails if either is broken.

The ordinary foes had the same illness, only flatter. From chapter 2 to chapter 12 the average foe had between 56 and 86 points of health, in no order (we count in small points here; the screen shows each as 137). The game was getting easier the longer you played. Now the average foe gains the same step of health each chapter, from 78 points to 158.

## Pass two and three: too much, then a little less

The line went up, and the bosses still fell to a few blows. So we doubled everything: 840 for Hrim, 3,600 for the last.

Too much: we took 15 percent off again.

Around the same time the waits between Thor's skills became longer, in two steps. An untrained Charged Crush used to be ready again after two and a half seconds. It now takes ten.

## Pass four: the fault was not in the bosses

Then we worked the fights out by numbers: Thor's attacks, their timing, the bosses' blows and rests, run against each other tick by tick. That is arithmetic and not play.

The worst was the hammer. Throwing it and calling it back beside a foe, over and over, did more damage than **every combo in the game**. Now Thor needs a second and a half after a catch before he can throw again.

Lifesteal was too generous as well, and went from 2 percent a level to 1.5. Surtr stood about too long between blows, so his rest was cut, and he slams from his first phase on.

In the same pass the bosses from chapter 4 onward got health back. From chapter 7 on they now have more than when we called it too much.

## The ledges that won fights

The other fault was in the arenas. Most of them had a ledge just above the top of the boss's highest blow. Thor could stand there and strike down, and in the first part of the fight many a boss had no answer at all. Against Surtr, who walks slowly, the far end of the floor did as well.

So now they answer. When no blow can reach the ledge Thor stands on, the boss raises his pillars through it, in any part of the fight, and rests half as long before the next. Surtr and the two serpents do the same to anyone who stays out of their range. You can still fight from a ledge, if you keep moving on it.

Garmr is the exception. He has no magic, and his bite reaches every ledge he has.

A smaller thing went with it. Where pillars came in even numbers, the odd one always fell on the same side, so one direction was always right. Now it can be either.

## Should the last three hit harder?

The same arithmetic said that a well-trained Thor could stand still in front of Surtr, never dodge once, and nearly always outlast him. Against the last serpent he always did. Against Loki he managed it more often than not.

The obvious answer was heavier blows. In the end Surtr, Loki and the serpent got a tenth more health, and their blows stayed as they were.

We have not run the sums again with the new health.

## Where the numbers stand

With each point shown as 137, this is how much each boss can take in the numbers you see over his head:

| Boss of chapter | Health as shown | Strength of blows |
|---|---|---|
| 1, Hrim | 97,270 | 1 |
| 4, Hrungnir | 226,050 | 1.4 |
| 8, Garmr | 383,600 | 1.7 |
| 12, the Midgard Serpent | 693,220 | 2 |

From first to last the health grows about seven times, and the blows only double. Thor's health and armor grow with [training](/guide/training/) to meet them.

If you want the player's side of this, [boss fight tips](/news/boss-fight-tips/) has the habits that carry over from fight to fight, and [posture](/news/posture-and-breaking-a-guard/) explains the second bar. The first test of it stands at the end of [chapter 1](/chapters/thunder-over-midgard/).
