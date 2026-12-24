---
title: 'Devlog: How Foes Warn You Before They Strike'
description: 'We made every foe faster and had to teach them to warn you better. How foes warn you in THOR: NINE STEPS: the wind-up, the glint, the glow and the ground.'
date: 2027-01-01
image: enemies/jotun_archer.png
imageAlt: A blue-skinned Jötunn Archer with a white beard strides along, bow in hand and a quiver of arrows on his back
imagePosition: 50% 0%
tags: [Devlog]
---

A quarter of a second. That is how long a Draugr Swordsman lifts his blade before it comes down. It used to be a third longer, and we took the difference away ourselves.

The fights were too slow. Foes walked up, raised an arm, struck, and then stood thinking. So in one change every foe in the game began to chase faster, strike sooner and rest less. The swordsman's whole round went from 1.3 seconds to 0.9. It left us with a new question: if there is less time to see a blow coming, how do foes warn you?

## A floor under the fastest blow

The first answer was a limit. However quick a foe becomes, the warning before its blow can never be shorter than a fifth of a second. The quickest in the game now, the Fjord Wolf and a few of the dead, sit just above that. The slowest, the Jötunn Archer and the Fire Raider, take three quarters.

The second answer was about honesty. When a wind-up gets shorter and its movement does not, the blow falls while the arm is still going up. Each foe's movement is now stretched or pressed to fit exactly the time the warning lasts. If the sword is at its highest, the blow is due.

Chapter 1 paid a small price. Storm Strike takes longer to call down than a wolf takes to bite, so starting it as the wolf crouches gets Thor bitten. Start it as the wolf recovers and it lands.

## The effects nobody saw

Next we gave the foes effects: streaks behind their blades, bursts where clubs fell. Then we looked at the game on an iPad, and had to ask whether they were there at all.

They were. A streak lasted a fifth of a second and spent half of that fading. It was small. And when a blow hit Thor, nothing showed on Thor.

Making it all larger was only half of the cure. A streak shows the blow that is already happening, and by then it is too late to move. What was missing came earlier. So we added the **glint**: a short flash on the blade, claw or jaw at the very end of the wind-up, a little under a quarter of a second before the blow. It is the most useful thing in this whole post. When it shines, dash.

## Does every foe glint?

Nearly all. The exceptions gather light instead. Those are the ones who cast, like the Shadow Seer and the Bog Witch. They draw a glow together at the mouth, the staff, the lantern or the hand, and it grows until the shot leaves.

Then there are those who wait in hiding:

- **Sea Wyrms and Ice Burrowers** have to rise before they can strike, and the rising is the warning.
- **Mine Spiders** hang on their chains until Thor walks beneath. They drop first and fight afterwards. For a time they stayed up there and struck at the air above his head, which was a threat to nobody.

Shots have a rule of their own. An arrow now leaves from the bow that is drawn, not from somewhere inside the archer. But a giant's arm is long, and an arrow let go right in front of Thor's nose cannot be dodged. So a shot never starts more than about a third of the way to him, whatever the arm does.

## Bosses speak louder

A boss hits harder and reaches further. It also gives more time than most foes do, and more signs.

| What the boss does | Warning |
|---|---|
| Sweep | 0.6 seconds |
| Slam | 0.7 seconds |
| Stomp | Two thirds of a second |
| Cast | Half a second, then a mark on the ground for three quarters more |

Slams and casts also draw in light at the place the blow will come from: a fist, a pair of jaws, the hilt of a sword. The sweep and the stomp have no such light, so the glow also tells you which kind of blow is coming.

We overdid it once. The burst of dust and light under a boss's stomp was drawn as wide as the ground it shook, and it covered both the boss and Thor. A warning that hides the fight is worse than none, so it has a size limit now.

## The ground follows the same rule

Traps warn before they hurt as well. Icicles crack, vents glow, banners lift before the wind. The full list is in [traps and hazards](/news/traps-and-hazards/).

None of these changes touched what a blow costs. The difference is that when Thor is hit, you can usually say why.

To practise, stand in front of a single swordsman in [chapter 1](/chapters/thunder-over-midgard/) and do not attack. Only watch the blade and dash on the flash. After a while you stop thinking about it. The [controls guide](/guide/controls/) has the rest.
