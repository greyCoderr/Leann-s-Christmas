/* ------------------------------------------------------------------
   THE ONLY FILE YOU NEED TO EDIT.
   Replace everything inside [SQUARE BRACKETS].

   Photos: put the files in  public/photos/  and write the path here,
           for example  '/photos/photo-1.jpg'
   Leave a path as '' and the site shows a marked placeholder instead.
------------------------------------------------------------------- */

const nickname = 'PADANGAT KOO'
const signOff = 'GENARD'

export const content = {
  // Background music. Replace public/audio/christmas.mp3 to use your own song.
  // Set file to '' for no music.
  music: {
    file: '/audio/christmas.mp3',
    play: 'Play the music',
    stop: 'Stop the music',
  },

  // Hidden earnings. Change the pesos or the words here.
  eggs: {
    amounts: { misty: 50, puzzle: 50, giftOneTap: 50, giftDoubleTap: 100, windows: 50, lamp: 200 },
    message: 'You earned',
    already: 'Already yours',
    button: 'Close',
    sound: '/audio/earn.mp3', // replace that file in public/audio to use your own
    totalTitle: 'Your total earnings',
    totalNote: 'Take a screenshot and send it to me to claim your earnings.',
    totalNone: 'There is something hidden in every game. Start again and look closely.',
  },

  greeting: ['Merry Christmas,', nickname],
  parolHint: 'The star has five parts. Tap each one to play a game and light it up.',
  insideJoke: 'Rocky approved this website. He was paid in fries. :)',

  // Order: top point first, then clockwise.
  games: [
    { title: 'Misty window', how: 'Wipe the mist to read the note.' },
    { title: 'Put us together', how: 'Tap two pieces to swap them.' },
    { title: 'Feed Rocky', how: 'Drag the fries to Rocky.' },
    { title: "Where's Rocky?", how: 'Find the window where Rocky is hiding in.' },
    { title: 'Hold the light', how: 'Press and hold until it is warm.' },
  ],

  note: {
    title: 'A note for you',
    greeting: `Dear ${nickname},`,
    body: `Even through a foggy window, ikaw pa rin ang hahanapin ko.
    I am always here, through up and down, you can count on me.
    Keep going, padangat koo. There's more waiting for you.`,
    signOff: `- ${signOff}`,
  },

  puzzle: {
    title: 'All together',
    photo: '/photos/photo-1.jpeg',
    alt: 'The two of us',
    gift: 'I made a plan, tara Naga tayo after Christmass',
  },

  cat: {
    title: 'Rocky is full',
    photoOfHer: '/photos/photo-2.jpg',
    photoOfHerCaption: 'My Padangat',
    photoOfCat: '/photos/photo-3.jpg',
    photoOfCatCaption: 'A perfect photo',
    gift: 'One large fries, my treat, any day you asks',
  },

  windows: {
    title: 'There you are',
    gift: 'A cat café visit, my treat',
  },

  promise: {
    title: 'What you can be sure of',
    text: `You never have to wonder where you stand with me. On the good days, the quiet days, and the days we don't agree, I am still here, and I am always by your side.`,
  },

  // The long letter at the very end, on the same brown paper as the short note.
  // The paper grows with the text. Use \n for a new line and \n\n between paragraphs.
  letter: {
    title: 'My letter',
    greeting: `Dear ${nickname},`,
    body: `Can I tell you a secret? I still get kilig when your name shows up on my phone haha. You'd think I'd be used to it by now. I'm not.

    I love that picture you took of the cat, but I love the one of you taking it more. You were smiling at the cat, and I was there smiling at you. If you ever wonder what I'm looking at when I go quiet, it's usually you.

    I love how your voice changes when you talk to cat. I love how happy you get over something as simple as fries. You don't even try, and I fall for you all over again.

    I thought love had to be something big. Then you came, and it turned out to be sitting beside you, sharing food, and laughing at something nobody else would find funny.

    You're the best part of my day, even on the days I don't see you. And if I could choose again next life, with everyone in the world in front of me, I will find your scent, your laugh, your presence, and I'd walk straight to you.

    This Christmas, the next one, and all the ones after that. I will here with your side through ups and down, forever.

    Merry Christmas, Padangatt koo. Ikaw pa rin. Ikaw lagi.

    I love you always, Leann!!:).`, 
    signOff: `- ${signOff}`,
  },
}
