<img width="1254" height="1254" alt="Parasocial - Flower Cover" src="https://github.com/user-attachments/assets/91b74920-9164-45f4-8248-4b4331d9a4fa" />


# [\[PARASOCIAL\]](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/parasocial.html)

Welcome to my newest preset, **PARASOCIAL**. It’s a roleplay preset for SillyTavern and RoleCall, tuned mainly on Gemini. I’ve tested it on several other SOTA models and it seems to work fine! DeepSeek is about as far as I’ve gone with Chinese open-weight models.

## 🧠 The JSON and my evolution of the CoT

Before the story, I have the model emit a compact JSON assessment. With all the discussion around anti-distillation, I thought it was time to change how I ask for the CoT. Now I use a JSON object at the start of the turn as my visible CoT, and the regex makes it look all fancy. I’ve found the format especially helpful with models that push back on requests for written-out reasoning. The assessment can stay short because it records the decisions and details the preset needs.

The memory update is separate. The model sends the IDs and updated values for the records that changed. The frontend keeps the rest of the ledger and makes the saved state available when it builds a later prompt. If Ada learns where Iven went, the model can update the holder list for that one secret. The other secrets, beliefs, and open threads are still there the next turn. They don’t have to be printed again just to survive.

RoleCall uses its regex capture rules and Macros for this. SillyTavern uses the Deltas Quick Reply set and memory dashboard. The panel you read with the reply is the player-facing view. The saved ledger can carry hidden facts the narrator needs to keep straight.

[RoleCall setup](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/#/guide/rc) · [SillyTavern setup](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/#/guide/st)

## 🎭 Preset Systems

- **Greek Chorus** tracks what nearby NPCs are doing, what’s on their minds, and whether you get their attention. A character can be **engaging** with you, **noticing** you without joining in, or responding as part of their **routine**. There are a bunch more, but my personal favorite is **snubbing** you. It’s so cute, they’re making a point to ignore you. ❤️

  ![Greek Chorus attention ledger for Mara and Ivo in the fictional seed-shop scene](Website/gallery/egregore/missing-seed-attention.png)

- **NPC Objectives** give NPCs goals to pursue on and offscreen. An unfinished goal can carry into later scenes.
- **Cooperation Weights** weigh whether an NPC will help with what’s being asked of them.
- **Information Economy, Knowledge & Secrets** tracks who knows what and who holds which secrets. Secrets your character hasn’t learned are hidden in the player-facing assessment.
- **Information Spread** tracks who learns a fact or hears a rumor. Characters can carry a mistaken version of what happened.

  ![Knowledge and Secrets panel showing an undiscovered secret and Ivo’s false belief](Website/gallery/egregore/missing-seed-knowledge.png)

- **Cognition** tracks what an NPC *might* believe and which explanation they adopt based on what they know, even if it’s wrong.

  ![Cognition panel showing Ivo weighing two explanations using evidence and personal plausibility](Website/gallery/egregore/missing-seed-cognition.png)

- **Events & Claims** records what happened separately from what characters say happened. The record can keep the who, what, where, when, and how for later investigation. Your player-facing view shows the details your character has learned.
- **World Adjudication & Attempt Outcome** checks what your character said they did against what’s possible in the world, then judges whether the attempt succeeded and how serious its consequences were. This one is my favorite.

And a lot more!

[Browse the ingredient cards and setup options](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/parasocial.html) · [Read the change journal](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/#/changes/egregore)

## 🧪 Where it came from

Milquetoast is where I got the idea of making the model think it’s being benched. I like giving it something concrete to be judged on, and Parasocial carries that over into the examiner framing and the writing switches. There’s a little Paramnesia in the mix too. The Board grew out of an old Hawthorne idea, some Parallax, and the collective voice of the Board from *Control*. Information Economy grew out of my old BunnyMo knowledge trackers.

The Exquisite Corpse Garden is where I’m going to release my smaller experimental presets to see which ideas might grow into a major preset release of their own. Parasocial combines a bunch of different ideas together.

Most of my tuning was aimed at Gemini. The site lists Gemini 4, Claude Opus 4.6–5.5, and DeepSeek 4 among the models I’ve tried. I’d love to hear how other open-weight models handle the assessment and memory.

## 📦 Downloads and setup

Pick **SillyTavern** or **RoleCall** in the greenhouse. You can download the original **Plot 2.0** packet or customize your edition first. [Download or customize Parasocial](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/parasocial.html)

- **SillyTavern** ships with bundled display regex. Allow it on import and use the Deltas Quick Reply set for memory and the dashboard. The standalone regex is there for manual installs. [SillyTavern setup guide](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/#/guide/st)
- **RoleCall** uses a separate regex pack for memory and display. Import it alongside the preset, then use Macros to read or edit saved records. [RoleCall setup guide](https://coneja-chibi.github.io/The-Exquisite-Corpse-Garden/#/guide/rc)

[Current versions](Current%20Versions/) · [Past versions and release notes](Past%20Versions/)
