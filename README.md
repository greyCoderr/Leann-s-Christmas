# Her Parol

## 1. Add your words and photos
Edit only `src/content.ts`. Replace everything in [SQUARE BRACKETS].

- Photos go in `public/photos/`. Use .jpg or .webp, about 1600px wide and under 400 KB each. iPhone .heic files will not show; export them as JPG first.
- Your letter is typed text: `letter.body` in `content.ts`. Use \n\n between paragraphs.
- Write each path in `content.ts`, for example `/photos/photo-1.jpg`. Capital letters matter.

- Music and the envelope sound are `public/audio/christmas.mp3` and `earn.mp3`. Replace either file, keeping its name.

## 2. Email when she opens it
Copy `.env.example` to `.env` and paste the same three EmailJS values your birthday site uses:
public key, service ID and the "start" template ID.

- A template that already uses {{subject}} and {{startedAt}} works as is: her total is in the subject.
- Optional: add {{message}} to the Content to also see what she found, one by one.
- If you limited EmailJS to certain domains, add this site's address there.
- You get one email when the link is first opened, and one with the total when she reaches the ending. Add `?preview=1` to the link when you test: no email is sent.

## 3. Run it
    npm install
    npm run dev

Open the "Network" address on a phone that is on the same Wi-Fi.

## 4. Deploy to Vercel
    npx vercel

Follow the questions and accept the defaults. Pick a project name that is hard to guess.
In the Vercel dashboard, open the project, then Settings > Environment Variables, and add the same
three VITE_EMAILJS_ values for Production. Then:

    npx vercel --prod

Run that last command again after any change.

## 5. Checklist before sending
- [ ] No [BRACKETS] left on any screen
- [ ] All five games finish, and all five points light up
- [ ] Both cat photos show, and the gift box opens
- [ ] The whole letter shows on the brown paper
- [ ] The link opens in a private window without asking for a login
- [ ] Opening the link once WITHOUT ?preview=1 sends you the email
- [ ] The link you send her has no ?preview=1
