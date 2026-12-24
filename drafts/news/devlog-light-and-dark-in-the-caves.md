---
title: 'Devlog: Light and Dark in the Caves, and What Went Wrong'
description: 'How light and dark work in the caves of THOR: NINE STEPS: a mine where lamps lit nothing, cave mouths cut with a ruler, and a fix that gave away a secret.'
date: 2027-01-01
image: enemies/mine_spider.png
imageAlt: A Mine Spider of brass and iron hangs from a chain, its one round eye glowing orange
tags: [Devlog]
---

The dwarf mines of chapter 2 are full of lanterns, and at first none of them gave any light. They glowed. Each was a warm yellow point in the blackness. A step away from the glass it was as dark as anywhere else.

This is the story of the light and dark in the caves, and nearly every chapter of it is a mistake of that kind.

## The mine that is dark on purpose

Every land in the game has [something its ground does](/news/traps-and-hazards/). In the mines it is darkness. It only means that a Spark Bat is close before you see it.

The first version drew a veil round Thor. Close to him it was clear, then it closed in softly, and beyond that there was nothing. The lamps were allowed to shine through the veil, and we thought that would do.

But a lamp that shines and does not light is a painted dot. It gave no help either: you could not see whether there was a floor beneath it. So we threw the veil away and turned the question round. For each spot on the screen the game now asks how far it is from the nearest light, and Thor is simply one of the lights. He carries a clear circle that reaches somewhat more than his own height to every side and then fades. A lamp has a smaller one, and it is there whether Thor is near or not.

Suddenly the mine had places in it. A row of lanterns is a road. A single one far below is a reason to climb down. And a gap between two lights is somewhere you go with the hammer ready.

There was one more fault. Whenever Thor fell, the darkness lifted for a moment and showed everything around him. Dying was the best way to get a look at the mine.

## Where a cave meets the sky

The other caves are not black. Their back walls are darker under the ceiling and beside the rock, so that a hall has some depth, and the lamps flicker, each at its own pace.

What looked wrong was the way out. A cave that opened on the air ended in a straight line from roof to floor, as if cut with a ruler. So we let the back wall fade toward the opening, with an uneven edge, and made the last stretch brighter the nearer it came to daylight.

That was the right idea, and it went wrong three times.

1. **It gave away the secrets.** Some hidden rooms lie just behind the face of a cliff. The fade took the rock over such a room for a cave wall near the open air and politely thinned it out. What remained was a hole full of sky exactly where the secret was. A hidden room is now left alone until Thor breaks in. Only then, if it opens on the air, does its wall fade like the others.
2. **It knew only cold stone.** The fade had been taught to thin dark, bluish rock, so that it would not wash out a fire or a wooden beam. Halls of pale or gilded stone kept their ruled edge. Now everything fades but what is burning.
3. **It took shafts for doors.** A ladder shaft a few steps wide is also open air next to a cave. It is not a way out.

## Is it too dark to find things?

It was, in one place. Three mirrors have to be woken in chapter 7, and one of them stands at the bottom of a root cave. Asleep, it was drawn so dim that it could not be told from the dark behind it. The task looked impossible and was only invisible. It did not help that it looked like a stone post with a crystal on top, while two real mirrors on the hill did nothing.

We left the cave dark and made the sleeping things themselves half as bright again and hung a small bobbing mark over each. Once Thor has woken one, its mark goes away. The three mirrors now look like mirrors, and the two that did nothing are gone. Every map has that now, so a [rune door](/news/rune-doors-and-tablets/) should no longer stay shut only because you did not see something.

## What we took from it

A cave needs its dark, or there is no sense in carrying light into it. But dark is only good where the player can choose to go or not to go. Where something must be found, there has to be a sign.

If you want to see how it came out, the mine is [chapter 2](/chapters/the-forging-of-mjolnir/). More about the look of each land is in [twelve places, twelve looks](/news/twelve-places-twelve-looks/).
