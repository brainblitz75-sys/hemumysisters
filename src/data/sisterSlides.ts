export interface SisterSlide {
  id: number;
  image: string;
  objectPosition: string;
  filter: string;
  title: string;
  message: string;
  tag: string;
}

export const FESTIVAL_IMAGES = [
  '/src/assets/images/nye_golden_fireworks_1798718179130.jpg',
  '/src/assets/images/sparklers_warm_night_1798718178659.jpg',
  '/src/assets/images/floating_sky_lanterns_1798718180420.jpg',
  '/src/assets/images/candlelight_golden_table_1798718180516.jpg',
  '/src/assets/images/confetti_champagne_glow_1798718179168.jpg',
  '/src/assets/images/starlight_horizon_dawn_1798718179598.jpg',
];

const CROP_POSITIONS = [
  'center center',
  'left top',
  'right center',
  'center bottom',
  'left bottom',
  'right top',
  'center 30%',
  'center 70%',
  '25% 40%',
  '75% 45%',
];

const LIGHTING_GRADES = [
  'brightness(0.92) contrast(1.06) saturate(1.08)',
  'brightness(0.88) contrast(1.1) sepia(0.18) saturate(1.15)',
  'brightness(0.9) contrast(1.08) hue-rotate(-8deg) saturate(1.12)',
  'brightness(0.86) contrast(1.12) sepia(0.24) saturate(1.05)',
  'brightness(0.94) contrast(1.04) hue-rotate(8deg) saturate(1.08)',
  'brightness(0.85) contrast(1.14) saturate(1.2)',
  'brightness(0.9) contrast(1.05) sepia(0.12) saturate(1.18)',
  'brightness(0.87) contrast(1.1) hue-rotate(-14deg) saturate(1.1)',
];

const RAW_MESSAGES: Array<{ title: string; message: string; tag: string }> = [
  { title: 'Happy New Year 2027, Hemu', message: 'Before the world shouts Happy New Year, I just want to say you are the very best part of my life.', tag: 'Dedication' },
  { title: 'You Are The Best Sister Ever', message: 'I am bad at saying it out loud, Hemu, and I mess up a lot — yet you are still the best sister anyone could ever ask for.', tag: 'Honest Truth' },
  { title: 'I Know I Am Not Perfect', message: 'I forget things, I get stubborn, I say dumb jokes. Thank you for loving me anyway without keeping score.', tag: 'Sorry & Thanks' },
  { title: 'Your Smile Fixes Everything', message: 'Even on the heaviest days, one smile from you makes the whole house feel lighter again.', tag: 'Warmth' },
  { title: 'Thank You For Always Forgiving Me', message: 'I am honestly bad at handling my moods sometimes, and yet you always forgive faster than I deserve.', tag: 'Gratitude' },
  { title: 'My Forever Safe Place', message: 'No matter how old we get, talking to you will always feel like coming back home.', tag: 'Home' },
  { title: 'You Deserve Only Soft Days', message: 'In 2027, I pray life gives you back every ounce of kindness you quietly give everyone else.', tag: 'Blessing' },
  { title: 'Sorry For Teasing You Too Much', message: 'I act like an annoying brother half the time, only because seeing you laugh is my favorite thing.', tag: 'Confession' },
  { title: 'Stronger Than You Think', message: 'Hemu, I have watched you carry hard days with so much grace. I am genuinely proud of you.', tag: 'Pride' },
  { title: 'Better Than Any Friend', message: 'Friends come and go, seasons change — but having you as my sister is my luckiest gift for life.', tag: 'Forever' },
  { title: 'I Forget To Call First', message: 'I am bad at checking in like I should, Hemu. That never means I care any less. You are always in my prayers.', tag: 'Promise' },
  { title: 'May 2027 Be Gentle With You', message: 'Less stress, deeper sleep, brighter mornings, and zero unnecessary worries all year long.', tag: 'New Year Wish' },
  { title: 'The Heart Of Our Family', message: 'You bring patience, warmth, and laughter into rooms that would feel half-empty without you.', tag: 'Love' },
  { title: 'I Do Not Deserve You', message: 'Sometimes I look at how thoughtful you are and realize how bad I am at matching it. Thank you, sis.', tag: 'Humble Note' },
  { title: 'Every Win Belongs To You', message: 'I hope 2027 brings every milestone you have quietly worked for and dreamed about.', tag: '2027 Dreams' },
  { title: 'Thank You For Listening', message: 'When nobody else understands my rambling, somehow you always get what I really mean.', tag: 'Understanding' },
  { title: 'Zero Holding Back This Year', message: 'Take up space, chase big goals, laugh loud, and never shrink yourself for anyone.', tag: 'Courage' },
  { title: 'Sorry For All My Mistakes', message: 'If I ever hurt you with careless words or silence, please know I am truly sorry from my heart.', tag: 'From The Heart' },
  { title: 'Golden Light On You Always', message: 'Just like these lanterns drifting into the night sky, may every wish in your heart rise and come true.', tag: 'Light' },
  { title: 'You Make Ordinary Days Special', message: 'Tea, random rides, silly fights, late-night snacks — with you even nothing feels like a memory.', tag: 'Memories' },
  { title: 'I Am Quietly Your Biggest Fan', message: 'Even when I do not clap loudly enough, know I am always cheering for you in the front row.', tag: 'Support' },
  { title: 'Pure Soul, Fierce Heart', message: 'Never let the harshness of the world take away how genuinely kind and bright your heart is.', tag: 'Keep Shining' },
  { title: 'Best Sister In The Entire World', message: 'If I had to choose a sister in a hundred different lifetimes, I would pick you every single time, Hemu.', tag: 'Always You' },
  { title: 'More Laughter In 2027', message: 'May we laugh until our stomachs hurt at least fifty more times before 2027 ends.', tag: 'Joy' },
  { title: 'You Deserve Only Peace', message: 'This year I just want to see you genuinely happy, calm, and surrounded by real love.', tag: 'Peace' },
  { title: 'My First Call In Trouble', message: 'Thank you for never judging me when I fall short and always helping me figure things out.', tag: 'Trust' },
  { title: 'Leave 2026 Weight Behind', message: 'Every tear, doubt, and tiring day stays in 2026. Walk into 2027 with light shoulders and a full heart.', tag: 'Fresh Start' },
  { title: 'You Are Enough, Always', message: 'On days you doubt yourself, remember how proud and amazed I am just watching you be you.', tag: 'Reminder' },
  { title: 'Bad With Words, Full Of Love', message: 'I might not always find the right words to say it, but my love and respect for you are 100% real.', tag: 'Brother Note' },
  { title: 'Sparkles Look Dim Next To You', message: 'Even midnight fireworks cannot compete with the energy you bring when you are genuinely happy.', tag: 'Glow' },
  { title: 'Protected & Blessed', message: 'May good health, safe journeys, and genuine loyal people surround you everywhere you go in 2027.', tag: 'Prayer' },
  { title: 'Thank You For Raising My Standard', message: 'Watching how gracefully you treat others taught me what real kindness actually looks like.', tag: 'Respect' },
  { title: 'Never Alone, Ever', message: 'Whenever life feels loud or unfair, remember one message brings me right to your corner.', tag: 'Backup' },
  { title: 'To Our Endless Arguments', message: 'Even when we disagree over pointless things, I would still pick fighting with you over silence.', tag: 'Sibling Bond' },
  { title: 'Unforgettable Days Ahead', message: 'May 2027 fill your year with warm sunsets, good songs, peaceful evenings, and zero regrets.', tag: '2027 Wishes' },
  { title: 'Your Patience Saves Me', message: 'I know I test your patience way too often. Seriously, thank you for having a heart bigger than mine.', tag: 'Sorry Sis' },
  { title: 'Peace Over Pressure', message: 'Take slow mornings whenever you need them. You do not have to carry the whole world every day.', tag: 'Rest' },
  { title: 'A Star For Every Effort', message: 'Even the hard work nobody clapped for this year matters. I see it, and I respect it so much.', tag: 'Seen' },
  { title: 'Stay Unapologetically Hemu', message: 'Your humor, your warmth, your stubbornness, your heart — do not change a single thing for anyone.', tag: 'Be You' },
  { title: 'Here Is To New Chapters', message: 'May every closed door in the past quietly lead you toward something ten times better in 2027.', tag: 'Hope' },
  { title: 'Thank You For Being My Sister', message: 'Two simple words, never enough weight: thank you for simply existing in my life.', tag: 'Grateful' },
  { title: 'Songs & Smiling Eyes', message: 'Whenever Kudmayi × Zaalima plays, I hope it reminds you how deeply loved you are, Hemu.', tag: 'Soundtrack' },
  { title: 'Forgive This Clumsy Brother', message: 'I am bad at showing emotions, bad at texting back fast, bad at apologizing — yet completely lucky to have you.', tag: 'Truth' },
  { title: 'Only Good News Allowed', message: 'Wishing unexpected blessings, joyful phone calls, and happy surprises for you every month of 2027.', tag: 'Blessings' },
  { title: 'Your Happiness Comes First', message: 'Before anything else in the new year, I just want to see you genuinely peaceful and smiling.', tag: 'Priority' },
  { title: 'Our Childhood Still Lives In Us', message: 'No matter how grown up we become, a piece of us will always be those two kids laughing at home.', tag: 'Nostalgia' },
  { title: 'Wishing You Real Love & Joy', message: 'May you always be surrounded by people who value your heart the way you deserve to be valued.', tag: 'Wish' },
  { title: 'Fifty Reasons And Counting', message: 'I stopped at fifty messages only because the screen needed a break — I could easily write five hundred more.', tag: 'Endless' },
  { title: 'To Better Days Together', message: 'In 2027 I promise to show up more, listen better, and be the brother a sister like you truly deserves.', tag: '2027 Vow' },
  { title: 'Happy New Year 2027, Hemu!', message: 'Thank you for being the best sister ever. I love you more than words on any screen could ever hold.', tag: 'Finale' },
  { title: 'Always Proud Of You', message: 'No matter where life takes you in 2027, know your brother is silently proud of everything you do.', tag: 'Pride' },
  { title: 'Forever My Favorite Person', message: 'Thank you for filling my life with warmth, laughter, and love that no words can repay.', tag: 'Forever' },
];

export const FIFTY_SLIDES: SisterSlide[] = RAW_MESSAGES.map((item, idx) => ({
  id: idx + 1,
  image: FESTIVAL_IMAGES[idx % FESTIVAL_IMAGES.length],
  objectPosition: CROP_POSITIONS[idx % CROP_POSITIONS.length],
  filter: LIGHTING_GRADES[idx % LIGHTING_GRADES.length],
  title: item.title,
  message: item.message,
  tag: item.tag,
}));

export const BACKGROUND_SONG_URL =
  '/assets/aistudio/Kudmayi_X_Zaalima_Full_Version_Instagram_Viral_Song_Mashup_478586ee.mp3';
