/**
 * Support FAQ. Every entry here is shown on /support/ and goes into the FAQPage JSON-LD.
 * The release model (free first chapters, one purchase, no ads) follows the game: `site.freeChapters`.
 */
import { site } from '../config/site';

const free = site.freeChapters;
export const faq: { q: string; a: string }[] = [
  { q: 'Is the game free? Are there ads?', a: `The download and the first ${free} chapters are free. One in-app purchase, "Full Game", opens chapters ${free + 1} to 12 for good and gives Thor his red cloak. There are no ads and no other purchases.` },
  { q: "What is Thor's cloak?", a: 'A long red cloak Thor wears once the full game is bought, in every move of the game, and on the home screen. He puts it on by himself as soon as the purchase goes through. To play without it, turn "Thor\'s cloak" off in Settings; turn it on again whenever you like.' },
  { q: 'What does the full game cost?', a: 'The price is shown in the game, on the "The Road to Ragnarök" screen, in your own currency before you buy. It is a single purchase, not a subscription.' },
  { q: 'I bought the full game. How do I get it back on a new device?', a: 'Sign in to the same App Store or Google Play account and open the game while online: it finds the purchase by itself. If it does not, open "The Road to Ragnarök" on the title screen and tap "Restore purchase". Your save does not move with it.' },
  { q: 'Can I get a refund?', a: 'Purchases are handled by Apple or Google, so refunds follow their rules: ask through the App Store ("Report a Problem") or Google Play ("Request a refund"). After a refund, chapters 4 to 12 are locked again and the cloak comes off.' },
  { q: 'Where is my progress saved?', a: 'On your device only. The game saves by itself all the time: at a rune stone, when a task, chest or boss is done, when you train and when you leave a map. There are no cloud saves.' },
  { q: 'I changed phones. Can I move my save?', a: 'Not yet. Saves stay on the device they were made on. Deleting the app deletes the save.' },
  { q: 'How do I start over?', a: 'On the title screen choose "New game", then "Erase & Start". This erases the current save.' },
  { q: 'A boss is too hard. What can I do?', a: 'Tap the silver count at the top right, or open the pause menu, and visit Training: spend silver and rune shards to raise Might, Vitality and Storm, or to rank up your skills. Silver comes from coins, chests and quests; rune shards from chests behind rune doors, chapter quests and bosses.' },
  { q: 'How do I use skills?', a: 'Four skills have a button each on the right of the screen, with a padlock until Thor has learned them. Rage and God of Thunder share one button, and Storm Jump is a second tap on Jump in the air. Open Skills in the pause menu to read what each one does, with the hammer and bare-handed.' },
  { q: 'Can I replay a chapter?', a: 'Yes. Open Map in the pause menu, choose a chapter you have reached and tap Play Chapter (or Replay Chapter). Chapters you have not reached stay locked; what you already finished stays finished.' },
  { q: 'Can I turn off vibration or screen shake?', a: 'Yes, in Settings: screen shake can be set to low or off, and on iPhone vibration has a switch.' },
  { q: 'Can I play with a controller?', a: 'Yes. Any gamepad your device supports works, and the on-screen buttons can be turned off in Settings.' },
  { q: 'The sound is too loud or too quiet.', a: 'Settings has separate sliders for master volume, music and sound effects.' },
  { q: 'Does the game need the internet?', a: 'No. It plays fully offline. Only buying or restoring the full game needs a connection, and that goes through the App Store or Google Play, not through a server of ours. With a connection, the iPhone and iPad game also looks once at launch whether the App Store has a newer version.' },
];
