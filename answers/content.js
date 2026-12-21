/* =========================================================
   CARYN WALKER · SAFE ANSWERS — CONTENT LIBRARY
   ---------------------------------------------------------
   Edit this file to change answers, guides and prices.
   Every answer is a DRAFT for Caryn to read and approve.
   Set  approved: true  once you've checked an answer.

   Each answer:
     id       short unique name, no spaces (used in links)
     s        section: "n" = narcissistic abuse, "c" = childhood abuse
     t        topic name (must match a topic in SECTIONS below)
     q        the question
     short    a 1–2 sentence answer shown first
     body     paragraphs (array of strings)
     tryThis  practical steps (array). Keep to ONE free tip;
              the full toolkit lives in the paid guide.
              Safety essentials (e.g. leaving safely) stay fully free.
     safety   true = show the "your safety first" box
     guide    id of a paid guide to suggest (see GUIDES)
     book     true = show a "Book a session with Caryn" link
     seoTitle  (optional) the title Google shows, worded how people search
     alsoAsked (optional) other ways people search for this question
     member   true = members-only answer (shows preview + what's inside)
     inside   (members only) list of what the full answer covers
   ========================================================= */

window.SECTIONS = [
  {
    id: "n",
    name: "Narcissistic abuse",
    tag: "Living with, recognising and leaving a narcissist",
    topics: ["Recognising it", "Trauma bonding", "Living with it", "Responding to goading", "Leaving safely", "Narcissistic family", "After leaving"]
  },
  {
    id: "c",
    name: "Childhood abuse survivors",
    tag: "Understanding how childhood abuse shapes adult life",
    topics: ["How it affects you", "Invisible scars", "Body and mind", "Understanding your feelings", "When the abuser is still in your life", "Healing"]
  },
  {
    id: "k",
    name: "Keeping children safe",
    tag: "For parents, carers and anyone worried about a child",
    topics: ["Signs to look for", "What children don't say", "Talking with a child", "If a child tells you", "Teaching body safety", "Boundaries and saying no", "If you're a survivor too"]
  }
];

window.ANSWERS = [

/* ---------------- NARCISSISTIC ABUSE ---------------- */

{
  id: "am-i-in-a-narcissistic-relationship", s: "n", t: "Recognising it", approved: true,
  seoTitle: "Am I living with a narcissist? Signs of a narcissistic relationship",
  alsoAsked: ["Am I living with a narcissist?", "Is my partner a narcissist?", "Signs of a narcissistic husband or wife", "Am I in a narcissistic relationship?"],
  q: "How do I know if I'm in a narcissistic relationship?",
  short: "Look at the pattern, not single moments. If you often feel confused, on edge, blamed and smaller than you used to be, and the relationship swings between warmth and coldness, take that seriously.",
  body: [
    "Only a clinician can diagnose narcissistic personality disorder. But you don't need a diagnosis to know you're being harmed. What matters is how the relationship works and how it leaves you feeling.",
    "Common signs include: intense charm and attention early on (sometimes called love-bombing), followed by criticism and coldness; your memory or feelings being questioned so often that you doubt yourself; being blamed for their moods; rules that change without warning; and a sense that their needs always come first.",
    "Many people notice changes in themselves before they name the problem. You might apologise constantly, rehearse conversations in your head, hide things to avoid a reaction, or feel you've lost touch with friends and with who you were.",
    "If you recognise yourself in this, it isn't because you're weak or foolish. These patterns are designed, consciously or not, to keep you off balance."
  ],
  tryThis: [
    "Keep a private note of incidents with dates and what was said. Store it somewhere they can't reach."
  ],
  safety: true, guide: "is-it-me"
},
{
  id: "what-is-gaslighting", s: "n", t: "Recognising it", approved: true,
  seoTitle: "What is gaslighting? Signs it's happening to you",
  alsoAsked: ["Am I being gaslighted?", "Signs of gaslighting in a relationship"],
  q: "What is gaslighting, and how do I know it's happening to me?",
  short: "Gaslighting is when someone repeatedly makes you doubt your own memory, perception or sanity, so that you start to rely on their version of reality instead of yours.",
  body: [
    "It can sound like: \"That never happened.\" \"You're too sensitive.\" \"You're imagining things.\" \"Everyone agrees with me.\" Once in a while, anyone can remember something differently. Gaslighting is different because it's persistent and it always works in the other person's favour.",
    "Over time you may stop trusting yourself. You might feel you're \"going mad\", check your memories with other people, or keep records just to feel sure of what happened.",
    "A useful test: after a disagreement, do you usually come away feeling clearer, or more confused and guilty than when you started?"
  ],
  tryThis: [
    "Don't argue about what's real. You can calmly say \"I remember it differently\" and leave it there."
  ],
  guide: "is-it-me"
},
{
  id: "why-cant-i-leave", s: "n", t: "Recognising it", approved: true,
  seoTitle: "Why can't I leave a narcissist?",
  alsoAsked: ["Why do I stay with someone who hurts me?", "Why is it so hard to leave an abusive relationship?"],
  q: "I know it's bad. Why can't I just leave?",
  short: "Because it isn't simple. Fear, money, children, housing, love, hope and a deep trauma bond all hold people in place. Not having left yet isn't a failure.",
  body: [
    "A trauma bond forms when kindness and cruelty are mixed together. The good moments feel like relief, and your mind holds on to them as proof that things could get better. This is a natural human response, not a sign that something is wrong with you.",
    "There are often very practical barriers too: where you would live, how you would pay for things, what would happen with children or pets, and whether leaving would make them more dangerous.",
    "Being stuck is very different from being unable to change anything. You can start building safety, support and options now, quietly and at your own pace."
  ],
  tryThis: [
    "Talk to a domestic abuse helpline about your options. You don't have to be ready to leave to call."
  ],
  safety: true, guide: "safe-exit"
},
{
  id: "what-is-a-trauma-bond", s: "n", t: "Trauma bonding", approved: true,
  seoTitle: "What is a trauma bond?",
  alsoAsked: ["Trauma bonding explained"],
  q: "What is a trauma bond?",
  short: "A trauma bond is a powerful emotional attachment to someone who hurts you. It forms when cruelty and kindness are mixed together, so that the person causing the pain is also the one you turn to for comfort.",
  body: [
    "A trauma bond usually starts with love-bombing: intense attention, affection and promises that feel like everything you've ever wanted. Then the criticism, coldness and control begin, slowly at first. But every so often, the warmth comes back, just enough to remind you of how it felt at the start.",
    "That pattern of hurt, then relief, then hurt again is incredibly powerful. Your brain's reward system starts to crave the good moments, in a way that works much like an addiction. The worse the low points, the more precious the crumbs of affection feel.",
    "A trauma bond isn't love in the healthy sense, and it isn't a sign of weakness. It's a natural human response to an unnatural situation, and it can happen to anyone."
  ],
  tryThis: [
    "Notice whether the good moments in your relationship feel like relief rather than happiness. Relief is often a sign of a trauma bond."
  ],
  guide: "trauma-bond"
},
{
  id: "how-do-i-know-if-im-trauma-bonded", s: "n", t: "Trauma bonding", approved: true,
  seoTitle: "Am I trauma bonded? Signs of a trauma bond",
  alsoAsked: ["Signs of trauma bonding", "Why do I love someone who hurts me?"],
  q: "How do I know if I'm trauma bonded?",
  short: "One of the clearest signs is this: when you ask yourself why you love them, it's hard to give a clear answer about how they treat you now.",
  body: [
    "Try asking yourself, honestly: \"Why do I love them?\" People in healthy relationships can usually name things about the present: \"They're kind to me.\" \"They support me.\" \"I feel safe and respected.\"",
    "When someone is trauma bonded, the answers often point somewhere else: to the past (\"He was so different at the start\"), to time (\"We've been together so long\"), to hope (\"I know the real her, deep down\"), to need (\"I don't know who I'd be without him\"), or to nothing clear at all (\"I just… do\").",
    "None of these describe how they treat you today. That's because a trauma bond isn't built on the present. It's built on the memory of the love-bombing, and on the occasional crumbs of affection that bring that feeling back, while at the same time you're being criticised, devalued, and taught that your feelings don't matter and that you need them.",
    "Other signs include defending them to others even when you know they were wrong, feeling you can't leave even though you're unhappy, going back after leaving, feeling huge relief when they're nice to you, and blaming yourself for their behaviour."
  ],
  tryThis: [
    "Write down five reasons you love them. Next to each one, write \"now\" if it's about how they treat you today, or \"then\" if it's about the past, hope or need. Notice how many say \"now\"."
  ],
  guide: "trauma-bond"
},
{
  id: "why-do-small-kindnesses-mean-so-much", s: "n", t: "Trauma bonding", approved: true,
  q: "Why do the small moments of kindness mean so much?",
  short: "Because they're rare and unpredictable. When kindness only comes now and then, in between criticism and coldness, your brain treats each crumb as a huge reward, and keeps hoping for the next one.",
  body: [
    "This is sometimes called intermittent reinforcement. When rewards come unpredictably, we hold on to them more tightly than when they come all the time. It's the same pattern that keeps people pulling the handle on a slot machine.",
    "In a narcissistic relationship, a kind word, a hug, or a glimpse of \"the person they were at the start\" can feel like the sun coming out. You might replay it for days, and push aside everything else.",
    "But a healthy relationship doesn't run on crumbs. Kindness, respect and care should be the normal, everyday way you're treated, not a reward you wait for."
  ],
  tryThis: [
    "The next time they're kind, notice it, then gently ask yourself: \"Is this how I'm treated most of the time, or is it a crumb?\""
  ],
  guide: "trauma-bond"
},
{
  id: "how-do-i-break-a-trauma-bond", s: "n", t: "Trauma bonding", approved: true,
  seoTitle: "How to break a trauma bond",
  alsoAsked: ["How do I stop missing someone who hurt me?"],
  q: "How do I break a trauma bond?",
  short: "Breaking a trauma bond takes time, distance and support. It often feels like withdrawal, because in many ways it is. The pull lessens the longer you stay away.",
  body: [
    "Understanding the bond is the first step. Once you can see that what you're feeling is the pull of the pattern, not proof of true love, it starts to lose some of its power.",
    "Distance matters. Every bit of contact, every message or check of their social media, can restart the cycle. Many people find that limiting or ending contact, where it's safe to do so, is what finally loosens the bond.",
    "Expect it to be hard. You may miss them intensely, feel tempted to go back, or doubt your decision. That's the bond, not a sign you've made a mistake. Being out of the relationship and feeling free of it are not the same thing. Your body and mind need time to catch up."
  ],
  tryThis: [
    "When the pull comes, finish this sentence: \"I miss them, and I also remember…\""
  ],
  guide: "trauma-bond"
},
{
  id: "how-to-respond-to-goading", s: "n", t: "Responding to goading", approved: true,
  seoTitle: "How to respond when a narcissist tries to provoke you",
  alsoAsked: ["How do I stop arguing with a narcissist?", "How to react to a narcissist's goading"],
  q: "How should I react when they try to goad me into an argument?",
  short: "Give as little reaction as you safely can. Goading works by getting an emotional response. Calm, short, boring answers take away the fuel.",
  body: [
    "Goading might be a cutting comment, a dig at something you care about, or bringing up an old wound. The goal is often to provoke you, so you become the one who looks \"unreasonable\".",
    "You don't have to defend yourself, explain, or win. Every explanation gives them more to pick apart. Short, neutral replies such as \"I hear you\", \"Okay\" or \"I'm not going to discuss this now\" are enough.",
    "Your body will still react. Your heart may race and your face may feel hot. That's normal. Slow your breathing and buy yourself time before you speak."
  ],
  tryThis: [
    "Prepare two or three neutral phrases ahead of time so you don't have to think in the moment."
  ],
  safety: true, guide: "grey-rock"
},
{
  id: "what-is-grey-rock", s: "n", t: "Responding to goading", approved: true,
  seoTitle: "The grey rock method: what it is, and does it work?",
  alsoAsked: ["How do I grey rock a narcissist?"],
  q: "What is the grey rock method and does it work?",
  short: "Grey rock means becoming as uninteresting as a grey rock: calm, brief and unemotional, so there's nothing for them to feed on. It can lower conflict, but it isn't right for every situation.",
  body: [
    "In practice it means short factual answers, no sharing of personal news or feelings, and not taking the bait. Over time, some people lose interest in provoking someone who doesn't react.",
    "It works best for contact you can't avoid, such as co-parenting, a workplace, or a family member you see occasionally.",
    "Be careful. Some people escalate when they feel they're losing control. If you live with someone who becomes more dangerous when ignored, speak to a domestic abuse service about what's safe for you. Grey rock can also feel lonely over time, so make sure you have places where you can be fully yourself."
  ],
  tryThis: [
    "Keep messages to facts: times, dates, arrangements."
  ],
  guide: "grey-rock"
},
{
  id: "living-with-a-narcissist-day-to-day", s: "n", t: "Living with it", approved: true,
  q: "How do I protect myself day to day while I still live with them?",
  short: "Focus on what you can control: your safety, your support, your private space, and small daily acts that keep you connected to yourself.",
  body: [
    "Living with someone who belittles or controls you wears you down over time. Protecting yourself isn't about changing them. It's about keeping your sense of self alive while you work out what comes next.",
    "Stay connected to at least one person outside the relationship. Isolation is one of the most powerful tools of control.",
    "Guard your private world: your own bank account if possible, a safe way to communicate, and a place for important documents. Check your phone for location sharing and apps you didn't install.",
    "Build small anchors into your day, like a walk, a song, a note to yourself, or ten minutes of quiet. These remind your nervous system that you exist apart from them."
  ],
  tryThis: [
    "Check location sharing, linked accounts and saved passwords on your devices."
  ],
  safety: true, guide: "safe-exit"
},
{
  id: "how-to-leave-safely", s: "n", t: "Leaving safely", approved: true,
  seoTitle: "How to leave a narcissist safely",
  alsoAsked: ["How do I leave an abusive relationship safely?", "Safety plan for leaving a narcissist"],
  q: "How do I leave a narcissist safely?",
  short: "Plan quietly, get specialist support, and don't announce you're leaving if it might put you at risk. The time around leaving can be the most dangerous, so a safety plan matters.",
  body: [
    "Abusive partners often become more controlling or dangerous when they sense they're losing control. That's why many specialists advise against warning them in advance, and why planning ahead is so important.",
    "A domestic abuse helpline can help you make a personal safety plan covering where you'll go, how you'll get there, who will help, and what you'll take. They can also tell you about refuges, legal protection and money support.",
    "Prepare a bag or a list of essentials: ID, bank cards, medication, phone charger, key documents, a little cash, and anything precious. If you can, leave a copy with someone you trust.",
    "Think about technology. Change passwords from a safe device, turn off location sharing, and be aware that shared accounts and tracking apps can reveal where you are."
  ],
  tryThis: [
    "Call a domestic abuse helpline to build a safety plan (numbers are in the Get help panel).",
    "Choose a safe word with a trusted person that means \"call for help\".",
    "Pick a time to leave when they're not around, if possible.",
    "If you're in immediate danger, call 999 (UK), 911 (US) or 112 (Europe)."
  ],
  safety: true, guide: "safe-exit"
},
{
  id: "will-they-come-after-me", s: "n", t: "Leaving safely", approved: true,
  seoTitle: "What is hoovering? When a narcissist tries to pull you back",
  alsoAsked: ["Narcissist hoovering after you leave", "Will my ex try to get me back?"],
  q: "What if they try to pull me back after I leave?",
  short: "They probably will try. Expect apologies, promises, guilt, gifts, crisis stories or anger. Knowing this ahead of time helps you hold your ground.",
  body: [
    "This is sometimes called \"hoovering\", like a vacuum trying to suck you back in. It might be a heartfelt message, a sudden emergency, involving your friends or family, or threats.",
    "Before you leave, write a letter to your future self about why you're going. Read it when doubt comes. It will come, and that's normal.",
    "Decide in advance how you'll handle contact. Blocking, a separate email for necessary contact, or communicating only through a solicitor are all options."
  ],
  tryThis: [
    "Keep a list of the worst moments, to read when you only remember the good ones."
  ],
  safety: true, guide: "rebuilding"
},
{
  id: "narcissistic-parent-adult", s: "n", t: "Narcissistic family", approved: true,
  seoTitle: "How to deal with a narcissistic parent as an adult",
  alsoAsked: ["Signs of a narcissistic mother", "How do I cope with a narcissistic father?"],
  q: "How do I deal with a narcissistic parent now that I'm an adult?",
  short: "You get to decide how much contact you have and on what terms. You can love a parent and still protect yourself from them.",
  body: [
    "With a narcissistic parent, the old family roles often snap back into place the moment you walk through the door. You may feel like a child again, trying to please, keep the peace or avoid their anger.",
    "Your options aren't just \"put up with it\" or \"cut them off\". Many people choose something in between: shorter visits, meeting in public places, not discussing certain topics, or communicating by message rather than phone.",
    "Expect pushback when you set limits. A parent who's used to control may call you selfish or ungrateful, or try to get relatives on their side. That reaction doesn't mean you're wrong. It often means the boundary matters."
  ],
  tryThis: [
    "Plan your exit: drive yourself, so you can leave when you need to."
  ],
  guide: "family"
},
{
  id: "flying-monkeys", s: "n", t: "Narcissistic family", approved: true,
  seoTitle: "Flying monkeys: when family takes the narcissist's side",
  alsoAsked: ["What are flying monkeys?"],
  q: "What do I do when family members take the narcissist's side?",
  short: "This is painful and common. Narcissistic people are often skilled at shaping the story. You don't owe anyone a defence, and you can't make people see what they're not ready to see.",
  body: [
    "People who carry messages or pressure on someone else's behalf are sometimes called \"flying monkeys\". They might be well-meaning but misled, afraid of the narcissist themselves, or invested in keeping the peace.",
    "Trying to convince them usually leads to more conflict. Often the most protective thing is a short, calm line: \"I'm not going to discuss my relationship with them.\"",
    "It's okay to grieve the family support you hoped for. Look for people who believe you, even if they aren't family."
  ],
  tryThis: [
    "Have one standard reply ready, and repeat it."
  ],
  guide: "family"
},
{
  id: "why-do-i-miss-them", s: "n", t: "After leaving", approved: true,
  seoTitle: "Why do I miss the narcissist after leaving?",
  alsoAsked: ["Why do I still miss my abuser?"],
  q: "I've left. Why do I still miss them?",
  short: "Because you bonded with the best version of them, and because your body got used to the highs and lows. Missing them doesn't mean you made the wrong choice.",
  body: [
    "The cycle of affection and cruelty creates a powerful attachment. When it stops, you can feel withdrawal: restlessness, longing, replaying memories, even physical aches.",
    "You might be grieving the person you thought they were, the future you planned, or the hope that they'd change. All of that is real loss, and it deserves gentleness.",
    "You may also find you still feel on edge, even though you're out. Getting out of danger doesn\'t automatically teach your nervous system that you\'re safe. Being safe and feeling safe are not the same thing. Your body may need time, and gentle practice, to catch up with what your mind already knows.",
    "These feelings usually soften with time, distance and support. Missing someone and going back to them are two different things."
  ],
  tryThis: [
    "When you miss them, finish the sentence: \"I miss them, and I also remember...\""
  ],
  guide: "rebuilding"
},
{
  id: "co-parenting-with-a-narcissist", s: "n", t: "After leaving", approved: true, member: true,
  q: "How do I co-parent with a narcissist?",
  short: "Keep contact business-like, written and focused on the children. Parallel parenting, with minimal direct contact, often works better than trying to co-parent.",
  inside: [
    "Parallel parenting vs co-parenting: which suits your situation",
    "Message templates for handovers, schedule changes and school issues",
    "How to stop them using the children to reach you",
    "Supporting children who come home upset or confused",
    "When and how to get legal advice"
  ],
  guide: "grey-rock"
},
{
  id: "trusting-myself-again", s: "n", t: "After leaving", approved: true, member: true,
  q: "How do I learn to trust my own judgement again?",
  short: "Trust rebuilds through small decisions you make and stand by. Your instincts weren't broken. They were drowned out.",
  inside: [
    "Why narcissistic abuse erodes self-trust",
    "A 4-week practice of small decisions to rebuild confidence",
    "Spotting red flags in new relationships and friendships",
    "Quieting the critical voice that sounds like them"
  ],
  guide: "rebuilding"
},
{
  id: "is-it-me-who-is-the-narcissist", s: "n", t: "Recognising it", approved: true, book: true,
  seoTitle: "Am I the narcissist? Understanding reactive abuse",
  alsoAsked: ["They say I'm the narcissist", "What is reactive abuse?"],
  q: "They say I'm the narcissist. What if they're right?",
  short: "The fact that you're asking, and worrying about hurting others, is a good sign. People who abuse others rarely question themselves this way.",
  body: [
    "Accusing the other person of exactly what you're doing is a common tactic. It's sometimes called projection, and it turns the conversation away from their behaviour.",
    "There's a name for what can happen when someone has been mistreated for a long time: reactive abuse. After months or years of provocation, fear and exhaustion, a person may finally shout, say something hurtful or push back. Often the abuser provokes this on purpose, then points to it as \"proof\" that you're the problem. A reaction is not abuse. Abuse is an ongoing pattern of power and control. Reacting to that pattern shows how much pressure you've been under. It isn't who you are, and it's a sign you need support and space, not more blame.",
    "If you want clarity, a counsellor can help you look honestly at the relationship in a safe, non-judgemental space."
  ],
  tryThis: [
    "Ask: who usually ends up apologising? Who changes their behaviour to keep the peace?"
  ],
  guide: "is-it-me"
},

/* ---------------- CHILDHOOD ABUSE SURVIVORS ---------------- */

{
  id: "how-does-childhood-abuse-affect-adults", s: "c", t: "How it affects you", approved: true,
  seoTitle: "How does childhood abuse affect adults?",
  alsoAsked: ["Effects of childhood trauma in adulthood", "Signs of childhood trauma in adults"],
  q: "How does childhood abuse affect me as an adult?",
  short: "It can shape how you see yourself, how safe you feel in your body, how you relate to others and how you handle stress. These effects make sense, and they can change.",
  body: [
    "Children adapt to survive. If home was unsafe, you may have learned to stay alert, keep quiet, please others, or switch off your feelings. Those strategies protected you then, but they can cause problems now. A survival behaviour can make complete sense and still not be good for you now. It helped you get through childhood, but as an adult it may be holding you back. Both things can be true.",
    "Common effects in adulthood include anxiety, low mood, difficulty trusting people, feeling \"not good enough\", trouble with boundaries, people-pleasing, anger that seems to come from nowhere, and feeling numb or disconnected.",
    "Research on adverse childhood experiences links early trauma with higher rates of later physical and mental health problems. That isn't a life sentence. It means your struggles have a cause, and support can help.",
    "Many survivors find that understanding why they react the way they do is the first real relief.",
    "What happened to you was not your fault. You were a child, and you deserved to be kept safe."
  ],
  tryThis: [
    "Notice one pattern you've always blamed yourself for, and ask: how might this have protected me as a child?"
  ],
  guide: "calm-body"
},
{
  id: "what-is-complex-ptsd", s: "c", t: "Invisible scars", approved: true, book: true,
  seoTitle: "What is complex PTSD (C-PTSD)? Signs and symptoms",
  alsoAsked: ["C-PTSD symptoms", "Complex PTSD from childhood abuse"],
  q: "What is complex PTSD (C-PTSD)?",
  short: "C-PTSD is a recognised condition that can develop after long-lasting or repeated trauma, especially trauma you couldn't escape, like childhood abuse. It includes the symptoms of PTSD, plus deep effects on how you feel about yourself, manage emotions, and relate to others.",
  body: [
    "PTSD is often linked to a single frightening event. Complex PTSD comes from trauma that went on and on: months or years of abuse, neglect or fear, often from the very people who were supposed to keep you safe.",
    "As well as PTSD symptoms like flashbacks, nightmares, avoiding reminders and feeling constantly on alert, C-PTSD often brings big, hard-to-manage emotions (or feeling numb and shut down), a deep sense of being worthless, ashamed or a failure, and difficulty feeling close to people or trusting them.",
    "These aren't character flaws. They're the lasting effects of surviving something no child should have to. A survival response can make complete sense and still not be good for you now."
  ],
  tryThis: [
    "If this sounds familiar, write down the symptoms you recognise. It can help when you talk to a GP or a trauma-informed therapist."
  ],
  guide: "invisible-scars"
},
{
  id: "trauma-and-physical-health", s: "c", t: "Invisible scars", approved: true,
  q: "Can childhood trauma affect my physical health years later?",
  short: "Yes. Research consistently links childhood abuse and adversity with higher rates of physical health problems in adulthood. Your symptoms are real, and they're not \"all in your head\".",
  body: [
    "When a child lives with fear, their stress system is switched on again and again, for years. That long-term stress can affect the heart, the immune system, digestion, hormones, sleep and pain.",
    "Many survivors live with chronic conditions: fatigue, pain, gut problems, headaches, autoimmune conditions, or problems with the autonomic nervous system. Not every health problem is linked to trauma, and trauma isn't the only factor. But for many people, it's part of the picture.",
    "Knowing this matters. It means your body isn't failing you. It's still carrying the weight of what happened. And it means care that looks at both mind and body can help."
  ],
  tryThis: [
    "Always see a doctor about physical symptoms. If you feel able, tell them about your history. It can help them understand the full picture."
  ],
  guide: "invisible-scars"
},
{
  id: "dysregulated-nervous-system", s: "c", t: "Invisible scars", approved: true,
  seoTitle: "What is a dysregulated nervous system?",
  alsoAsked: ["Signs of a dysregulated nervous system"],
  q: "What does it mean to have a dysregulated nervous system?",
  short: "It means your body's stress system is out of balance: often stuck on high alert, swinging into shutdown, or jumping between the two, even when you're safe.",
  body: [
    "Your autonomic nervous system runs things you don't think about: heart rate, blood pressure, breathing, digestion, temperature. It also controls your stress responses: fight, flight, freeze and fawn.",
    "After years of childhood trauma, this system can lose its balance. You might notice a racing heart, dizziness, feeling too hot or too cold, gut problems, exhaustion, poor sleep, being easily startled, or feeling flat and far away.",
    "Your adult life is happening now, in the present. But parts of your nervous system may still be responding to the past. Getting out of danger doesn't automatically teach your nervous system that you're safe."
  ],
  tryThis: [
    "Try the quick body check. Unclench your jaw, take your tongue off the roof of your mouth, drop your shoulders, soften around your ears, and unclench your hands."
  ],
  guide: "invisible-scars"
},
{
  id: "trauma-and-pots", s: "c", t: "Invisible scars", approved: true,
  seoTitle: "Childhood trauma and POTS: is there a link?",
  alsoAsked: ["Can trauma cause POTS?"],
  q: "Is there a link between childhood trauma and conditions like POTS?",
  short: "Research is increasingly recognising a link between trauma and autonomic conditions like POTS, though it's still being understood. Trauma is one possible factor among several, and whatever the cause, the symptoms are real.",
  body: [
    "POTS (postural orthostatic tachycardia syndrome) is a condition of the autonomic nervous system. When you stand up, your heart rate rises much more than it should, which can cause dizziness, fainting, a racing heart, exhaustion, brain fog and more.",
    "Doctors are increasingly noticing POTS and other autonomic conditions in people with a history of trauma. One theory is that years of living on high alert can affect how the autonomic nervous system works. But research is still developing, and POTS can also follow infections, concussion, pregnancy or surgery. Not everyone with POTS has experienced trauma.",
    "Autonomic conditions can be hard to diagnose and hard to live with, especially when people can't see what you're dealing with. If you have symptoms, ask your GP about assessment. Diagnosis usually involves checking your heart rate lying down and standing."
  ],
  tryThis: [
    "Keep a simple symptom diary: what you felt, when, and what you were doing. It can make appointments easier and help you spot patterns."
  ],
  guide: "invisible-scars"
},
{
  id: "why-dont-people-understand", s: "c", t: "Invisible scars", approved: true,
  q: "Why don't people understand what I'm going through?",
  short: "Because so many of the effects of childhood trauma are invisible. People struggle to understand what they can't see, and that can leave you feeling disbelieved, judged and very alone.",
  body: [
    "You might look \"fine\" on the outside while dealing with exhaustion, pain, dizziness, flashbacks, anxiety or shutdown on the inside. People may say \"you look well\", \"everyone gets tired\", or \"just put the past behind you\". Even some professionals may not join the dots.",
    "Not being believed can feel painfully familiar for survivors, who were often not believed as children either. It can stir up old feelings of being unseen or \"too much\".",
    "Your experience is real, whether or not anyone else can see it. You don't need anyone's permission to take it seriously."
  ],
  tryThis: [
    "Write one or two sentences you could use to explain what you live with, like: \"I have a condition that affects my nervous system. Some days I need to rest, even if I look okay.\""
  ],
  guide: "invisible-scars"
},
{
  id: "talking-to-doctor-about-trauma", s: "c", t: "Invisible scars", approved: true,
  q: "How do I talk to my doctor about trauma and my symptoms?",
  short: "Prepare beforehand, bring notes, and share only what you're comfortable with. You don't have to tell your whole story to get the right care.",
  body: [
    "Medical appointments can be hard for survivors: feeling rushed, not believed, or being examined can all bring back old feelings.",
    "Before the appointment, write down your main symptoms, when they started, how they affect your daily life, and your questions. Bring your symptom diary if you have one. You might say: \"I had a very difficult childhood, and I think it may affect my health. I'd like that to be taken into account.\"",
    "You can ask for a longer appointment, bring someone with you, ask for things to be explained, or ask for a chaperone. If you feel dismissed, you're allowed to ask for a second opinion."
  ],
  tryThis: [
    "Write your top three symptoms and your top question on your phone, ready for your next appointment."
  ],
  guide: "invisible-scars"
},
{
  id: "why-cant-i-remember", s: "c", t: "How it affects you", approved: true,
  q: "Why can't I remember much of my childhood?",
  short: "Gaps in memory are common for survivors. The mind can protect itself by not storing or not recalling overwhelming experiences in the usual way.",
  body: [
    "Under extreme stress, the brain may store memories in fragments, as feelings, images, smells or body sensations, rather than as a clear story. Some people remember a lot, some very little, and many remember pieces.",
    "You don't need full memories to know something wasn't right, and you don't need to force memories to heal. Your present-day feelings and patterns are valid information.",
    "If memories do surface, it can be unsettling. It's best to work through them with a trained professional, at a pace that feels manageable."
  ],
  tryThis: [
    "Don't try to dig for memories alone. Focus on feeling safe first."
  ],
  guide: "calm-body"
},
{
  id: "trauma-in-the-body", s: "c", t: "Body and mind", approved: true,
  q: "How does childhood trauma affect the body?",
  short: "Trauma lives in your nervous system as well as your thoughts. It can show up as tension, exhaustion, gut problems, headaches, poor sleep, or always feeling on alert.",
  body: [
    "When a child lives with fear, their body's alarm system is switched on again and again. Over time it can get stuck on \"high alert\", or swing into shutting down. As an adult this can feel like jumpiness, tight muscles, a racing heart, or flatness and fatigue.",
    "Many survivors live with long-term physical symptoms such as digestive issues, chronic pain, headaches or disrupted sleep. Always see a doctor about physical symptoms. And know that the link between stress and the body is real, not \"all in your head\".",
    "Getting out of danger doesn\'t automatically teach your nervous system that you\'re safe. Being safe and feeling safe are not the same thing. Your body may need time, and gentle practice, to catch up with what your mind already knows.",
    "Gentle body-based practices like slow breathing, movement, stretching and time in nature can help teach your nervous system that it's safe now."
  ],
  tryThis: [
    "Try breathing in for 4 counts and out for 6, for two minutes."
  ],
  guide: "calm-body"
},
{
  id: "always-on-edge", s: "c", t: "Body and mind", approved: true,
  seoTitle: "Why am I always on edge? Hypervigilance explained",
  alsoAsked: ["Hypervigilance from childhood trauma"],
  q: "Why am I always on edge, even when nothing is wrong?",
  short: "That's hypervigilance. You learned to scan for danger because you needed to. Your body hasn't yet learned that you're safe now.",
  body: [
    "If you grew up watching for moods, footsteps or tone of voice, your brain became very good at spotting threat. That skill doesn't switch off just because you've grown up.",
    "Your adult life is happening now, in the present. But parts of your nervous system may still be responding to the past, as if it were still happening. Getting out of danger doesn\'t automatically teach your nervous system that you\'re safe. Being safe and feeling safe are not the same thing. Your body may need time, and gentle practice, to catch up with what your mind already knows.",
    "You might startle easily, struggle to relax, need to sit facing the door, or feel uneasy when things are calm, as if calm means something bad is coming.",
    "This can ease with practice and support. The aim isn't to stop noticing things, but to help your body tell the difference between then and now."
  ],
  tryThis: [
    "When you feel on edge, say to yourself: \"That was then. This is now. Right now I am...\" and describe where you are."
  ],
  guide: "calm-body"
},
{
  id: "people-pleasing-fawning", s: "c", t: "Understanding your feelings", approved: true,
  seoTitle: "Why do I always put others first? People-pleasing and the fawn response",
  alsoAsked: ["What is the fawn response?", "Why am I a people pleaser?"],
  q: "Why do I always put everyone else first?",
  short: "People-pleasing, sometimes called fawning, is often a survival response. As a child, keeping others happy may have been the safest thing you could do.",
  body: [
    "We usually hear about fight, flight and freeze. Fawning is another response: calming the threat by pleasing, agreeing or making yourself useful.",
    "As an adult it can look like struggling to say no, apologising for everything, not knowing what you want, or feeling responsible for other people's feelings.",
    "A survival behaviour can make complete sense and still not be good for you now. It helped you get through childhood, but as an adult it may be holding you back. Both things can be true.",
    "Changing this starts small. Each time you notice a need of your own and honour it, you teach yourself that your needs matter too."
  ],
  tryThis: [
    "Before saying yes, pause and say: \"Let me get back to you.\""
  ],
  guide: "feelings-map"
},
{
  id: "assessing-my-feelings", s: "c", t: "Understanding your feelings", approved: true,
  q: "How do I understand and make sense of my own feelings?",
  short: "Start by noticing and naming feelings without judging them. Many survivors were taught their feelings were wrong or dangerous, so this is a skill you're learning, not something you've failed at.",
  body: [
    "If showing emotion wasn't safe at home, you may have learned to push feelings down. As an adult, emotions might feel confusing, overwhelming or absent.",
    "A simple method is to check in with three questions: Where do I feel this in my body? What word comes closest? What might this feeling be telling me I need?",
    "Feelings carry information. Anger often points to a boundary being crossed. Sadness to a loss. Fear to a need for safety. You don't have to act on every feeling, but you can listen to it."
  ],
  tryThis: [
    "Use a feelings list or wheel to find words beyond \"fine\", \"bad\" or \"stressed\"."
  ],
  guide: "feelings-map"
},
{
  id: "anger-at-my-abuser", s: "c", t: "Understanding your feelings", approved: true,
  q: "Is it normal to feel so angry, or to feel nothing at all?",
  short: "Yes, both are normal. Anger can be a healthy sign that part of you knows you deserved better. Numbness is often the mind protecting you from too much at once.",
  body: [
    "Survivors may swing between rage, grief, guilt and numbness, sometimes in the same day. There's no right way to feel about what happened.",
    "Anger is often a protective feeling. The aim isn't to get rid of it, but to express it safely: writing, physical exercise, or talking with someone who can hold it. And whatever you feel, remember: what happened to you was not your fault.",
    "Feeling nothing can be confusing, but it isn't coldness. Feelings often return gradually as you start to feel safer.",
    "If your feelings ever become overwhelming or frightening, reach out to a support line or a counsellor. You don't have to hold them alone."
  ],
  tryThis: [
    "Write an unsent letter to the person who hurt you. Say everything."
  ],
  guide: "feelings-map"
},
{
  id: "abuser-still-in-my-life", s: "c", t: "When the abuser is still in your life", approved: true,
  q: "How do I cope when the person who abused me is still in my life?",
  short: "You have more choice than you may feel you do. You can decide how much contact to have, on what terms, and you can protect yourself during contact.",
  body: [
    "Many survivors still see an abusive parent, sibling or relative at family events or in caring roles. Contact can stir up old fear and make you feel young and powerless again.",
    "Options range from full contact with clear boundaries, to reduced or structured contact, to no contact. None of these is \"right\" for everyone. What matters is what keeps you safest and most yourself.",
    "If you choose contact, plan for it: who else will be there, how long you'll stay, how you'll leave, and who you'll talk to afterwards."
  ],
  tryThis: [
    "Before contact, decide one boundary you'll hold, for example leaving if a certain topic comes up."
  ],
  guide: "contact"
},
{
  id: "should-i-confront", s: "c", t: "When the abuser is still in your life", approved: true, book: true,
  q: "Should I confront my abuser?",
  short: "Only if it's safe and you're doing it for yourself, not to get a particular reaction. Many abusers deny, minimise or blame. Healing doesn't depend on their response.",
  body: [
    "Some survivors find speaking up empowering. Others find it re-traumatising, especially when met with denial. Both outcomes are possible, so it helps to be clear about why you want to do it.",
    "Ask yourself: What do I hope will happen? How will I cope if they deny it? Do I have support around me? Is there any risk to my safety?",
    "Alternatives include writing a letter you don't send, speaking to an empty chair in counselling, or telling your story to someone who believes you.",
    "If you're thinking about reporting the abuse to the police, survivor organisations can explain the process and support you through it."
  ],
  tryThis: [
    "Talk it through with a counsellor first."
  ],
  safety: true, guide: "contact"
},
{
  id: "inner-child-healing", s: "c", t: "Healing", approved: true, member: true,
  q: "What is inner child work, and how do I start?",
  short: "Inner child work means offering the younger you the care, safety and understanding they didn't get. It can be gentle and powerful.",
  inside: [
    "What inner child work is (and what it isn't)",
    "Three gentle starter exercises",
    "Writing letters to and from your younger self",
    "How to stay grounded if it brings up strong feelings",
    "When to do this work with a professional"
  ],
  guide: "feelings-map"
},
{
  id: "will-i-ever-feel-normal", s: "c", t: "Healing", approved: true, member: true,
  q: "Will I ever feel normal?",
  short: "Many survivors go on to feel calmer, more connected and more themselves. Healing rarely means forgetting. It means the past has less power over today.",
  inside: [
    "What recovery actually looks like, stage by stage",
    "Signs you're healing that are easy to miss",
    "Dealing with setbacks and anniversaries",
    "Building a life that feels safe and your own"
  ],
  guide: "calm-body"
},

/* ---------------- KEEPING CHILDREN SAFE ---------------- */
{
  id: "signs-a-child-is-being-abused", s: "k", t: "Signs to look for", approved: true,
  seoTitle: "Signs a child is being abused: what to look for",
  alsoAsked: ["How can I tell if a child is being abused?", "Signs of child abuse"],
  q: "What are the signs that a child might be being abused?",
  short: "There's rarely one clear sign. Look for changes: in behaviour, mood, sleep, eating, school, or how a child reacts to a particular person or place. A pattern matters more than any single thing.",
  body: ["Every child is different, and many of these signs can have other causes, such as bullying, illness or a change at home. That's why it helps to notice patterns over time, rather than jumping to conclusions from one moment.",
    "Changes in behaviour can include becoming withdrawn, anxious or clingy, sudden anger or aggression, going back to younger behaviour such as bedwetting or thumb-sucking, trouble sleeping, nightmares, or changes in eating.",
    "Physical signs can include injuries that aren't explained, or explanations that don't fit, and a child who often seems hungry, unwashed or unwell without care.",
    "Watch, too, for a child who seems frightened of a particular adult or place, doesn't want to go home or be left with someone, has new gifts or money they can't explain, or shows knowledge about adult behaviour that isn't right for their age.",
    "You don't need to be certain to act. If something feels wrong, trust that feeling and talk to someone who can help you decide what to do."],
  tryThis: ["Start a private note of what you notice, with dates: what happened, what the child said or did, and anything that worried you. Keep it somewhere only you can see. It will help you, and anyone you speak to, see the pattern."],
  safety: true, guide: "children-safe"
},
{
  id: "what-does-grooming-look-like", s: "k", t: "Signs to look for", approved: true,
  seoTitle: "What does grooming look like? Signs an adult may be grooming a child",
  alsoAsked: ["Signs of child grooming", "How do abusers groom children and families?"],
  q: "What does grooming look like?",
  short: "Grooming is when someone builds trust with a child, and often with their family, so they can abuse them and keep it hidden. It usually looks like kindness at first.",
  body: ["Grooming happens slowly, which is why it's so hard to spot. The person is often someone the family knows and likes: a relative, a family friend, a coach, a neighbour, or someone online.",
    "Warning signs can include an adult who gives one child special attention or gifts, looks for reasons to be alone with them, offers to babysit or give lifts a lot, or treats the child as older than they are.",
    "Secrets are often part of it. The child may be told \"this is just between us\", or made to feel special, chosen or responsible. Later, they may be made to feel they'll be in trouble, or that no one will believe them.",
    "Groomers often win over the adults too, so that the family trusts them, and so that if the child does speak up, it's hard to believe. If you've been fooled, that isn't your failure. It's how grooming is designed to work.",
    "Online grooming follows the same pattern, through games, apps and messages, often with someone pretending to be younger."],
  tryThis: ["Make \"no secrets from me, only surprises\" a family rule for every adult, not just for strangers. Then notice anyone who pushes back against it."],
  safety: false, guide: "children-safe"
},
{
  id: "what-children-dont-say", s: "k", t: "What children don't say", approved: true,
  seoTitle: "How children show abuse without words",
  alsoAsked: ["What is my child trying to tell me?", "How do children show they are being hurt?"],
  q: "What might a child be telling me without words?",
  short: "Children often show what they can't say. Changes in play, drawings, sleep, body, or how they react to certain people can be their way of telling you something is wrong.",
  body: ["Young children may not have the words, and older children may have been told to keep quiet, or feel ashamed or afraid. So the message often comes out in other ways.",
    "It might be in their play or drawings, acting out things they've seen or experienced. It might be in their body: tummy aches, headaches, or tiredness with no clear cause. It might be in sleep, with nightmares or fear of the dark or of bedtime.",
    "It might be in their reactions: going quiet or freezing around one person, getting upset before certain visits, not wanting to be changed or bathed by someone, or suddenly hiding their body.",
    "And sometimes it comes as a small test. A child may say something half-way, like \"I don't like it at Uncle's\" or \"Do you have to keep a secret if you promised?\", to see how you react before saying more.",
    "How you respond to those small moments matters. Calm interest, not alarm, shows a child it's safe to say more."],
  tryThis: ["When a child says something half-way, stay calm and curious. Try: \"Thank you for telling me. Can you tell me a bit more about that?\" Then listen, without guessing or putting words in their mouth."],
  safety: false, guide: "children-safe"
},
{
  id: "why-children-dont-tell", s: "k", t: "What children don't say", approved: true,
  seoTitle: "Why don't children tell anyone they are being abused?",
  alsoAsked: ["Why didn't my child tell me?", "Why do abused children stay silent?"],
  q: "Why don't children tell anyone?",
  short: "Most children don't tell, or tell years later. They may be afraid, ashamed, confused, told it's a secret, or trying to protect someone they love. It's never because they didn't want help.",
  body: ["Many children don't know that what's happening is wrong, especially if it started when they were very young, or the person is someone they love and trust.",
    "Others know it's wrong but are frightened: of being blamed, of not being believed, of getting the person in trouble, or of threats that have been made to them.",
    "Many are told that if they tell, the family will break up, someone will go to prison, or a parent will be hurt or leave. The child is made to feel responsible for whatever happens next. That is a heavy weight no child should carry, and it keeps a great many children silent.",
    "Shame keeps many children quiet. Abusers often make a child feel responsible, or that they \"let it happen\". Children also pick up on whether the adults around them can cope with hard things.",
    "Some children do try to tell, in small or unclear ways, and stop if the first try isn't noticed or goes badly.",
    "If you're an adult who never told, or told and wasn't believed, please hear this: what happened to you wasn't your fault, and staying silent was a way of surviving."],
  tryThis: ["Tell children often, and before anything is wrong: \"You can tell me anything, even if someone said it's a secret, and even if you think you'll be in trouble. I'll always want to know.\""],
  safety: false, guide: "children-safe"
},
{
  id: "talking-to-a-child-you-are-worried-about", s: "k", t: "Talking with a child", approved: true,
  seoTitle: "How to talk to a child you're worried about",
  alsoAsked: ["How do I ask a child if they are being abused?", "How to start a conversation with a child about abuse"],
  q: "How do I talk to a child I'm worried about?",
  short: "Choose a calm, private, everyday moment, ask open questions, and listen far more than you talk. Your aim is to make it safe for them to share, not to get answers.",
  body: ["Children often talk most easily side by side rather than face to face: in the car, on a walk, while drawing or cooking together. It feels less like being questioned.",
    "Start gently and openly. \"You've seemed a bit sad lately. Is anything worrying you?\" or \"How are things at your dad's?\" leave room for them to choose what to say.",
    "Try not to ask leading questions, such as \"Did Uncle touch you?\" They can frighten a child, and if this ever goes further, leading questions can make what the child says harder to use.",
    "Keep your face and voice as calm as you can, even if you feel shocked. Children watch closely, and if they see you upset, they may stop talking to protect you.",
    "If they don't want to talk, that's okay. Let them know the door is always open, and try again another day. Pressure tends to close children up."],
  tryThis: ["Plan one calm moment this week, side by side, and use one open question: \"Is there anything that's been on your mind?\" Then just listen."],
  safety: false, guide: "children-safe"
},
{
  id: "if-a-child-tells-you", s: "k", t: "If a child tells you", approved: true,
  seoTitle: "What to do if a child tells you they are being abused",
  alsoAsked: ["My child told me they were abused, what do I do?", "What to say when a child discloses abuse"],
  q: "What should I do if a child tells me they're being abused?",
  short: "Stay calm, listen, believe them, and tell them they've done the right thing. Don't promise to keep it a secret. Then get help: call the police if they're in danger now, or speak to the NSPCC or children's services.",
  body: ["How you respond in this moment matters enormously. A child who is believed and comforted the first time they tell is far more likely to keep talking, and to heal.",
    "Let them talk in their own words. Don't push for details or ask lots of questions; that's for the professionals. Your job is to listen and to make them feel safe.",
    "Tell them clearly: \"I believe you. You've done the right thing telling me. This is not your fault.\"",
    "Don't promise to keep it secret, even if they ask. Be honest and gentle: \"I can't keep this a secret, because I need to help keep you safe. I'll only tell people who can help.\"",
    "Don't confront the person they've named. It can put the child, and you, at greater risk, and can make it harder for the police and social workers to protect them.",
    "Write down what they said, in their words, as soon as you can, with the date and time. Then get help the same day."],
  tryThis: ["If the child is in danger right now, call 999 in the UK or 911 in the US.",
    "In the UK, call the NSPCC Helpline on 0808 800 5000, contact your local council's children's services, or call 101 for the police if it isn't an emergency. In the US, call Childhelp on 1-800-422-4453.",
    "Write down exactly what the child said, in their own words, with the date and time.",
    "Keep the child close and safe, and don't let them be alone with the person they've named.",
    "Look after yourself too. Hearing this is a shock, and you deserve support as well."],
  safety: true, guide: "children-safe"
},
{
  id: "worried-but-not-sure", s: "k", t: "If a child tells you", approved: true,
  seoTitle: "Worried about a child but not sure? What to do next",
  alsoAsked: ["What if I report abuse and I'm wrong?", "Should I report my concerns about a child?"],
  q: "What if I'm worried but I'm not sure?",
  short: "You don't need proof to ask for advice. In the UK, the NSPCC Helpline (0808 800 5000) talks to anyone worried about a child, and you can contact them without giving your name.",
  body: ["Many people hold back because they're afraid of being wrong, of causing trouble, or of upsetting a family they know. Those feelings are natural.",
    "But you don't have to decide on your own whether abuse is happening. That's what child protection professionals are for. Sharing a worry is not an accusation; it's asking someone with experience to look.",
    "If you stay quiet and you were right, a child may go on being hurt. If you speak up and you were wrong, a family may have a difficult conversation. Children can't protect themselves; they need the adults around them to notice.",
    "If you work with children, for example in a school, club or nursery, tell your safeguarding lead as well."],
  tryThis: ["Write down what's worrying you, with dates, then call the NSPCC Helpline on 0808 800 5000 or use the NSPCC's online form, and talk it through. In the US, call Childhelp on 1-800-422-4453."],
  safety: true, guide: "children-safe"
},
{
  id: "teaching-body-safety", s: "k", t: "Teaching body safety", approved: true,
  seoTitle: "How to teach your child body safety",
  alsoAsked: ["How do I talk to my child about private parts?", "What is the NSPCC PANTS rule?"],
  q: "How do I teach my child about body safety?",
  short: "Little and often, calmly, in everyday moments. Children need to know their body belongs to them, which parts are private, that they can say no, and that they should always tell you if something worries them.",
  body: ["Body safety doesn't have to be one big, scary talk. It works best as small, matter-of-fact conversations from a young age, at bath time, getting dressed, or while reading a story.",
    "Use the proper names for body parts, including private parts. It helps children speak clearly if something happens, and it tells them these parts aren't shameful or secret.",
    "Teach that the parts covered by underwear are private. No one should ask to see or touch them, or ask the child to see or touch theirs. Sometimes a doctor, nurse or parent may need to help, but they should explain why and ask first.",
    "Teach that their body belongs to them, that they can say no, and that they will never be in trouble for telling you something, even if someone told them to keep it secret.",
    "In the UK, the NSPCC's free \"Talk PANTS\" resources, including a children's song with a friendly dinosaur, make this easy and fun. You'll find them at nspcc.org.uk/pants."],
  tryThis: ["At bath time or bedtime this week, ask: \"Whose body is this?\" and let them answer \"Mine!\" It's a small, cheerful way to start."],
  safety: false, guide: "children-safe"
},
{
  id: "secrets-and-surprises", s: "k", t: "Teaching body safety", approved: true,
  seoTitle: "Secrets and surprises: teaching children the difference",
  alsoAsked: ["How do I teach my child about good and bad secrets?"],
  q: "How do I teach the difference between secrets and surprises?",
  short: "A surprise is fun, is for a short time, and everyone finds out soon, like a birthday present. A secret is kept from others, sometimes forever, and can make you feel worried. Children should never keep secrets from you.",
  body: ["Abuse depends on secrecy, so this is one of the most protective things you can teach.",
    "Explain it simply. Surprises make people happy and end soon: \"We're not telling Grandma about her cake until her birthday.\" Secrets are meant to be kept and can feel uncomfortable, scary or confusing.",
    "Make it a family rule that adults should never ask a child to keep a secret from their parents or carers. If anyone does, that's something to tell you about straight away, and they won't be in trouble.",
    "Model it yourself. Use the word \"surprise\" for fun things, and avoid saying \"it's our little secret\", even playfully."],
  tryThis: ["Play a quick \"secret or surprise?\" game in the car or at tea: \"A present for Dad?\" \"Someone says don't tell Mum they hurt you?\" Let your child decide, and praise them for telling."],
  safety: false, guide: "children-safe"
},
{
  id: "teaching-children-they-can-say-no", s: "k", t: "Boundaries and saying no", approved: true,
  seoTitle: "How to teach children boundaries and that they can say no",
  alsoAsked: ["Should I make my child hug relatives?", "Teaching children consent"],
  q: "How do I teach my child they're allowed to say no?",
  short: "By respecting their no at home. If a child learns that their no is listened to with tickling, hugs and kisses, they learn their body is theirs and that their feelings count.",
  body: ["Children learn boundaries mostly from what happens to them, not from what we tell them.",
    "Try not to make children hug or kiss relatives or friends. A wave, a high five, or just saying hello is fine. This teaches that affection is always their choice.",
    "Stop tickling or rough play when they say stop, even if they're laughing. It shows them that \"stop\" works.",
    "Teach them to notice their \"uh-oh\" feeling, the tummy or tight feeling that something isn't right, and that it's always okay to listen to it, leave, and tell a grown-up.",
    "Let them practise saying no out loud, firmly and without having to be polite: \"No. Stop. I don't like that.\" Children are often taught to be good and obedient to adults. They also need permission not to be."],
  tryThis: ["Next time a relative asks for a hug, offer your child another way out loud: \"Would you like to give Auntie a high five or a wave?\" And back them up, whatever they choose."],
  safety: false, guide: "children-safe"
},
{
  id: "safe-adults", s: "k", t: "Boundaries and saying no", approved: true,
  seoTitle: "Helping your child know their safe adults",
  alsoAsked: ["Who should my child talk to if something is wrong?"],
  q: "How do I help my child know who their safe adults are?",
  short: "Help your child choose a few trusted grown-ups they could tell if something was wrong, both at home and outside it, and remind them to keep telling until someone helps.",
  body: ["Children are often hurt by someone close to them. That's why it helps for them to have more than one safe adult, including some outside the family, such as a teacher, a grandparent or a family friend.",
    "Let your child choose. Ask, \"Who are the grown-ups you feel safe with and could talk to?\" and talk about why.",
    "Teach them to keep telling. If the first person doesn't listen or doesn't help, they should tell another, and another, until someone does.",
    "Older children can also be told about Childline (0800 1111 in the UK), which is free, confidential and open to children about anything that worries them."],
  tryThis: ["Draw around your child's hand and, on each finger, write or draw one safe adult they choose. Stick it somewhere they'll see it."],
  safety: false, guide: "children-safe"
},
{
  id: "protecting-children-as-a-survivor", s: "k", t: "If you're a survivor too", approved: true, book: true,
  seoTitle: "I was abused as a child. How do I protect my own children?",
  alsoAsked: ["Parenting after childhood abuse", "How do I stop my trauma affecting my children?"],
  q: "I was abused as a child. How do I protect my children without passing on my fear?",
  short: "Your experience can make you a deeply protective parent. The aim is to keep your children safe from real risks while healing your own fear, so they grow up feeling safe, not frightened.",
  body: ["Many survivors are fiercely aware of risks other parents miss. That awareness is a gift to your children. It's also natural for parenting to stir up your own memories, especially when your child reaches the age you were when it happened.",
    "Getting out of danger doesn't automatically teach your nervous system that you're safe. So you may feel fear in your body even when your children are safe. That doesn't mean something is wrong; it means part of you is still responding to your past.",
    "Children pick up on our fear, but they also learn from how we handle it. You can teach body safety calmly, as ordinary family rules, without needing to share your own story with them.",
    "It may help to have someone to talk to about your own past, so your children's safety plans come from a calm place rather than from old panic. What happened to you wasn't your fault, and you deserve support too.",
    "If someone who abused you is still around your family, you're allowed to keep your children away from them, whatever anyone else thinks."],
  tryThis: ["When fear rises about your child, pause and ask yourself: \"Is this a risk happening now, or is it my past?\" If it's now, act. If it's the past, breathe, ground yourself, and come back to the present before you decide."],
  safety: false, guide: "children-safe"
},

];

/* ---------------- PAID GUIDES (PDFs) ----------------
   price: what you'll charge. These are PLACEHOLDERS.
   pwyc: true = pay what you can.  soon: true = shows 'Coming soon' (remove when ready to sell).
   inside: short list shown as a teaser under answers
   includes: the full 'What you get' list on the guide's own page
   tags, forWho: labels and who it's for
   Pictures for each guide are in the covers folder (id-cover, id-p1, id-p2)
   buyUrl: paste your shop link here (Payhip, Gumroad, Stripe link...)
*/
window.GUIDES = [
  { id: "safe-exit", s: "n", title: "The safe exit plan", type: "Workbook · 16 pages", price: "Pay what you can", pwyc: true,
    blurb: "A step-by-step planner for leaving safely: documents, money, tech safety, where to go and what to say.", inside: ["A fill-in safety plan, with a one-page summary to photograph", "Documents and essentials checklist", "Phone, tracking and online safety checks", "Planning for money, children and pets", "Your plan for the day you leave, and the weeks after"],
    tags: ["Fill-in workbook", "Checklists", "Printable PDF"], forWho: "For anyone thinking about leaving an abusive relationship, now or one day.",
    includes: ["A 10-part fill-in safety plan you work through at your own pace", "Incident log, and a \"Is it getting worse?\" danger-sign checklist", "A letter to your future self, for the days doubt creeps in", "Support circle planner and code word page", "Documents and essentials checklist (two full lists)", "Money planner for your first month", "Phone, tracking and online safety checklist", "Children and pets planning pages", "Leaving-day plan and checklist", "After-you-leave contact plan and legal protection guide", "Looking after yourself: grounding steps and reflection pages", "Your whole plan on one page, ready to photograph", "UK, US and worldwide helplines"],
    buyUrl: "https://payhip.com/b/GB2El" },
  { id: "trauma-bond", s: "n", title: "Breaking the trauma bond", type: "Workbook · 18 pages", price: "£12",
    blurb: "See the bond clearly, understand why it's so hard to leave, and gently loosen the pull.",
    inside: ["The trauma bond cycle, explained","The \"Why do I love them?\" exercise","A crumbs log and a cycle tracker","A plan for when the pull comes"],
    tags: ["Workbook","Exercises","Trackers"], forWho: "For anyone who loves someone who hurts them, and can't explain why they stay.",
    includes: ["What a trauma bond is, and why it feels like love","The cycle: love-bombing, devaluing, hurt and crumbs, with a diagram","Why it's so hard to see from the inside","The \"Why do I love them?\" exercise, with now, then, hope and need","What healthy love sounds like, compared with a trauma bond","A signs-of-a-trauma-bond checklist","The crumbs log: what came before each kind moment","My cycle: describe each stage in your own relationship","Seven steps to loosen the bond","My reality list, to read when the crumbs come","A plan for when the pull comes","Withdrawal, and looking after your body","If you go back: no shame, and what to keep hold of","A letter to the part of you that still loves them","Helplines"],
    buyUrl: "https://payhip.com/b/kwrUc" },
  { id: "grey-rock", s: "n", title: "Grey rock and boundary scripts", type: "Phrasebook · 60+ scripts · 15 pages", price: "£9",
    blurb: "Calm, ready-made replies for goading, guilt-trips, co-parenting messages and family pressure.", inside: ["60+ calm replies for goading, guilt-trips and accusations", "Grey rock message templates for co-parenting", "Scripts for family pressure and flying monkeys", "How to hold a boundary when they push back"],
    tags: ["Phrasebook", "Templates", "Fill-in pages"], forWho: "For anyone dealing with a narcissistic partner, ex, parent or relative they can't fully avoid.",
    includes: ["67 calm, ready-made replies, sorted by situation", "Replies for goading, guilt-trips, blame and twisting the truth", "An \"instead of this, try this\" table", "8 co-parenting message templates", "Scripts for family pressure and flying monkeys", "How to hold a boundary when they push back, step by step", "A 60-second reset for when your mind goes blank", "Practice table for your own situations", "After-contact care and reflection pages", "A \"My top five phrases\" card to photograph for your phone"],
    buyUrl: "https://payhip.com/b/ZB9tN" },
  { id: "is-it-me", s: "n", title: "Is it me? Seeing the pattern", type: "Reflective journal · 30 prompts · 19 pages", price: "£9",
    blurb: "Gentle prompts and checklists to help you see your relationship clearly and trust what you notice.", inside: ["30 reflective prompts", "Checklists to see the pattern clearly", "A two-week incident and feelings tracker", "Exercises to rebuild trust in what you notice"],
    tags: ["Reflective journal", "Checklists", "Tracker"], forWho: "For anyone who keeps asking \"Is it me?\" and wants to see their relationship clearly.",
    includes: ["Why \"Is it me?\" is so hard to answer, explained gently", "Checklist: how the relationship works", "Checklist: how I've changed", "A two-week tracker: what happened, how I felt, where I felt it", "A guide to reading your tracker back", "30 journal prompts in four parts, with space to write", "Five small practices to rebuild trust in what you notice", "Next-steps page, and helplines"],
    buyUrl: "https://payhip.com/b/hwQ2P" },
  { id: "family", s: "n", title: "Surviving the narcissistic family", type: "Guide · 17 pages", price: "£12",
    blurb: "Holidays, visits, siblings, flying monkeys and deciding how much contact is right for you.", inside: ["Planning visits, holidays and family events", "Deciding how much contact is right for you", "Handling siblings and flying monkeys", "Scripts for setting limits with a parent"],
    tags: ["Guide", "Worksheets", "Scripts"], forWho: "For adult children and siblings living with, or around, a narcissistic family.",
    includes: ["How narcissistic families work: the roles and the unspoken rules", "Why you feel like a child again, with reflection pages", "The contact range, from full contact to no contact", "A contact worksheet: what it gives me, what it costs me", "Visit planner: before, during and after", "Fill-in visit plan", "Holidays, weddings, funerals and ageing parents", "Siblings and triangulation", "Scripts for flying monkeys and for setting limits with a parent", "What to say when they cry, rage, go silent or threaten you", "Protecting your children from a narcissistic grandparent", "Grieving the family you needed"],
    buyUrl: "https://payhip.com/b/zfxKu" },
  { id: "rebuilding", s: "n", title: "Rebuilding after leaving", type: "30-day journal · 24 pages", price: "£12",
    blurb: "Daily pages for the first month after leaving: cravings, doubt, self-trust and small wins.", inside: ["30 days of short journal pages", "What to do when you miss them", "Handling contact attempts and hoovering", "Small daily steps to rebuild self-trust"],
    tags: ["30-day journal", "Daily pages", "Toolkit"], forWho: "For the first month after leaving, when everything feels raw.",
    includes: ["What the first month can feel like, and why", "Toolkit: what to do when you miss them", "Toolkit: when they try to pull you back, with a contact plan", "30 daily pages, each with a check-in, a question, one small step and one kind thing", "A month that builds: safety, feelings, your voice, looking forward", "A \"looking back on 30 days\" reflection", "Helplines"],
    buyUrl: "https://payhip.com/b/QCBzS" },
  { id: "invisible-scars", s: "c", title: "Invisible scars", type: "Workbook · 18 pages", price: "£12",
    blurb: "Living with C-PTSD, a dysregulated nervous system and physical symptoms nobody can see, and how to be heard.",
    inside: ["C-PTSD explained, with a checklist","A body and symptom diary","An appointment planner, with words to be heard","Pacing your energy on good and bad days"],
    tags: ["Workbook","Diary","Scripts"], forWho: "For survivors living with the hidden effects of childhood trauma on mind and body.",
    includes: ["The invisible effects of childhood trauma: mind, body and relationships","Complex PTSD explained, simply","A \"what I recognise\" checklist to take to a GP or therapist","Your nervous system and your body, including autonomic conditions such as POTS","A seven-day body diary, to spot patterns and inform doctors","Being heard by doctors: before, during and after an appointment","An appointment planner","Words for raising your history, and for when you feel dismissed","Words for explaining your condition to family, friends and work","A fill-in letter to explain what you live with","Pacing your energy, with an energy budget","A good day and bad day plan","Being kind to yourself","Finding support that understands","Helplines"],
    buyUrl: "https://payhip.com/b/70jf5" },
  { id: "calm-body", s: "c", title: "Calm in your body", type: "Nervous system toolkit · 16 pages", price: "£12",
    blurb: "Grounding, breathing and settling practices for hypervigilance, panic and shutdown.", inside: ["10 grounding and breathing practices", "A plan for panic, overwhelm and shutdown", "Understanding hypervigilance", "A daily nervous system check-in sheet"],
    tags: ["Toolkit", "Practices", "Daily check-in"], forWho: "For survivors whose body still feels on guard, panicky or shut down.",
    includes: ["The window of tolerance, explained simply", "Understanding hypervigilance, with a signs checklist", "\"Getting to know your signs\" fill-in pages", "10 grounding and breathing practices, step by step", "The quick body check: jaw, tongue, shoulders, ears, hands", "A plan for panic", "A plan for shutdown and numbness", "My personal calm plan, to photograph", "Everyday habits that widen your window", "A two-week morning and evening check-in", "When to get more support"],
    buyUrl: "https://payhip.com/b/0JDwx" },
  { id: "feelings-map", s: "c", title: "Your feelings map", type: "Worksheets · 16 pages", price: "£7",
    blurb: "Name, understand and assess your feelings, with a feelings wheel and daily check-in sheets.", inside: ["A feelings wheel to print", "Daily check-in sheets", "Worksheets for anger, guilt and numbness", "How to tell what a feeling needs"],
    tags: ["Worksheets", "Feelings wheel", "Check-ins"], forWho: "For survivors who find feelings confusing, overwhelming or hard to feel at all.",
    includes: ["A full-page feelings wheel to print", "\"Where do I feel it?\" body map", "What each feeling may need: a simple guide", "Worksheet: working with anger, including an unsent letter", "Worksheet: is this guilt mine?", "Worksheet: understanding shame", "Worksheet: when I feel nothing", "Worksheet: how old do I feel?", "Two weekly feelings check-in sheets", "What to do when feelings feel too big"],
    buyUrl: "https://payhip.com/b/m8cij" },
  { id: "contact", s: "c", title: "Contact, less contact or no contact?", type: "Decision workbook · 16 pages", price: "£12",
    blurb: "Weigh your options about an abuser who's still in your life, and plan boundaries you can hold.", inside: ["Weighing up full, reduced or no contact", "Planning boundaries you can hold", "Preparing for, and recovering from, visits", "Thinking through confrontation safely"],
    tags: ["Decision workbook", "Worksheets", "Scripts"], forWho: "For adult survivors whose abuser is still part of their life.",
    includes: ["Where you are now: a rating and reflection page", "Your four options, with what each may give and cost", "A \"weighing it up\" table", "What matters most to me, and my non-negotiables", "Gentle answers to the most common worries", "Boundaries you can hold: \"If you…, I will…\" planner", "Wording for reducing contact, or stepping back", "Visit plan, and after-visit care", "Thinking through confrontation, with a worksheet", "\"Whatever you choose\" decision page"],
    buyUrl: "https://payhip.com/b/PULBp" },
  { id: "children-safe", s: "k", title: "Keeping Children Safe", type: "Workbook · 17 pages", price: "£9",
    blurb: "Spot the signs, talk with children, know what to do if a child tells you, and teach body safety at home.", inside: ["A signs checklist and private log", "Conversation starters by age", "What to say if a child tells you", "Body safety and boundaries activities"],
    tags: ["Workbook", "Checklists", "Activities"], forWho: "For parents, grandparents, carers and anyone who cares for children.",
    includes: ["Signs to look for: a calm checklist", "A private \"what I've noticed\" log", "Grooming: the pattern to watch for", "Conversation starters for under-5s, 5 to 11s and teenagers", "If a child tells you: what to say and do, on one page to keep", "Who to call, in the UK and US", "Body safety in everyday moments", "Secrets or surprises? A game to play together", "My safe adults hand", "Our family body rules, to fill in together", "For survivor parents: fear from now, or from then?", "Helplines"],
    buyUrl: "https://payhip.com/b/KzlRw" },
];

/* ---------------- MEMBERSHIP ----------------
   PLACEHOLDER price. joinUrl: paste your membership checkout link.
*/
window.MEMBERSHIP = {
  name: "The Circle",
  price: "£6.99",
  per: "month",
  perks: [
    "Every members-only answer, across both sections",
    "One new downloadable guide each month, yours to keep",
    "20% off every guide in the shop",
    "Ask a question and get priority for a written answer"
  ],
  joinUrl: "https://payhip.com/b/hfj4D"
};

/* ---------------- HELPLINES ----------------
   Checked December 2026. Re-check numbers every few months.
*/
window.HELPLINES = [
  { region: "Emergency", items: [
    { name: "Police / ambulance (UK)", num: "999" },
    { name: "Emergency (US / Canada)", num: "911" },
    { name: "Emergency (Europe, and most mobiles)", num: "112" }
  ]},
  { region: "UK", items: [
    { name: "National Domestic Abuse Helpline (Refuge), 24 hours, free", num: "0808 2000 247", url: "https://www.nationaldahelpline.org.uk" },
    { name: "Men's Advice Line, for men experiencing domestic abuse", num: "0808 801 0327", url: "https://mensadviceline.org.uk" },
    { name: "NAPAC, for adult survivors of childhood abuse", num: "0808 801 0331", url: "https://napac.org.uk" },
    { name: "NSPCC Helpline, if you're worried about a child", num: "0808 800 5000", url: "https://www.nspcc.org.uk/keeping-children-safe/reporting-abuse/" },
    { name: "Childline, for children and young people, free", num: "0800 1111", url: "https://www.childline.org.uk" },
    { name: "Samaritans, 24 hours, for anyone struggling", num: "116 123", url: "https://www.samaritans.org" }
  ]},
  { region: "US", items: [
    { name: "National Domestic Violence Hotline, 24/7 (or text START to 88788)", num: "1-800-799-7233", url: "https://www.thehotline.org" },
    { name: "Childhelp, for children and adult survivors, call or text", num: "1-800-422-4453", url: "https://www.childhelphotline.org" },
    { name: "988 Suicide & Crisis Lifeline, call or text", num: "988", url: "https://988lifeline.org" }
  ]},
  { region: "Anywhere else", items: [
    { name: "Find a free helpline in your country", num: "", url: "https://findahelpline.com" }
  ]}
];

/* ---------------- CONTACT ----------------
   formEndpoint: your Formspree form (same one your website uses).
   Messages arrive marked "Safe Answers app".
*/
window.CONTACT = {
  formEndpoint: "https://formspree.io/f/mbdngope",
  email: "support@carynwalker.com",
  whatsapp: "https://wa.me/447387612409",
  bookUrl: "https://carynwalker.com/counselling.html"
};
