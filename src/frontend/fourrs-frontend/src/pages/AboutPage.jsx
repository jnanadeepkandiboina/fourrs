import React from 'react';
import '../styles/AboutPage.css';

const AboutPage = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>What is Fourrs?</h1>
        <p>
          Fourrs is a straightforward online experiment that blends social curiosity with some basic analytics. Here's how it works: you visit the site, and if you're intrigued, you donate exactly ₹4. In return, you unlock a dashboard showing how many other people have done the same thing, broken down by time periods, locations, and a few other fun metrics. It's like peeking into a collective curiosity journal—numbers that reveal patterns in how people behave when faced with a tiny, optional financial nudge.
        </p>
        <p>
          The core idea is to explore human behavior through data. For instance, you might see spikes in donations during certain hours or days, or notice trends based on where people are logging in from. It's not about predicting the future or solving big problems; it's just a way to satisfy that itch of wondering, "What would others do?" Think of it as a digital version of those old psychology experiments, but scaled up with real people and real (small) money. No hidden agendas, no upsells—just pure, unfiltered insight into collective actions.
        </p>
        <p>
          We keep it simple: no complex features, no gamification beyond the numbers themselves. The analytics are updated in real-time-ish (we're not a massive platform, so there's a slight delay), and they're presented in easy-to-read charts and graphs. If you've ever been curious about crowd behavior or just like playing with data, this might scratch that itch without requiring any commitment.
        </p>

        <h2>Is This a Charity?</h2>
        <p>
          Let's be crystal clear: Fourrs is not a charity. It's not an NGO, a trust, a care center, or any kind of organization that pretends to do good for the world. We're not collecting donations to fund schools, feed the hungry, or save the planet. This is strictly an experiment—a personal project to see how people respond to a low-stakes interaction involving money and curiosity. No heartwarming stories, no calls to action for the greater good. If that sounds disappointing, that's fine; we're not here to impress or inspire. We're just being honest about what this is: a quirky test of human nature, not a feel-good initiative.
        </p>
        <p>
          Some people might stumble upon this and think, "Oh, it's like those donation sites for causes." Nope. We avoid that language entirely because it doesn't fit. Instead, imagine it as a neutral playground for data enthusiasts. If you're skeptical, that's great—we encourage it. Transparency is key, and we're upfront that this isn't about altruism or generosity. It's about observation, plain and simple.
        </p>

        <h2>Where Does the Money Go?</h2>
        <p>
          Straight to the point: every rupee you donate goes directly to the developer. That's me. No middlemen, no overhead, no redistribution. It's a one-to-one transaction. We use standard payment processors to handle the donations securely, and once it's processed, the money lands in my account. Simple as that. You explicitly consent to this before hitting the donate button, so there's no ambiguity or surprise. We're not pooling funds, investing them, or using them for anything else. If you donate ₹4, I get ₹4. End of story.
        </p>
        <p>
          To keep things transparent, we don't hide behind vague terms like "operational costs." This is a solo operation, so there's minimal expense anyway—just hosting fees and maybe a coffee or two. If the project ever grows, the money still goes the same way. No promises of reinvestment or impact reports; it's just direct. If you're wondering why we'd set it up this way, it's because honesty is easier than complexity. Plus, it keeps the experiment pure—no incentives to inflate numbers or pretend it's something it's not.
        </p>

        <h2>Why ₹4?</h2>
        <p>
          We chose ₹4 for a few practical reasons. First, it's a small amount—low enough that it's not a big deal for most people, but high enough to feel like a real choice. Not ₹1, which might seem too trivial, and not ₹10, which could deter casual curiosity. ₹4 is round, memorable, and sits in that sweet spot of accessibility. It's inspired by the idea of "four" as a number that's neither too big nor too small, but honestly, it's arbitrary. We didn't pick it for cultural significance or numerology; it's just what felt right after some quick testing.
        </p>
        <p>
          In the early days, I experimented with different amounts, but ₹4 kept things balanced. It encourages participation without making people feel pressured. If you're in a country where ₹4 is negligible, great—join in. If it's a stretch, no worries; the public stats are free to view anyway. The point is to make the barrier low so more people can experience the analytics. It's not about maximizing revenue; it's about maximizing data points for the experiment.
        </p>

        <h2>No Accounts Needed</h2>
        <p>
          One of the things that sets Fourrs apart is that there's no need for logins, user accounts, or any personal sign-up. You can visit anonymously, donate (or not), and access the analytics without leaving a digital footprint. We don't store your email, name, or any identifiers. Why? Because this isn't about building a user base or tracking individuals. It's about collective behavior, so we focus on the group, not the person.
        </p>
        <p>
          Technically, this keeps things lightweight. No databases full of user data means less maintenance and fewer privacy headaches. If you've ever dealt with sites that bombard you with account creation prompts, you'll appreciate the simplicity here. Just load the page, make your choice, and you're done. It's designed for quick interactions—ideal for curious folks who don't want to commit to another online profile.
        </p>

        <h2>Data and Privacy</h2>
        <p>
          Privacy is a big deal, and we take it seriously. We collect only what's necessary for the analytics: the timestamp of your donation and a rough location (like city or region, based on IP address). That's it—no names, phone numbers, payment details (those are handled securely by the processor and not stored by us), or browsing history. Everything is anonymized and aggregated. For example, you might see "50 donations from Mumbai today," but not who made them.
        </p>
        <p>
          We don't sell data, share it with third parties, or use it for anything beyond generating those public stats. Security-wise, we use standard encryption and follow best practices to protect what little we collect. If you're extra cautious, you can use a VPN or just skip the donation altogether—the basic overview of trends is always visible without any input from you. It's all about respecting your space while still powering the experiment.
        </p>

        <h2>About the Developer</h2>
        <p>
          Hey, I'm the developer behind Fourrs. My name's not super important, but you can call me the guy who codes in his spare time. I'm a software developer with a background in web apps and data visualization, and I built this as a side project to scratch my own itch for understanding people. It started as a thought experiment: what if we could see how curiosity plays out online? No grand vision or startup dreams—just a fun way to tinker.
        </p>
        <p>
          I've worked on various projects, from simple tools to more complex systems, but this one is personal. It's not funded by anyone else; it's all self-driven. I enjoy the challenge of keeping things minimal and honest. If you're a fellow developer, you might appreciate that the code is open-source in spirit (though not publicly shared yet—maybe someday). For now, it's just me, responding to feedback and tweaking based on what the data shows.
        </p>

        <h2>What This Isn't</h2>
        <p>
          To avoid any confusion, let's spell out what Fourrs isn't. It's not a platform for generosity, kindness, or social impact. We're not here to "make a difference" or "change lives." No stories of transformation, no testimonials from beneficiaries. This isn't a fundraiser disguised as something else—it's explicitly not that. If you're looking for ways to donate to causes, there are countless legitimate charities out there that do amazing work. We're not competing with them; we're doing something entirely different.
        </p>
        <p>
          It's also not a business venture. No ads, no monetization schemes beyond the direct donations. We're not trying to go viral or build an empire. And it's definitely not about manipulating behavior— no psychological tricks or dark patterns. Just straightforward, opt-in participation. If that sounds boring, well, maybe it is. But that's the point: no hype, no hidden motives.
        </p>

        <h2>Join the Experiment</h2>
        <p>
          If all this piques your interest, why not give Fourrs a whirl? Head over, check out the public stats, and if you feel like it, donate ₹4 to unlock the full view. No pressure—it's entirely optional. Share your thoughts if you want; I'm always curious about feedback. Whether you're a data nerd, a skeptic, or just someone passing through, this is a low-key way to engage with some numbers. Thanks for reading, and enjoy the experiment!
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
