---
title: 'Devlog: Game Characters with Lives of Their Own'
description: 'How the people of THOR: NINE STEPS stopped being signposts: they greet, sit down, run from foes and turn to face Thor, and what went wrong along the way.'
date: 2027-01-01
image: npcs/ch02_brokkr.png
imageAlt: Brokkr the dwarf smith in profile, bald, with a braided red beard and a leather apron
imagePosition: 50% 20%
tags: [Devlog]
---

Thor smashed the rubble, the miner was free, and nothing happened. A line of thanks came up in the speech box with an empty space where a face should have been. The miner went on looking exactly like someone trapped.

That was the state of our game characters for a while. They had good lines and no lives. This devlog is about how they got some.

## First, a face and a way out of the rubble

We counted. Everyone who gave Thor a task had a portrait, but 33 of the people he digs out, in chapters 2 to 12, had none. So they got faces first.

Then we gave the freed something to do. Our first version had four poses: a crouch, relief, a wave, standing at ease. It was better than nothing, and it looked like four pictures. Now they get up from the ground in twelve, and they stand in front of the broken heap. In chapters 10 and 12 the heaps are wide, and at first they hid the very people who had just come out of them.

One servant in chapter 5 climbed free and stood on thin air. The freed always stepped out to the right of the rubble, and his heap lay at the right-hand end of a ledge. The game now checks which side has a floor.

## How do you make someone look alive?

Our answer was to give them a reaction to three things: Thor coming, Thor leaving, and danger.

- **Thor comes near.** They raise a hand, once. To be greeted again he has to go well away first. Without that rule, walking back and forth past Astrid would turn her into a machine for waving.
- **Thor leaves.** Many of them stroll a little over a tile to each side, and now and then they sit down. When he returns they get up before they greet him.
- **A foe comes near.** Most people cower. If they were out on a stroll, they run home first.

Seven never cower: the gods Odin, Týr, Freyr and Heimdall, the giants Hymir and Útgarða-Loki, and Hel. The ruler of the dead does not duck because a skeleton walked by.

## Talking to someone who is looking at you

The words in the speech box appear letter by letter. A person's hands move for as long as the letters are being written, and stop when the line is finished. A short answer gets a short gesture, and nobody stands waving at a sentence that is over.

Where they looked was harder. They turned to Thor when a talk began, and if he had walked round behind them they spoke to the place where he had been. Now they turn with him while they speak, and for a moment after.

## Not everybody has time for Thor

When everyone reacts to the hero, the world starts to feel like his waiting room. So some people have work.

Brokkr hammers at his anvil, and has little attention to spare between blows. The anvil is an object of its own, so that it stays put when he turns round. An anvil that swings about with its smith looks very light. Nýr the miner digs. In [chapter 3](/chapters/the-thief-of-the-hammer/) a trader counts his purse, but only while Thor is some way off. Come closer and he looks up.

We had more trades ready and left them out. In those, a person began and ended with a tool in hand that they did not hold when standing still, so it would have popped in and out of existence.

## The rule we kept

None of this changes what a person does for you. Whoever has a task for Thor never strolls, and the place where you talk to anyone stays where it is. You will not have to chase Frigg across a map because she has gone for a walk. You will even find her a second time, waiting near the way out, so that nothing has to be carried all the way back.

It is all for the eye, and you may well run past it. If you would rather stop and look, [the people Thor meets](/news/the-people-thor-meets/) says who stands where, and [small details you may miss](/news/small-details-you-may-miss/) has more of the same kind.
