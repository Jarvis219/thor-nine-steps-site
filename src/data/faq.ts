/**
 * Support FAQ. Every entry here is shown on /support/ and goes into the FAQPage JSON-LD.
 * The brief's last question ("Are there ads or purchases?") has no answer yet: add it here once the
 * release model is decided.
 */
export const faq: { q: string; a: string }[] = [
  { q: 'Where is my progress saved?', a: 'On your device only. The game saves automatically when you rest at a rune stone, finish a task or leave a map. There are no cloud saves.' },
  { q: 'I changed phones. Can I move my save?', a: 'Not yet. Saves stay on the device they were made on. Deleting the app deletes the save.' },
  { q: 'How do I start over?', a: 'On the title screen choose "New game", then tap again to confirm. This erases the current save.' },
  { q: 'A boss is too hard. What can I do?', a: 'Open the menu and visit Training: spend silver and rune shards to raise Might, Vitality and Storm, or to rank up your skills. Silver comes from coins, chests and quests; rune shards from chests behind rune doors, chapter quests and bosses.' },
  { q: 'How do I use skills?', a: 'Every skill Thor has learned gets its own button on the right of the screen; skills he has not learned yet show a padlock. Open Skills in the pause menu to read what each one does, with the hammer and bare-handed.' },
  { q: 'Can I replay a chapter?', a: 'Yes. Open the Story Map from the pause menu, choose a chapter you have reached and tap Play (or Replay). Chapters you have not reached stay locked; what you already finished stays finished.' },
  { q: 'Can I turn off vibration or screen shake?', a: 'Yes, both have a switch in Settings.' },
  { q: 'Can I play with a controller?', a: 'Yes. Any gamepad your device supports works, and the on-screen buttons can be turned off in Settings.' },
  { q: 'The sound is too loud or too quiet.', a: 'Settings has separate sliders for master volume, music and sound effects.' },
  { q: 'Does the game need the internet?', a: 'No. It plays fully offline and never connects to a server.' },
];
