Belongity

Belong before you land.

Belongity helps future international students find their people before they arrive, so they're not landing in a new country knowing no one. We built it in one day at Canva x ImpactHack (Monash, run by The Generator), and it won Best Pitch, one of three awards given out across around 150 students.

Live demo

https://belongity.vercel.app

Best viewed on your phone. The whole thing takes about a minute.

The problem

The months between accepting a uni offer and showing up on campus are some of the loneliest. International students spend that time scrolling TikTok and Facebook groups trying to figure out where people actually hang out and who their people will be, and the uni website can't really answer that. Belonging usually only starts after they arrive, and by then some already feel isolated.

The idea

Real connection doesn't grow inside a 3,000 person Facebook group. It takes root in something small enough to actually be seen in. So Belongity drops each student into a pod of six future classmates and gives them small, low pressure things to do together before day one.

How it works

- A 60 second quiz matches you into a pod of six students based on who you are and what you're into, not only your course.
- Each week one small quest keeps the pod going, like saying hi, watching a current student's honest "day in my life", or asking the questions the website won't answer.
- By the time you arrive, you already know your people.

The screens, in order: Splash, Quiz, Matching, Pod reveal, Quest, Feed, Passport.

Tech

- Next.js with the App Router and TypeScript
- Tailwind CSS for styling
- Framer Motion for the animations
- Front end only, all data is mocked in lib/data.ts, so there's no backend or database

Run it locally

```
npm install
npm run dev
```

Then open http://localhost:3000 in your browser. If 3000 is taken it will pick the next free port.

Good to know

This is a hackathon prototype. It was built fast to get the idea across, so it runs on mock data and is designed mobile first. It's a real, clickable demo rather than a finished product.

Team

Built by Ishaan Kataria, Izabella Gersenyi, Jims Lou, Ly Tran and Shi Chen Lee.

Thanks to Monash Generator and the Canva team for running ImpactHack.
