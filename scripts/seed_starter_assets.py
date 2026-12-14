#!/usr/bin/env python3
"""
Hai Quach IELTS — Starter Content Seeder (4 Skills + Dictation + Vocab + SVG Charts + Templates)
Generates clean, authentic, original starter study packs and `_template.json` files across all folders.
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
IMAGES_WRITING = ROOT / "assets" / "images" / "writing"
AUDIO_LISTENING = ROOT / "assets" / "audio" / "listening"


def write_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.strip() + "\n", encoding="utf-8")


# ---------------------------------------------------------------------------
# 1. SPEAKING (Part 1, Part 2, Part 3, Papers)
# ---------------------------------------------------------------------------
def seed_speaking() -> None:
    # Template
    write_json(CONTENT / "speaking" / "_template.json", {
        "id": "sp-p1-example",
        "part": 1,
        "topic": "Example Topic",
        "cycle": "Q3-2026",
        "category": "Daily Life",
        "questions": [
            {
                "id": "q1",
                "text": "Sample IELTS Speaking question?",
                "sampleAnswer": "Band 7.5+ sample response here.",
                "vocab": ["collocation one", "useful phrase"]
            }
        ]
    })

    part1_topics = [
        ("watches", "Watches", "Q3-2026", "Daily Life", [
            ("Did you wear a watch when you were a child? Why or why not?",
             "Yes, I wore a simple digital watch throughout primary school because my parents wanted me to learn time management early and arrive at class punctually.",
             ["time management", "punctually", "digital watch"]),
            ("Have you ever received a watch as a gift?",
             "Actually, yes. My uncle gave me a minimalist leather-strap watch when I graduated from high school, and I still treasure it for formal occasions.",
             ["leather-strap", "treasure", "formal occasions"]),
            ("Do you usually wear a watch now? Why or why not?",
             "I wear a smartwatch almost every day now. Besides telling the time, it tracks my steps, heart rate, and study Pomodoro intervals without me having to pull out my phone.",
             ["smartwatch", "tracks my steps", "distraction-free"]),
            ("Why do you think some people enjoy wearing expensive watches?",
             "For many enthusiasts, a luxury timepiece is both a status symbol and a piece of mechanical craftsmanship that can even hold its value as an heirloom.",
             ["luxury timepiece", "status symbol", "craftsmanship", "heirloom"]),
            ("Do you think a watch is still important when everyone has a smartphone?",
             "Definitely. Glancing at your wrist is far more discreet in meetings or exams, whereas checking a phone often pulls you into social media notifications.",
             ["discreet", "glancing at your wrist", "notifications"]),
            ("What kind of watch would you like to buy in the future?",
             "I'd love to own a classic automatic watch with a clean sapphire face—something understated that pairs well with both business attire and casual outfits.",
             ["automatic watch", "understated", "business attire"])
        ]),
        ("parks", "Parks", "Q3-2026", "Places", [
            ("Do you often go to parks in your city?",
             "I try to visit a nearby lakeside park three or four times a week, usually right before sunset, to unwind after hours of studying.",
             ["lakeside park", "unwind", "right before sunset"]),
            ("What activities do people usually do in parks in your country?",
             "Early in the morning you'll see seniors doing tai chi and badminton, while in the evening families stroll around, teenagers jog, and street vendors sell snacks near the gates.",
             ["stroll around", "tai chi", "green space"]),
            ("Why are public parks important in modern cities?",
             "They act as the 'green lungs' of dense urban areas, reducing heat, encouraging physical exercise, and giving residents a free communal space to socialize.",
             ["green lungs", "dense urban areas", "communal space"]),
            ("Did you visit parks often when you were a child?",
             "Constantly! Every Sunday my dad took me to the local botanical garden to feed the fish and ride my bicycle along the shaded paths.",
             ["botanical garden", "shaded paths", "fond memories"]),
            ("Would you like to see more parks built in your hometown?",
             "Without a doubt. Rapid urbanization has replaced lots of open land with high-rise apartments, so pocket parks and tree-lined walkways are badly needed.",
             ["rapid urbanization", "pocket parks", "tree-lined walkways"])
        ]),
        ("tidiness", "Tidiness", "Q3-2026", "Habits", [
            ("Are you a tidy person?",
             "I'd say I'm selectively tidy—my study desk and digital folders are spotless because clutter kills my focus, though my wardrobe occasionally gets chaotic during exam weeks.",
             ["selectively tidy", "spotless", "clutter"]),
            ("How do you keep your room or workspace organized?",
             "I follow a 'two-minute rule': if putting something back takes less than two minutes, I do it immediately, and every Sunday night I do a quick reset of my desk.",
             ["two-minute rule", "quick reset", "declutter"]),
            ("Do you think it is important to teach children to be tidy?",
             "Absolutely. Building small organizational habits early fosters independence and respect for shared living spaces later in life.",
             ["fosters independence", "shared living spaces", "organizational habits"]),
            ("Is your workplace or study space usually clean?",
             "Yes, I keep only my laptop, a notebook, a pen, and a water bottle on the desk. Minimalism makes it much easier to slip into deep work.",
             ["minimalism", "deep work", "organized"]),
            ("How do you feel when you are in a messy room?",
             "Honestly, it makes me feel slightly anxious and distracted, as if there are unfinished chores competing for my attention.",
             ["anxious", "competing for my attention", "overwhelming"])
        ]),
        ("websites", "Websites", "Q3-2026", "Technology", [
            ("What kinds of websites do you visit most often?",
             "Mostly educational platforms, news portals, and GitHub. When I'm preparing for IELTS, I also spend a fair amount of time on online dictionaries and podcast sites.",
             ["educational platforms", "news portals", "spend a fair amount of time"]),
            ("What is your favorite website and why?",
             "I'd probably pick Wikipedia or YouTube—both let me dive into almost any academic topic in minutes, whether it's urban climate science or English pronunciation.",
             ["dive into", "academic topic", "accessible"]),
            ("Are there any websites you used to visit that you no longer use?",
             "Yes, I used to browse traditional web forums every evening, but most of those communities have migrated to Discord servers or short-form apps.",
             ["web forums", "migrated to", "short-form apps"]),
            ("Do you prefer reading news on websites or on social media?",
             "Definitely on dedicated news websites. They usually offer deeper fact-checked journalism without the sensational clickbait you get in social feeds.",
             ["fact-checked journalism", "sensational clickbait", "in-depth"]),
            ("Have websites changed the way people study compared to the past?",
             "Dramatically. Learners now have instant access to interactive mock tests, authentic listening audio, and peer communities regardless of where they live.",
             ["dramatically", "instant access", "interactive"])
        ]),
        ("morning-routines", "Morning routines", "Q3-2026", "Daily Life", [
            ("What is your typical morning routine?",
             "I wake up around 6:30, drink a tall glass of warm water, do ten minutes of stretching, and review twenty flashcards over a cup of black coffee before opening my laptop.",
             ["typical routine", "stretching", "flashcards"]),
            ("Do you think breakfast is the most important meal of the day?",
             "For me, yes. Whenever I skip breakfast, my concentration drops sharply by mid-morning, so even a quick bowl of oats or banh mi makes a noticeable difference.",
             ["concentration drops", "noticeable difference", "sustained energy"]),
            ("Are you a morning person or a night owl?",
             "I used to be a night owl in college, but I've gradually shifted to mornings because my mind feels sharper and the house is completely silent before 8 a.m.",
             ["night owl", "gradually shifted", "mind feels sharper"]),
            ("Has your morning routine changed since you were younger?",
             "Quite a bit. As a teenager I used to hit snooze endlessly and rush out the door, whereas now I build in a calm buffer of thirty minutes.",
             ["hit snooze", "calm buffer", "rush out the door"]),
            ("What would you like to change about your mornings?",
             "I'd love to fit in a brisk 20-minute outdoor jog three times a week instead of going straight to my desk.",
             ["brisk jog", "fit in", "kickstart the day"])
        ]),
        ("music", "Music", "Q3-2026", "Leisure", [
            ("What kind of music do you enjoy listening to?",
             "My taste is pretty eclectic—I listen to lo-fi instrumental beats while reading or writing, and switch to indie pop or acoustic ballads when commuting.",
             ["eclectic", "lo-fi instrumental", "commuting"]),
            ("Have you ever learned to play a musical instrument?",
             "I taught myself basic acoustic guitar chords in university. I'm far from a virtuoso, yet strumming a few songs is a wonderful stress reliever.",
             ["basic chords", "far from a virtuoso", "stress reliever"]),
            ("Do you prefer listening to live music or recorded music?",
             "Nothing beats the electric atmosphere of a live concert, though for day-to-day focus, studio recordings with noise-cancelling headphones are much more practical.",
             ["electric atmosphere", "noise-cancelling", "practical"]),
            ("How has the way you listen to music changed over the years?",
             "Growing up I downloaded individual MP3 files onto a tiny player, whereas today streaming algorithms curate entire playlists tailored to my mood.",
             ["streaming algorithms", "curate playlists", "tailored to"]),
            ("Do you think children should learn music at school?",
             "Yes, music education strengthens memory, rhythm, and creative expression, and it offers a refreshing break from exam-heavy subjects.",
             ["creative expression", "refreshing break", "exam-heavy"])
        ]),
        ("technology", "Technology", "Q3-2026", "Technology", [
            ("What piece of technology do you use most in your daily life?",
             "Without question, my laptop. It's my primary hub for coding, researching IELTS essays, attending video calls, and organizing personal projects.",
             ["primary hub", "indispensable", "organizing"]),
            ("Do you think people rely too much on technology today?",
             "In some respects, yes—many of us can barely navigate an unfamiliar street without GPS, though the productivity gains usually outweigh the drawbacks.",
             ["rely heavily on", "outweigh the drawbacks", "productivity gains"]),
            ("How do you feel when a new gadget is released?",
             "I'm curious about meaningful innovations like better battery life or AI study tools, but I rarely queue up to upgrade every single year.",
             ["meaningful innovations", "upgrade cycle", "curious"]),
            ("Is there any technology you find difficult to use?",
             "Complex video-editing timelines still intimidate me a little, though clean tutorials usually help me get the hang of them within a weekend.",
             ["intimidate", "get the hang of", "learning curve"]),
            ("How has technology improved language learning?",
             "Speech recognition, spaced-repetition apps, and instant access to native podcasts allow learners to immerse themselves in English without living abroad.",
             ["spaced-repetition", "immerse themselves", "speech recognition"])
        ]),
        ("weather", "Weather", "Q2-2026", "Nature", [
            ("What kind of weather do you like best?",
             "I'm fond of crisp autumn mornings—cool enough for a light jacket, with bright sunshine and low humidity.",
             ["crisp autumn", "low humidity", "pleasant"]),
            ("Does the weather affect your mood?",
             "Definitely. Endless overcast drizzle tends to make me sluggish, whereas a clear sunny sky instantly boosts my motivation to get outdoors.",
             ["overcast drizzle", "sluggish", "boosts my motivation"]),
            ("What is the weather usually like in your hometown?",
             "It's tropical and warm for most of the year, split neatly between a dry season and a monsoon season with sudden afternoon downpours.",
             ["tropical", "monsoon season", "afternoon downpours"]),
            ("Do you check the weather forecast every day?",
             "Almost every morning before leaving home, mostly so I know whether to pack a raincoat or take public transit.",
             ["weather forecast", "pack a raincoat", "caught in the rain"]),
            ("Do people in your country talk about the weather often?",
             "Yes, especially during heatwaves or sudden storms—it's a universal icebreaker among neighbors and coworkers.",
             ["heatwaves", "universal icebreaker", "small talk"])
        ]),
        ("reading-books", "Reading & Books", "Q2-2026", "Education", [
            ("Do you enjoy reading books in your free time?",
             "Very much so. Reading non-fiction before bed helps me wind down away from glowing screens while broadening my perspective.",
             ["non-fiction", "wind down", "broadening my perspective"]),
            ("Do you prefer paper books or e-books?",
             "I love the tactile feel and scent of physical paperbacks, but e-readers win hands down for traveling and looking up unfamiliar English vocabulary instantly.",
             ["tactile feel", "win hands down", "look up vocabulary"]),
            ("What kinds of books did you read as a child?",
             "I was obsessed with adventure comics and illustrated science encyclopedias that explained how volcanoes and spacecraft worked.",
             ["obsessed with", "illustrated", "sparked my curiosity"]),
            ("Would you ever like to write a book yourself?",
             "Perhaps a practical handbook on self-directed learning one day, once I have enough hands-on experience to share.",
             ["practical handbook", "self-directed learning", "hands-on experience"]),
            ("Do you think people read less today than in the past?",
             "People probably read fewer long-form novels, yet they actually read mountains of articles, newsletters, and messages on their phones every day.",
             ["long-form novels", "short attention spans", "digital reading"])
        ]),
        ("food-cooking", "Food & Cooking", "Q2-2026", "Daily Life", [
            ("Do you like cooking?",
             "I enjoy cooking simple weekday meals because it lets me control the ingredients and it's surprisingly therapeutic after a busy day.",
             ["control the ingredients", "therapeutic", "home-cooked"]),
            ("What is your favorite local dish?",
             "I'd have to say pho or bun cha—the balance of fragrant herbs, savory broth, and fresh noodles never gets old.",
             ["fragrant herbs", "savory broth", "never gets old"]),
            ("Did you learn to cook when you were a child?",
             "I picked up the basics by helping my mother chop vegetables and stir-fry greens on weekends, and I improved properly when I moved out for university.",
             ["picked up the basics", "stir-fry", "moved out"]),
            ("Do you prefer eating at home or eating out?",
             "Eating at home is healthier and far more budget-friendly on weekdays, while dining out with friends is my favorite weekend treat.",
             ["budget-friendly", "dining out", "weekend treat"]),
            ("Would you like to try cooking a dish from another country?",
             "Yes, I've been meaning to learn how to make authentic Japanese ramen broth from scratch or traditional Italian risotto.",
             ["from scratch", "authentic", "culinary skills"])
        ]),
        ("hometown", "Hometown", "Q3-2026", "Places", [
            ("Where is your hometown?",
             "I'm from a lively city in Vietnam that blends historic tree-lined streets with rapidly growing modern commercial districts.",
             ["lively city", "historic", "commercial districts"]),
            ("What do you like most about your hometown?",
             "Definitely the street food culture and the warmth of the people—you can grab an incredible meal on almost any corner late at night.",
             ["street food culture", "warmth of the people", "vibrant"]),
            ("Has your hometown changed much over the past decade?",
             "Enormously. New metro lines, shopping complexes, and cafés have sprung up everywhere, though traffic congestion has also become more challenging.",
             ["sprung up", "infrastructure", "traffic congestion"]),
            ("Is your hometown a good place for young people to live?",
             "Yes, it offers abundant career opportunities, universities, and creative workspaces, even if the cost of living has crept up recently.",
             ["abundant opportunities", "cost of living", "crept up"]),
            ("Would you like to live there permanently in the future?",
             "I'd love to spend a few years studying or working abroad to broaden my horizons, but in the long run I see myself settling back near my family.",
             ["broaden my horizons", "in the long run", "settling back"])
        ]),
        ("work-study", "Work & Study", "Q3-2026", "Education", [
            ("Do you work or are you a student?",
             "I'm currently focusing on both my career development and intensive IELTS preparation so I can open doors to international opportunities.",
             ["intensive preparation", "open doors to", "career development"]),
            ("What do you enjoy most about what you do?",
             "I love solving practical problems and seeing tangible progress—whether it's completing a project or watching my writing band score climb.",
             ["tangible progress", "practical problems", "rewarding"]),
            ("Is there anything challenging about your daily schedule?",
             "Balancing deep focused study with everyday responsibilities takes discipline, so I rely on time-blocking to stay consistent.",
             ["time-blocking", "stay consistent", "juggling"]),
            ("Do you prefer studying or working alone or in a team?",
             "A mix of both works best: solo sessions help me absorb complex reading passages, while group discussions sharpen my speaking fluency.",
             ["absorb complex", "sharpen fluency", "collaborative"]),
            ("What are your plans for the next few years?",
             "My immediate target is achieving Band 7.5+ in IELTS, followed by pursuing advanced training and collaborating with international teams.",
             ["immediate target", "pursue advanced training", "international teams"])
        ])
    ]

    for slug, topic, cycle, category, qs in part1_topics:
        write_json(CONTENT / "speaking" / "part1" / f"{slug}.json", {
            "id": f"sp-p1-{slug}",
            "part": 1,
            "topic": topic,
            "cycle": cycle,
            "category": category,
            "questions": [
                {"id": f"q{i+1}", "text": q, "sampleAnswer": ans, "vocab": voc}
                for i, (q, ans, voc) in enumerate(qs)
            ]
        })

    # Part 2 Cue Cards (with linked Part 3 follow-ups)
    part2_cards = [
        ("favorite-book", "Describe a book that had a major impact on you", "Q3-2026", "Education",
         ["What the book is and who wrote it", "When and why you read it", "What the book is mainly about", "And explain why it made such a lasting impression on you"],
         "One book that genuinely reshaped my daily habits is *Atomic Habits* by James Clear. I picked it up two years ago when I was struggling to stay consistent with English study. Rather than relying on dramatic bursts of willpower, the author argues that tiny 1% daily improvements compound into remarkable results over time. What resonated with me most was the idea of designing your environment—like placing a vocabulary notebook on my desk—so good habits happen almost automatically.",
         ["lasting impression", "compound over time", "resonated with me", "willpower"],
         [
             ("Why do you think self-help and psychology books have become so popular?", "Modern work and study carry high pressure, so readers look for actionable frameworks to manage focus, habits, and stress."),
             ("Do young people today read differently compared to older generations?", "Yes—younger readers consume more bite-sized digital articles and audiobooks, whereas older generations often prefer print newspapers and novels."),
             ("Should schools assign classic literature or let students choose modern books?", "A balance works best: classics build cultural literacy, while student-chosen books nurture a lifelong love of reading.")
         ]),
        ("memorable-journey", "Describe a memorable journey you took using public transport", "Q3-2026", "Travel",
         ["Where you went and why", "What type of public transport you used", "Who you traveled with", "And explain why this journey was so memorable"],
         "A journey I'll never forget was taking the coastal Reunification Express train from Da Nang to Hue with two close friends. Instead of rushing through a tunnel by bus, the railway hugs the edge of Hai Van Pass, offering breathtaking views of turquoise coves on one side and misty emerald mountains on the other. We spent three hours sipping iced coffee, chatting with fellow travelers, and snapping photos as the train curved along the cliffs.",
         ["breathtaking views", "hugs the edge of", "misty mountains", "fellow travelers"],
         [
             ("What are the main advantages of investing in high-speed rail over highways?", "High-speed rail moves large volumes of passengers with far lower carbon emissions per kilometer and reduces urban highway congestion."),
             ("Why do some people still prefer driving private cars even when public transit exists?", "Door-to-door convenience, schedule flexibility, and perceived comfort still outweigh cost savings for many commuters."),
             ("How might public transport change in the next twenty years?", "Autonomous electric shuttles, integrated contactless ticketing, and AI-optimized bus routes will make transit far smoother.")
         ]),
        ("helpful-person", "Describe a person who helped you learn an important skill", "Q3-2026", "People",
         ["Who this person is", "What skill they taught you", "How they helped you improve", "And explain how you feel about their support"],
         "I'd like to talk about my university mentor, Mr. Minh, who taught me how to structure persuasive presentations in English. Before working with him, I used to cram slides with text and rush through my delivery whenever I felt nervous. He patiently coached me to open with a vivid story, pause deliberately between key points, and record mock rehearsals. Thanks to his constructive feedback, I not only passed my final defense with distinction but also gained confidence in IELTS Speaking.",
         ["constructive feedback", "pause deliberately", "cram slides", "with distinction"],
         [
             ("What qualities make someone an effective teacher or mentor?", "Patience, empathy, clear communication, and the ability to break complex ideas into encouraging, manageable steps."),
             ("Is it better to learn practical skills from a mentor or through online tutorials?", "Online tutorials are fantastic for foundational concepts, yet a live mentor spots blind spots and gives personalized corrections you can't get from a video."),
             ("How important is lifelong learning in today's job market?", "It's essential—rapid automation means technical tools evolve every few years, so adaptability matters more than a single degree.")
         ]),
        ("useful-website", "Describe a useful website you often visit for study or work", "Q3-2026", "Technology",
         ["What the website is", "How you first discovered it", "What features make it useful to you", "And explain why you would recommend it to others"],
         "A website I rely on almost daily is a clean, distraction-free online IELTS practice portal I built and customized for my own revision. I originally got inspired after noticing how interactive split-pane reading screens and sentence-by-sentence listening dictation sped up my accuracy. Having all four skills, a built-in countdown timer, and a floating vocabulary flashcard bar in one place eliminates the hassle of juggling ten browser tabs.",
         ["distraction-free", "split-pane", "eliminates the hassle", "juggling tabs"],
         [
             ("What makes a website user-friendly compared to a frustrating one?", "Fast loading speed, intuitive navigation, clear visual hierarchy, and freedom from intrusive pop-up ads."),
             ("Do older people face challenges when essential services move online?", "Yes, tiny fonts, unfamiliar icons, and security fears around phishing can exclude seniors unless interfaces remain accessible."),
             ("Should governments regulate how websites collect user data?", "Absolutely—transparent consent and strict privacy laws protect citizens from manipulative profiling and data breaches.")
         ]),
        ("quiet-place", "Describe a quiet place where you like to spend time", "Q3-2026", "Places",
         ["Where this place is located", "How often you go there", "What you usually do when you are there", "And explain why you enjoy spending time in this place"],
         "My favorite quiet sanctuary is a small second-floor library café tucked down a leafy alley not far from my home. Unlike noisy commercial coffee chains, it has warm wooden tables, tall bookshelves, and a gentle acoustic playlist barely above a whisper. I go there every Saturday morning to complete a timed Reading mock test and journal my weekly goals, and I always leave feeling mentally recharged.",
         ["quiet sanctuary", "tucked down a leafy alley", "mentally recharged", "above a whisper"],
         [
             ("Why is it becoming harder to find quiet spaces in modern cities?", "Continuous construction, dense traffic, and commercial nightlife create constant ambient noise across urban neighborhoods."),
             ("Does noise pollution have serious effects on health?", "Research links chronic urban noise to disrupted sleep, elevated stress hormones, and reduced concentration in schoolchildren."),
             ("Do people need solitude even if they are extroverts?", "Yes—brief periods of quiet reflection allow anyone to process emotions, think deeply, and avoid mental burnout.")
         ]),
        ("skill-learned", "Describe a practical skill you learned outside school", "Q2-2026", "Skills",
         ["What the skill is", "When and how you learned it", "How difficult it was at first", "And explain how this skill has benefited you"],
         "One super practical skill I picked up outside formal schooling is touch-typing quickly and accurately in English. When I first prepared for computer-delivered IELTS Writing, hunting for keys slowed down my train of thought and left me with barely two minutes to proofread. I spent fifteen minutes a day on typing drills for a month, and now I can comfortably draft 280 words with plenty of time left to refine vocabulary and grammar.",
         ["touch-typing", "train of thought", "proofread", "refine vocabulary"],
         [
             ("Which practical life skills should schools teach more of?", "Personal finance, critical media literacy, basic cooking, and digital communication would prepare teenagers far better for adulthood."),
             ("Why do adults sometimes struggle to pick up new skills compared to children?", "Adults face tighter schedules and stronger fear of making mistakes, even though they actually have better metacognitive strategies."),
             ("Will AI make certain human skills obsolete?", "Routine clerical skills will shrink, while critical judgment, creative synthesis, and empathetic communication will become even more valuable.")
         ]),
        ("important-decision", "Describe an important decision you made recently", "Q2-2026", "Personal",
         ["What the decision was", "When you had to make it", "Who you consulted before deciding", "And explain why you are glad you made this decision"],
         "A pivotal decision I made recently was committing to a structured 12-week IELTS study schedule instead of studying sporadically whenever I felt inspired. After talking with a friend who had already achieved Band 8.0, I realized that tracking daily Listening dictation, Writing outlines, and timed Speaking recordings would bring far steadier gains. Although it meant cutting back on late-night gaming, my confidence across all four skills has skyrocketed.",
         ["pivotal decision", "sporadically", "cutting back on", "skyrocketed"],
         [
             ("Why do some people find it so difficult to make major decisions?", "Information overload and fear of regret often lead to analysis paralysis, especially when a choice affects finances or career."),
             ("Should young adults make career decisions independently or follow their parents' advice?", "Listening carefully to parents' lived wisdom is respectful, but young adults ultimately need ownership over their own long-term path."),
             ("How can people improve their decision-making skills?", "Listing pros and cons, setting clear deadlines, and running small low-risk experiments before committing fully.")
         ]),
        ("environmental-event", "Describe a local environmental initiative you know about", "Q2-2026", "Environment",
         ["What the initiative is", "Who organizes and participates in it", "What activities it involves", "And explain how it benefits the local community"],
         "A wonderful local initiative I admire is a weekend river-cleanup and tree-planting drive organized by university volunteers in my city. Every first Sunday of the month, dozens of students and residents gather along the canal wearing gloves to collect plastic bottles, sort recyclables, and plant native shade trees. Beyond making the waterfront visibly cleaner, it sparks genuine civic pride and encourages nearby cafés to switch away from single-use straws.",
         ["civic pride", "native shade trees", "single-use", "waterfront"],
         [
             ("Who holds greater responsibility for protecting the environment: individuals or governments?", "Both matter, yet governments hold the decisive leverage through clean-energy policy, public transit investment, and strict industrial regulations."),
             ("How can cities encourage residents to recycle more consistently?", "Clear color-coded bins, convenient curbside collection, and small financial deposits on bottles dramatically boost participation."),
             ("Are young people more environmentally conscious than previous generations?", "Generally yes—growing up with climate news and social campaigns has made sustainability a core expectation for many young consumers.")
         ])
    ]

    for slug, topic, cycle, category, bullets, sample, voc, p3_list in part2_cards:
        write_json(CONTENT / "speaking" / "part2" / f"{slug}.json", {
            "id": f"sp-p2-{slug}",
            "part": 2,
            "topic": topic,
            "cycle": cycle,
            "category": category,
            "prepSeconds": 60,
            "talkSeconds": 120,
            "bullets": bullets,
            "sampleAnswer": sample,
            "vocab": voc,
            "part3FollowUps": [
                {"id": f"p3-q{i+1}", "text": q, "sampleAnswer": ans}
                for i, (q, ans) in enumerate(p3_list)
            ]
        })
        # Also write matching Part 3 topic bank
        write_json(CONTENT / "speaking" / "part3" / f"{slug}.json", {
            "id": f"sp-p3-{slug}",
            "part": 3,
            "topic": topic.replace("Describe ", "").capitalize(),
            "linkedPart2Id": f"sp-p2-{slug}",
            "cycle": cycle,
            "category": category,
            "questions": [
                {"id": f"q{i+1}", "text": q, "sampleAnswer": ans, "vocab": voc[:2]}
                for i, (q, ans) in enumerate(p3_list)
            ]
        })

    # Full Speaking Mock Papers (4 papers for "Theo đề" view)
    papers = [
        ("paper-01", "Speaking Mock Paper 01 — Daily Life & Reading Habits", "Q3-2026", "Band 6.5–8.0", "watches", "favorite-book"),
        ("paper-02", "Speaking Mock Paper 02 — Urban Parks & Scenic Rail Travel", "Q3-2026", "Band 6.5–8.0", "parks", "memorable-journey"),
        ("paper-03", "Speaking Mock Paper 03 — Digital Tools & Mentorship", "Q3-2026", "Band 7.0–8.5", "websites", "helpful-person"),
        ("paper-04", "Speaking Mock Paper 04 — Morning Routines & Quiet Sanctuaries", "Q3-2026", "Band 6.5–8.0", "morning-routines", "quiet-place"),
    ]
    p1_map = {t[0]: t for t in part1_topics}
    p2_map = {c[0]: c for c in part2_cards}
    for pid, title, cycle, diff, p1_slug, p2_slug in papers:
        p1 = p1_map[p1_slug]
        p2 = p2_map[p2_slug]
        write_json(CONTENT / "speaking" / "papers" / f"{pid}.json", {
            "id": f"sp-{pid}",
            "title": title,
            "cycle": cycle,
            "difficulty": diff,
            "part1": {
                "topic": p1[1],
                "questions": [{"id": f"p1-q{i+1}", "text": q, "sampleAnswer": ans, "vocab": voc} for i, (q, ans, voc) in enumerate(p1[4][:4])]
            },
            "part2": {
                "topic": p2[1],
                "bullets": p2[4],
                "prepSeconds": 60,
                "talkSeconds": 120,
                "sampleAnswer": p2[5],
                "vocab": p2[6]
            },
            "part3": {
                "topic": p2[1].replace("Describe ", "").capitalize(),
                "questions": [{"id": f"p3-q{i+1}", "text": q, "sampleAnswer": ans} for i, (q, ans) in enumerate(p2[7])]
            }
        })


# ---------------------------------------------------------------------------
# 2. READING (Full Academic Test — 3 Passages, 40 Questions + Bonus Drill)
# ---------------------------------------------------------------------------
def seed_reading() -> None:
    write_json(CONTENT / "reading" / "_template.json", {
        "id": "rd-template-01",
        "title": "Academic Reading Test Template",
        "set": "Custom Pack",
        "category": "Academic",
        "durationMinutes": 60,
        "totalQuestions": 13,
        "questionTypes": ["True / False / Not Given", "Note Completion"],
        "passages": [
            {
                "id": "rd-template-01-p1",
                "number": 1,
                "title": "Passage Title Here",
                "durationMinutes": 20,
                "questionRange": "1–13",
                "questionTypes": ["True / False / Not Given", "Note Completion"],
                "passageHtml": "<p><strong>A</strong> Write your reading passage HTML paragraphs here.</p>",
                "questionGroups": [
                    {
                        "type": "tfng",
                        "instruction": "Choose TRUE, FALSE, or NOT GIVEN.",
                        "items": [{"number": 1, "prompt": "Statement text.", "answer": "TRUE", "explanation": "Paragraph A confirms this."}]
                    }
                ]
            }
        ]
    })

    # Full Academic Test 1 (40 questions across 3 passages: 1-13, 14-26, 27-40)
    p1 = {
        "id": "rd-starter1-p1",
        "number": 1,
        "title": "Cooling the Concrete: How Urban Microclimates Are Redesigned",
        "durationMinutes": 20,
        "questionRange": "1–13",
        "questionTypes": ["True / False / Not Given", "Note Completion"],
        "passageHtml": """
<p><strong>A</strong> Across rapidly expanding metropolitan regions, temperatures in dense city centers routinely climb between three and seven degrees Celsius higher than in surrounding rural farmland. Meteorologists refer to this phenomenon as the Urban Heat Island (UHI) effect. Conventional asphalt roads and dark bitumen rooftops absorb up to ninety percent of incoming solar radiation during the afternoon and release that stored thermal energy slowly after sunset, preventing city air from cooling overnight.</p>
<p><strong>B</strong> Historically, municipal planners treated rising summer heat primarily as an indoor engineering issue, relying on mechanical air conditioning to maintain livable offices and apartments. However, waste heat expelled from thousands of external condenser units actually intensifies outdoor street temperatures by up to 1.5 degrees Celsius in narrow high-rise corridors. This creates a costly feedback loop: hotter streets drive heavier cooling demand, straining electrical grids during peak afternoon hours.</p>
<p><strong>C</strong> In response, a growing coalition of urban climatologists and architects is redesigning streetscapes to cool cities passively. One widely tested intervention involves coating roofs and pedestrian plazas with high-albedo mineral pigments that reflect sunlight rather than absorbing it. In field trials conducted across Mediterranean municipalities, reflective coatings lowered peak rooftop surface temperatures by nearly twenty degrees Celsius and trimmed indoor cooling consumption by roughly fifteen percent.</p>
<p><strong>D</strong> Yet reflective surfaces alone carry unintended trade-offs. At street level, overly bright pavements can bounce ultraviolet glare onto pedestrians and nearby glass facades, making sunlit walkways feel uncomfortable even when air temperatures drop slightly. Consequently, planners increasingly pair cool materials with biological shading—particularly multi-layered tree canopies and vegetated "green roofs." Through evapotranspiration, mature street trees convert liquid water into vapor, acting like silent natural air conditioners while filtering airborne dust.</p>
<p><strong>E</strong> Equally vital is restoring wind corridors. During the late twentieth century, uninterrupted walls of waterfront skyscrapers inadvertently blocked coastal sea breezes from penetrating inland neighborhoods. Cities such as Stuttgart in Germany and Singapore now enforce ventilation-corridor zoning rules that preserve open green wedges and stagger building heights. Combined with permeable paving stones that retain rainwater for gradual evaporation, these passive strategies demonstrate that resilient cities can stay remarkably comfortable without endlessly expanding energy use.</p>
""",
        "questionGroups": [
            {
                "type": "tfng",
                "instruction": "Questions 1–7: Do the following statements agree with the information given in Reading Passage 1? Choose TRUE, FALSE, or NOT GIVEN.",
                "items": [
                    {"number": 1, "prompt": "Dense urban centers can be up to seven degrees warmer than nearby rural areas.", "answer": "TRUE", "explanation": "Paragraph A states temperatures routinely climb between three and seven degrees Celsius higher than surrounding rural farmland."},
                    {"number": 2, "prompt": "Dark rooftops release all of their absorbed solar heat before sunset.", "answer": "FALSE", "explanation": "Paragraph A explains they release stored thermal energy slowly AFTER sunset, preventing overnight cooling."},
                    {"number": 3, "prompt": "External air-conditioning units can make narrow city streets even hotter.", "answer": "TRUE", "explanation": "Paragraph B notes waste heat from condenser units intensifies outdoor street temperatures by up to 1.5°C."},
                    {"number": 4, "prompt": "Mediterranean cities have made reflective roof paint legally mandatory for all new homes.", "answer": "NOT GIVEN", "explanation": "Paragraph C mentions field trials across Mediterranean municipalities, but says nothing about legal mandates."},
                    {"number": 5, "prompt": "Highly reflective street pavements can cause uncomfortable glare for pedestrians.", "answer": "TRUE", "explanation": "Paragraph D warns that overly bright pavements bounce ultraviolet glare onto pedestrians."},
                    {"number": 6, "prompt": "Mature street trees require significantly more water than urban parks.", "answer": "NOT GIVEN", "explanation": "Paragraph D explains trees cool via evapotranspiration, without comparing their water usage to parks."},
                    {"number": 7, "prompt": "Tall waterfront skyscrapers sometimes prevent cool ocean breezes from reaching inland districts.", "answer": "TRUE", "explanation": "Paragraph E states uninterrupted walls of waterfront skyscrapers blocked coastal sea breezes from penetrating inland."}
                ]
            },
            {
                "type": "completion",
                "instruction": "Questions 8–13: Complete the notes below. Write ONE WORD AND/OR A NUMBER from the passage for each answer.",
                "template": """
<ul style="line-height:2.1;padding-left:18px;">
  <li>Conventional dark asphalt and bitumen can absorb up to {{8}} percent of incoming solar energy.</li>
  <li>Heavy afternoon cooling demand places strain on municipal electrical {{9}}.</li>
  <li>Reflective mineral coatings cut peak rooftop surface heat by almost {{10}} degrees Celsius.</li>
  <li>Street trees cool surrounding air naturally through a biological process called {{11}} while also trapping dust.</li>
  <li>Both {{12}} and Singapore protect coastal or valley airflow through ventilation-corridor zoning.</li>
  <li>Special {{13}} paving stones hold rainwater so it can evaporate gradually.</li>
</ul>
""",
                "items": [
                    {"number": 8, "answer": ["90", "ninety"], "explanation": "Paragraph A: 'absorb up to ninety percent of incoming solar radiation'."},
                    {"number": 9, "answer": ["grids"], "explanation": "Paragraph B: 'straining electrical grids during peak afternoon hours'."},
                    {"number": 10, "answer": ["20", "twenty"], "explanation": "Paragraph C: 'lowered peak rooftop surface temperatures by nearly twenty degrees Celsius'."},
                    {"number": 11, "answer": ["evapotranspiration"], "explanation": "Paragraph D: 'Through evapotranspiration, mature street trees convert liquid water into vapor'."},
                    {"number": 12, "answer": ["Stuttgart"], "explanation": "Paragraph E: 'Cities such as Stuttgart in Germany and Singapore now enforce ventilation-corridor zoning rules'."},
                    {"number": 13, "answer": ["permeable"], "explanation": "Paragraph E: 'Combined with permeable paving stones that retain rainwater'."}
                ]
            }
        ]
    }

    p2 = {
        "id": "rd-starter1-p2",
        "number": 2,
        "title": "The Forgotten Craft of Polynesian Wayfinding",
        "durationMinutes": 20,
        "questionRange": "14–26",
        "questionTypes": ["Matching Headings", "Multiple Choice", "Summary Completion"],
        "passageHtml": """
<p><strong>A</strong> Long before European mariners carried magnetic compasses or brass sextants across open water, Pacific Island navigators sailed double-hulled voyaging canoes thousands of kilometers across the world's largest ocean. Spanning a vast maritime triangle bounded by Hawaii, Aotearoa (New Zealand), and Rapa Nui (Easter Island), these deliberate two-way expeditions relied entirely on acute sensory observation and memorized environmental knowledge—a discipline known today as wayfinding.</p>
<p><strong>B</strong> At the heart of wayfinding is the star compass, a mental framework dividing the horizon into thirty-two directional houses. Rather than tracking stars high overhead, navigators focus on points where bright stars rise from or sink below the eastern and western horizons. Because celestial bodies follow predictable paths at a given latitude, memorizing over one hundred fifty star bearings allows a master navigator to hold a steady heading throughout the night, switching seamlessly to the sun's angle and wind patterns at dawn.</p>
<p><strong>C</strong> When dense tropical cloud cover obscures both sun and stars for days at a time, wayfinders read the ocean itself. Distant weather systems generate steady long-period swells that travel across thousands of kilometers of open sea without shifting direction quickly. By sitting quietly in the hull—or even lying flat to feel subtle pitch-and-roll rhythms—trained navigators distinguish up to three overlapping swell patterns simultaneously, detecting when a landmass disrupts or refracts an approaching wave train.</p>
<p><strong>D</strong> Spotting a low-lying coral atoll from sea level presents another challenge, since palms rarely become visible beyond sixteen kilometers. Wayfinders expand their 'target screen' by monitoring seabirds such as fairy terns and noddies, which forage out at sea by day but return to roost on land each evening. Skilled observers also watch for faint greenish reflections on the underside of cumulus clouds caused by sunlight bouncing off shallow turquoise lagoons—a subtle optical clue visible well before land breaks the horizon.</p>
<p><strong>E</strong> By the mid-twentieth century, colonial schooling and motorized shipping had nearly extinguished non-instrument navigation in Hawaii. In 1976, however, the Polynesian Voyaging Society constructed the double-hulled canoe <em>Hōkūleʻa</em> and invited Micronesian master navigator Mau Piailug from Satawal to guide it 4,000 kilometers to Tahiti without a single electronic instrument. The triumphant voyage silenced skeptics who had claimed Pacific settlement was accidental drift, sparking a cultural revival that has since trained a new generation of navigators who sail around the globe using ancestral methods.</p>
""",
        "questionGroups": [
            {
                "type": "matching",
                "instruction": "Questions 14–18: Match each paragraph (A–E) with the most suitable heading (i–vii).",
                "options": [
                    "i. Detecting unseen islands through wildlife and light",
                    "ii. A landmark voyage that revived an endangered tradition",
                    "iii. Mapping directional bearings using rising and setting stars",
                    "iv. The construction materials used for modern fiberglass yachts",
                    "v. Navigating across the Pacific without mechanical tools",
                    "vi. Sensing ocean swell patterns during overcast weather",
                    "vii. Why magnetic compasses failed near the equator"
                ],
                "items": [
                    {"number": 14, "prompt": "Paragraph A", "answer": "v", "explanation": "Paragraph A introduces long-distance Pacific wayfinding without compasses or sextants."},
                    {"number": 15, "prompt": "Paragraph B", "answer": "iii", "explanation": "Paragraph B explains the 32-house star compass based on where stars rise and set on the horizon."},
                    {"number": 16, "prompt": "Paragraph C", "answer": "vi", "explanation": "Paragraph C details reading overlapping ocean swells when clouds hide the sky."},
                    {"number": 17, "prompt": "Paragraph D", "answer": "i", "explanation": "Paragraph D covers seabirds and turquoise lagoon reflections on cloud undersides."},
                    {"number": 18, "prompt": "Paragraph E", "answer": "ii", "explanation": "Paragraph E describes the 1976 Hōkūleʻa voyage led by Mau Piailug and the resulting revival."}
                ]
            },
            {
                "type": "mcq",
                "instruction": "Questions 19–22: Choose the correct letter, A, B, C, or D.",
                "items": [
                    {
                        "number": 19,
                        "prompt": "Why do wayfinders observe stars near the horizon rather than overhead?",
                        "options": ["A. Overhead stars are too faint to see from a canoe.", "B. Rising and setting points provide consistent directional bearings.", "C. Clouds only clear near the horizon.", "D. Horizon stars never change with the seasons."],
                        "answer": "B",
                        "explanation": "Paragraph B explains stars rise and set at predictable points on the horizon at a given latitude."
                    },
                    {
                        "number": 20,
                        "prompt": "How can a navigator tell that an island lies nearby when feeling ocean swells?",
                        "options": ["A. The water becomes suddenly warmer.", "B. Swells stop moving completely.", "C. A landmass interrupts or refracts the regular wave train.", "D. Wind speed doubles near coral reefs."],
                        "answer": "C",
                        "explanation": "Paragraph C states trained navigators detect when a landmass disrupts or refracts an approaching wave train."
                    },
                    {
                        "number": 21,
                        "prompt": "What creates the greenish glow sometimes seen on the bottom of clouds?",
                        "options": ["A. Dense rainforests reflecting moonlight", "B. Sunlight bouncing upward from shallow lagoons", "C. Bioluminescent algae in deep trenches", "D. Volcanic ash drifting above an atoll"],
                        "answer": "B",
                        "explanation": "Paragraph D attributes the greenish cloud reflection to sunlight bouncing off shallow turquoise lagoons."
                    },
                    {
                        "number": 22,
                        "prompt": "What misconception did the 1976 Hōkūleʻa expedition disprove?",
                        "options": ["A. That double-hulled canoes could not survive storms", "B. That Tahiti was uninhabited before 1700", "C. That Pacific islands were settled only by accidental drifting", "D. That Micronesian navigators used hidden compasses"],
                        "answer": "C",
                        "explanation": "Paragraph E says the voyage silenced skeptics who claimed Pacific settlement was accidental drift."
                    }
                ]
            },
            {
                "type": "completion",
                "instruction": "Questions 23–26: Complete the summary using ONE WORD ONLY from the passage.",
                "template": """
<p style="line-height:2;">The mental star compass splits the horizon into thirty-two directional {{23}}. Even when skies turn cloudy, navigators sit or lie inside the {{24}} to feel intersecting ocean swells. Approaching low coral islands, they track seabirds such as fairy {{25}} flying home at dusk. In 1976, master navigator Mau Piailug guided <em>Hōkūleʻa</em> 4,000 kilometers to {{26}} without modern instruments.</p>
""",
                "items": [
                    {"number": 23, "answer": ["houses"], "explanation": "Paragraph B: 'dividing the horizon into thirty-two directional houses'."},
                    {"number": 24, "answer": ["hull"], "explanation": "Paragraph C: 'By sitting quietly in the hull'."},
                    {"number": 25, "answer": ["terns"], "explanation": "Paragraph D: 'monitoring seabirds such as fairy terns and noddies'."},
                    {"number": 26, "answer": ["Tahiti"], "explanation": "Paragraph E: 'guide it 4,000 kilometers to Tahiti'."}
                ]
            }
        ]
    }

    p3 = {
        "id": "rd-starter1-p3",
        "number": 3,
        "title": "Why Spaced Practice Outperforms Marathon Cramming",
        "durationMinutes": 20,
        "questionRange": "27–40",
        "questionTypes": ["Yes / No / Not Given", "Matching Researchers", "Multiple Choice"],
        "passageHtml": """
<p><strong>A</strong> Walk into any university library a week before final examinations and you will witness a familiar ritual: students highlighting textbooks for six uninterrupted hours in a single sitting. This strategy, known in cognitive psychology as massed practice, feels remarkably productive in the moment because freshly read paragraphs remain active in working memory. Yet laboratory and classroom studies consistently reveal a stark paradox: the very fluency that makes cramming feel effortless also masks how rapidly that knowledge will evaporate days later.</p>
<p><strong>B</strong> The earliest rigorous demonstration of this memory decay dates back to the 1880s, when German psychologist Hermann Ebbinghaus memorized thousands of nonsense syllables and mapped his own forgetting curve. Ebbinghaus discovered that forgetting drops steeply within the first twenty-four hours, but reviewing material across widening intervals—rather than repeating it back-to-back—flattens the curve dramatically. For nearly a century, however, his 'spacing effect' remained largely confined to academic journals rather than everyday classrooms.</p>
<p><strong>C</strong> Modern cognitive scientists have since uncovered why distributed review works so effectively. Dr. Robert Bjork at the University of California coined the phrase 'desirable difficulties' to explain that slight forgetting between study sessions is not a flaw—it is a biological trigger. When a learner must exert mental effort to reconstruct a vocabulary word or mathematical proof after a gap of several days, synaptic pathways associated with retrieval are strengthened far more deeply than when the answer is passively reread five minutes later.</p>
<p><strong>D</strong> Extending this insight, researcher Dr. Henry Roediger demonstrated that spacing pairs powerfully with active retrieval practice—testing oneself with flashcards or blank-page recall rather than re-reading highlighted notes. In controlled trials with secondary-school students, groups who spent half their study time taking low-stakes practice quizzes outperformed marathon re-readers by more than thirty percent on retention exams administered a month later, even though the quiz group initially predicted they would score lower.</p>
<p><strong>E</strong> That misjudgment points to an intriguing psychological hurdle noted by educational researcher Dr. Veronica Yan: learners routinely confuse short-term performance with long-term learning. Because spaced retrieval feels slower and exposes errors immediately, students often abandon it in favor of comforting, passive review. Digital spaced-repetition software helps bridge this gap by automatically scheduling reviews just before a memory is predicted to fade, transforming an uncomfortable cognitive struggle into a sustainable daily habit.</p>
""",
        "questionGroups": [
            {
                "type": "ynng",
                "instruction": "Questions 27–32: Do the following statements agree with the claims of the writer in Reading Passage 3? Choose YES, NO, or NOT GIVEN.",
                "items": [
                    {"number": 27, "prompt": "Massed practice often feels effective while students are doing it.", "answer": "YES", "explanation": "Paragraph A states massed practice feels remarkably productive in the moment due to working-memory fluency."},
                    {"number": 28, "prompt": "Hermann Ebbinghaus's findings were immediately adopted by German public schools in the 1880s.", "answer": "NO", "explanation": "Paragraph B notes his spacing effect remained largely confined to academic journals for nearly a century."},
                    {"number": 29, "prompt": "Partially forgetting information before reviewing it can actually strengthen long-term memory.", "answer": "YES", "explanation": "Paragraph C explains slight forgetting acts as a 'desirable difficulty' that strengthens retrieval pathways."},
                    {"number": 30, "prompt": "Digital flashcard apps are more expensive than traditional printed study guides.", "answer": "NOT GIVEN", "explanation": "Paragraph E mentions digital spaced-repetition software but never compares costs."},
                    {"number": 31, "prompt": "Students in Dr. Roediger's quiz group accurately predicted their superior exam performance.", "answer": "NO", "explanation": "Paragraph D explicitly says the quiz group initially predicted they would score LOWER."},
                    {"number": 32, "prompt": "Students sometimes quit effective study methods simply because those methods feel harder.", "answer": "YES", "explanation": "Paragraph E notes students abandon spaced retrieval because it feels slower and exposes errors immediately."}
                ]
            },
            {
                "type": "matching",
                "instruction": "Questions 33–36: Match each finding or concept with the correct researcher (A–D).",
                "options": [
                    "A. Hermann Ebbinghaus",
                    "B. Robert Bjork",
                    "C. Henry Roediger",
                    "D. Veronica Yan"
                ],
                "items": [
                    {"number": 33, "prompt": "Introduced the concept of 'desirable difficulties' to describe effortful recall", "answer": "B", "explanation": "Paragraph C credits Dr. Robert Bjork with coining 'desirable difficulties'."},
                    {"number": 34, "prompt": "Plotted the rapid drop in memory retention using nonsense syllables", "answer": "A", "explanation": "Paragraph B describes Hermann Ebbinghaus mapping his forgetting curve using nonsense syllables."},
                    {"number": 35, "prompt": "Observed that learners mistake immediate ease for durable learning", "answer": "D", "explanation": "Paragraph E attributes this observation to Dr. Veronica Yan."},
                    {"number": 36, "prompt": "Showed that low-stakes self-testing beats passive re-reading by over 30% a month later", "answer": "C", "explanation": "Paragraph D details Dr. Henry Roediger's controlled trials with practice quizzes."}
                ]
            },
            {
                "type": "mcq",
                "instruction": "Questions 37–40: Choose the correct letter, A, B, C, or D.",
                "items": [
                    {
                        "number": 37,
                        "prompt": "Why does the author call marathon cramming a 'paradox' in Paragraph A?",
                        "options": ["A. It requires very little time but produces high stress.", "B. It feels smooth right away while leading to rapid forgetting later.", "C. Only university students use it despite poor grades.", "D. Highlighting textbooks uses too many colored pens."],
                        "answer": "B",
                        "explanation": "Paragraph A states the fluency that makes cramming feel effortless masks how rapidly knowledge evaporates."
                    },
                    {
                        "number": 38,
                        "prompt": "According to Paragraph C, what happens biologically when a learner struggles to recall an answer after a few days?",
                        "options": ["A. Working memory shuts down temporarily.", "B. Synaptic retrieval pathways become stronger.", "C. Older memories are erased to save space.", "D. Reading speed increases automatically."],
                        "answer": "B",
                        "explanation": "Paragraph C says effortful reconstruction strengthens synaptic pathways associated with retrieval."
                    },
                    {
                        "number": 39,
                        "prompt": "How do spaced-repetition apps help learners overcome the hurdle in Paragraph E?",
                        "options": ["A. By removing all quizzes from the study plan", "B. By shortening exams to five minutes", "C. By scheduling reviews automatically right before memories fade", "D. By translating textbooks into simpler language"],
                        "answer": "C",
                        "explanation": "Paragraph E explains software automatically schedules reviews just before a memory is predicted to fade."
                    },
                    {
                        "number": 40,
                        "prompt": "What is the writer's overall purpose in this passage?",
                        "options": ["A. To argue against all forms of school examinations", "B. To explain why distributed retrieval beats cramming and why learners resist it", "C. To review the commercial history of software startups", "D. To compare European and American university libraries"],
                        "answer": "B",
                        "explanation": "The passage explains Ebbinghaus's spacing effect, desirable difficulties, retrieval practice, and why learners resist it."
                    }
                ]
            }
        ]
    }

    write_json(CONTENT / "reading" / "sets" / "starter-pack-01.json", {
        "id": "rd-starter-pack-01",
        "title": "Academic Reading Starter Test 01",
        "set": "Starter Pack 01",
        "category": "Starter Tests",
        "durationMinutes": 60,
        "totalQuestions": 40,
        "questionTypes": [
            "True / False / Not Given",
            "Note Completion",
            "Matching Headings",
            "Multiple Choice",
            "Summary Completion",
            "Yes / No / Not Given",
            "Matching Researchers"
        ],
        "passages": [p1, p2, p3]
    })


# ---------------------------------------------------------------------------
# 3. LISTENING (Full 4-Section Test, 40 Questions) + DICTATION (4 Sets)
# ---------------------------------------------------------------------------
def seed_listening_and_dictation() -> None:
    write_json(CONTENT / "listening" / "_template.json", {
        "id": "ls-template-01",
        "title": "Listening Test Template",
        "set": "Custom Pack",
        "category": "Academic",
        "durationMinutes": 40,
        "totalQuestions": 10,
        "questionTypes": ["Form Completion"],
        "sections": [
            {
                "id": "ls-template-01-s1",
                "number": 1,
                "title": "Section 1 Title",
                "durationMinutes": 10,
                "questionRange": "1–10",
                "audio": "./assets/audio/listening/your-file.mp3",
                "questionTypes": ["Form Completion"],
                "transcript": [
                    {"speaker": "Speaker A", "voice": "en-GB-SoniaNeural", "text": "Hello, how can I help you?"}
                ],
                "questionGroups": []
            }
        ]
    })

    write_json(CONTENT / "dictation" / "_template.json", {
        "id": "dc-template-01",
        "title": "Dictation Set Template",
        "set": "Custom Dictation",
        "sectionCount": 1,
        "accent": "British English",
        "audio": "./assets/audio/listening/your-file.mp3",
        "sentences": [
            {"id": 1, "start": 0.0, "end": 4.2, "speaker": "Narrator", "text": "Write the exact spoken sentence here."}
        ]
    })

    s1_script = [
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "Good morning, Westbridge University Accommodation Office. How can I help you today?"},
        {"speaker": "Daniel", "voice": "en-GB-RyanNeural", "text": "Hi! I'm an incoming postgraduate student and I'd like to apply for a room in the campus residence for the autumn term."},
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "Certainly. Let me take down a few details. Could I have your full name, please?"},
        {"speaker": "Daniel", "voice": "en-GB-RyanNeural", "text": "Yes, it's Daniel Harrison. That's H-A-R-R-I-S-O-N."},
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "Thank you, Daniel. And which department will you be studying in?"},
        {"speaker": "Daniel", "voice": "en-GB-RyanNeural", "text": "I'm joining the Faculty of Architecture for a one-year master's degree."},
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "Lovely. We have two halls available for postgraduates: Willow Court and Maple House. Willow Court offers en-suite studios at 185 pounds per week, whereas Maple House has shared kitchens at 140 pounds per week."},
        {"speaker": "Daniel", "voice": "en-GB-RyanNeural", "text": "I enjoy cooking with other students, so Maple House sounds much better for my budget."},
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "Great choice. Maple House is only a five-minute walk from the main library and includes high-speed fiber internet and secure bicycle storage."},
        {"speaker": "Daniel", "voice": "en-GB-RyanNeural", "text": "Fantastic! Do I need to pay a refundable deposit right away?"},
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "Yes, a deposit of 300 pounds is required by the 18th of August. Your move-in date will be Saturday the 12th of September, and keys can be collected from the North Gate security desk before 6 p.m."},
        {"speaker": "Daniel", "voice": "en-GB-RyanNeural", "text": "Got it. One last thing: I have a mild allergy to feathers, so could I request synthetic bedding?"},
        {"speaker": "Receptionist", "voice": "en-GB-SoniaNeural", "text": "No problem at all. I've noted synthetic bedding on your form and I'll email your confirmation reference, WB409, within the hour."}
    ]

    s2_script = [
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "Welcome everyone to Harbor Heritage Park! Before you head off to explore the waterfront, I'd like to share a quick orientation so you get the most out of your visit today."},
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "The park originally opened in 1924 as a timber shipping yard before community volunteers transformed it into a coastal nature reserve in 1998."},
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "Right behind our visitor center is the Lighthouse Gallery, which displays historic maritime maps and opens daily from nine thirty until five."},
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "If you follow the wooden boardwalk east along the bay, you'll reach the Pelican Pier. Please note that feeding the seabirds is strictly prohibited to protect their natural diet."},
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "Families with young children should definitely check out the Tide Pool Discovery Zone near the southern headland, where marine biologists run free thirty-minute workshops at eleven and two."},
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "For lunch, our Harbor Café serves seasonal organic dishes, or you're welcome to use the shaded picnic lawns beside the botanical conservatory."},
        {"speaker": "Guide", "voice": "en-AU-NatashaNeural", "text": "Finally, our electric shuttle bus loops around all five park stops every twenty minutes, and tickets are completely free if you show your entrance wristband."}
    ]

    s3_script = [
        {"speaker": "Maya", "voice": "en-GB-SoniaNeural", "text": "Hey Liam, have you finished analyzing the survey data for our urban beekeeping seminar presentation?"},
        {"speaker": "Liam", "voice": "en-AU-WilliamNeural", "text": "Almost, Maya! I was genuinely surprised by the rooftop hive statistics. Everyone assumes countryside meadows have higher pollination diversity, yet city gardens actually bloom across a longer season."},
        {"speaker": "Maya", "voice": "en-GB-SoniaNeural", "text": "Right, because municipal parks and balcony pots contain ornamental flowers from spring well into late autumn. Did Professor Clark approve our focus on solitary native bees too?"},
        {"speaker": "Liam", "voice": "en-AU-WilliamNeural", "text": "Yes, she warned us not to focus exclusively on honeybees. Overcrowding too many commercial honeybee hives on city rooftops can actually create competition for nectar with wild bumblebees."},
        {"speaker": "Maya", "voice": "en-GB-SoniaNeural", "text": "That's a brilliant critical angle for our discussion section. For the methodology slide, should we include the interviews with all forty residents or just summarize the three main barriers they mentioned?"},
        {"speaker": "Liam", "voice": "en-AU-WilliamNeural", "text": "Let's summarize the three main barriers—fear of stings, lack of balcony space, and uncertainty about pesticide-free soil—and put the full questionnaire in our appendix."},
        {"speaker": "Maya", "voice": "en-GB-SoniaNeural", "text": "Smart idea. I'll design a clear comparison chart tonight, and let's rehearse our timing tomorrow afternoon so we stay strictly under twelve minutes."}
    ]

    s4_script = [
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "In today's marine biology lecture, we examine one of nature's most dazzling chemical phenomena: deep-sea bioluminescence, the production of visible light by living organisms."},
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "Below a depth of two hundred meters—the so-called twilight zone—sunlight fades rapidly. Remarkably, recent deep-ocean surveys estimate that more than seventy-five percent of animals living in open midwater can generate their own light."},
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "The underlying chemistry relies on two core molecules: a light-emitting compound called luciferin and a catalyst enzyme known as luciferase. When luciferin reacts with oxygen, energy is released almost entirely as cold blue-green light, wasting virtually no energy as heat."},
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "Why blue-green? Because shorter blue wavelengths travel farther through clear seawater than red or yellow light, making blue signals visible to neighbors—and predators—across tens of meters."},
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "Deep-sea creatures deploy this living glow for three primary survival strategies. First, defense: certain deep-water squid eject a luminous cloud to startle attackers and slip away in the dark."},
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "Second, camouflage, specifically counter-illumination: hatchetfish carry light organs along their undersides that match the faint sunlight filtering down from above, erasing their silhouette from predators gazing upward."},
        {"speaker": "Lecturer", "voice": "en-GB-RyanNeural", "text": "Third, predation: the iconic anglerfish dangles a glowing lure powered by symbiotic bacteria to attract curious prey straight toward its jaws. Beyond ocean ecology, scientists now harness bioluminescent proteins as harmless markers in medical imaging to track cancer cells and detect bacterial contamination in food."}
    ]

    sections = [
        {
            "id": "ls-starter1-s1",
            "number": 1,
            "title": "Section 1 — University Accommodation Enquiry",
            "durationMinutes": 10,
            "questionRange": "1–10",
            "audio": "./assets/audio/listening/s1-accommodation.mp3",
            "accent": "British English",
            "questionTypes": ["Form Completion"],
            "transcript": s1_script,
            "questionGroups": [
                {
                    "type": "completion",
                    "instruction": "Questions 1–10: Complete the accommodation application form below. Write ONE WORD AND/OR A NUMBER for each answer.",
                    "template": """
<div style="line-height:2.2;">
  <p><strong>Applicant Surname:</strong> Daniel {{1}}</p>
  <p><strong>Faculty:</strong> {{2}}</p>
  <p><strong>Selected Residence:</strong> {{3}} House (shared kitchen)</p>
  <p><strong>Weekly Rent:</strong> £{{4}}</p>
  <p><strong>Distance to Main Library:</strong> {{5}} minutes on foot</p>
  <p><strong>Facilities Included:</strong> Fiber internet and secure {{6}} storage</p>
  <p><strong>Refundable Deposit:</strong> £{{7}} (due by 18th August)</p>
  <p><strong>Move-in Date:</strong> Saturday 12th {{8}}</p>
  <p><strong>Special Request:</strong> {{9}} bedding (allergy to feathers)</p>
  <p><strong>Booking Reference:</strong> {{10}}</p>
</div>
""",
                    "items": [
                        {"number": 1, "answer": ["Harrison"], "explanation": "Daniel spells his surname: H-A-R-R-I-S-O-N."},
                        {"number": 2, "answer": ["Architecture"], "explanation": "He is joining the Faculty of Architecture."},
                        {"number": 3, "answer": ["Maple"], "explanation": "He chooses Maple House because he enjoys cooking with others."},
                        {"number": 4, "answer": ["140"], "explanation": "Maple House costs 140 pounds per week."},
                        {"number": 5, "answer": ["5", "five"], "explanation": "Maple House is a five-minute walk from the main library."},
                        {"number": 6, "answer": ["bicycle", "bike"], "explanation": "Includes high-speed fiber internet and secure bicycle storage."},
                        {"number": 7, "answer": ["300"], "explanation": "A refundable deposit of 300 pounds is required."},
                        {"number": 8, "answer": ["September"], "explanation": "Move-in date is Saturday the 12th of September."},
                        {"number": 9, "answer": ["synthetic"], "explanation": "He requests synthetic bedding due to a feather allergy."},
                        {"number": 10, "answer": ["WB409"], "explanation": "The receptionist confirms his booking reference is WB409."}
                    ]
                }
            ]
        },
        {
            "id": "ls-starter1-s2",
            "number": 2,
            "title": "Section 2 — Harbor Heritage Park Orientation",
            "durationMinutes": 10,
            "questionRange": "11–20",
            "audio": "./assets/audio/listening/s2-heritage-park.mp3",
            "accent": "Australian English",
            "questionTypes": ["Multiple Choice", "Note Completion"],
            "transcript": s2_script,
            "questionGroups": [
                {
                    "type": "mcq",
                    "instruction": "Questions 11–15: Choose the correct letter, A, B, or C.",
                    "items": [
                        {"number": 11, "prompt": "What was Harbor Heritage Park originally used as in 1924?", "options": ["A. A fishing village", "B. A timber shipping yard", "C. A botanical garden"], "answer": "B", "explanation": "The guide states it originally opened in 1924 as a timber shipping yard."},
                        {"number": 12, "prompt": "What is displayed inside the Lighthouse Gallery?", "options": ["A. Historic maritime maps", "B. Live sea creatures", "C. Modern wooden sculptures"], "answer": "A", "explanation": "The Lighthouse Gallery displays historic maritime maps."},
                        {"number": 13, "prompt": "What rule applies at Pelican Pier?", "options": ["A. Photography is forbidden", "B. Children must wear lifejackets", "C. Visitors must not feed the seabirds"], "answer": "C", "explanation": "Feeding the seabirds is strictly prohibited to protect their natural diet."},
                        {"number": 14, "prompt": "Who leads the workshops at the Tide Pool Discovery Zone?", "options": ["A. Park volunteers", "B. Marine biologists", "C. Local fishermen"], "answer": "B", "explanation": "Marine biologists run free 30-minute workshops at 11 and 2."},
                        {"number": 15, "prompt": "How can visitors ride the electric shuttle bus for free?", "options": ["A. By booking online a day ahead", "B. By buying lunch at Harbor Café", "C. By showing their entrance wristband"], "answer": "C", "explanation": "Tickets are completely free if you show your entrance wristband."}
                    ]
                },
                {
                    "type": "completion",
                    "instruction": "Questions 16–20: Complete the park visitor notes. Write ONE WORD AND/OR A NUMBER.",
                    "template": """
<ul style="line-height:2.1;padding-left:18px;">
  <li>Volunteers converted the site into a coastal nature reserve in {{16}}.</li>
  <li>The Lighthouse Gallery closes every day at {{17}} p.m.</li>
  <li>Discovery Zone workshops last {{18}} minutes.</li>
  <li>Shaded picnic lawns are located next to the botanical {{19}}.</li>
  <li>The electric shuttle stops every {{20}} minutes.</li>
</ul>
""",
                    "items": [
                        {"number": 16, "answer": ["1998"], "explanation": "Transformed into a nature reserve in 1998."},
                        {"number": 17, "answer": ["5", "five"], "explanation": "Opens daily from 9:30 until 5."},
                        {"number": 18, "answer": ["30", "thirty"], "explanation": "Free thirty-minute workshops."},
                        {"number": 19, "answer": ["conservatory"], "explanation": "Shaded picnic lawns beside the botanical conservatory."},
                        {"number": 20, "answer": ["20", "twenty"], "explanation": "Shuttle loops around all five stops every twenty minutes."}
                    ]
                }
            ]
        },
        {
            "id": "ls-starter1-s3",
            "number": 3,
            "title": "Section 3 — Urban Beekeeping Research Seminar",
            "durationMinutes": 10,
            "questionRange": "21–30",
            "audio": "./assets/audio/listening/s3-urban-bees.mp3",
            "accent": "British & Australian English",
            "questionTypes": ["Multiple Choice", "Matching Decisions", "Note Completion"],
            "transcript": s3_script,
            "questionGroups": [
                {
                    "type": "mcq",
                    "instruction": "Questions 21–24: Choose the correct letter, A, B, or C.",
                    "items": [
                        {"number": 21, "prompt": "What surprised Liam about the rooftop hive statistics?", "options": ["A. Urban bees produce less honey.", "B. City gardens bloom over a longer season than expected.", "C. Countryside farms use fewer flowers."], "answer": "B", "explanation": "Liam says city gardens actually bloom across a longer season."},
                        {"number": 22, "prompt": "What warning did Professor Clark give the students?", "options": ["A. Too many honeybee hives can compete with wild bumblebees.", "B. Rooftop hives violate safety laws.", "C. Their survey sample was too small."], "answer": "A", "explanation": "Overcrowding commercial honeybee hives can create nectar competition with wild bumblebees."},
                        {"number": 23, "prompt": "Where do Maya and Liam decide to put the full resident questionnaire?", "options": ["A. On the opening slide", "B. On a printed handout", "C. In the appendix"], "answer": "C", "explanation": "Liam suggests putting the full questionnaire in the appendix."},
                        {"number": 24, "prompt": "What is the maximum time limit for their seminar presentation?", "options": ["A. 10 minutes", "B. 12 minutes", "C. 15 minutes"], "answer": "B", "explanation": "Maya wants to rehearse so they stay strictly under twelve minutes."}
                    ]
                },
                {
                    "type": "matching",
                    "instruction": "Questions 25–27: Who is responsible for each preparation task? Choose A (Maya), B (Liam), or C (Both).",
                    "options": ["A. Maya", "B. Liam", "C. Both Maya and Liam"],
                    "items": [
                        {"number": 25, "prompt": "Analyzing the survey statistics", "answer": "B", "explanation": "Liam says he has almost finished analyzing the survey data."},
                        {"number": 26, "prompt": "Designing the comparison chart", "answer": "A", "explanation": "Maya says 'I'll design a clear comparison chart tonight'."},
                        {"number": 27, "prompt": "Rehearsing presentation timing tomorrow afternoon", "answer": "C", "explanation": "Maya says 'let's rehearse our timing tomorrow afternoon'."}
                    ]
                },
                {
                    "type": "completion",
                    "instruction": "Questions 28–30: Complete the list of resident barriers. Write ONE WORD ONLY.",
                    "template": """
<ol style="line-height:2.1;padding-left:20px;">
  <li>Fear of bee {{28}}</li>
  <li>Limited {{29}} space</li>
  <li>Uncertainty about pesticide-free {{30}}</li>
</ol>
""",
                    "items": [
                        {"number": 28, "answer": ["stings"], "explanation": "Barrier 1: fear of stings."},
                        {"number": 29, "answer": ["balcony"], "explanation": "Barrier 2: lack of balcony space."},
                        {"number": 30, "answer": ["soil"], "explanation": "Barrier 3: uncertainty about pesticide-free soil."}
                    ]
                }
            ]
        },
        {
            "id": "ls-starter1-s4",
            "number": 4,
            "title": "Section 4 — Deep-Sea Bioluminescence Lecture",
            "durationMinutes": 10,
            "questionRange": "31–40",
            "audio": "./assets/audio/listening/s4-bioluminescence.mp3",
            "accent": "British English",
            "questionTypes": ["Lecture Note Completion"],
            "transcript": s4_script,
            "questionGroups": [
                {
                    "type": "completion",
                    "instruction": "Questions 31–40: Complete the lecture notes below. Write ONE WORD AND/OR A NUMBER for each answer.",
                    "template": """
<div style="line-height:2.15;">
  <p><strong>Habitat:</strong> Sunlight fades rapidly below {{31}} meters (the twilight zone). Over {{32}}% of open midwater animals generate light.</p>
  <p><strong>Chemistry:</strong> Uses a light-emitting compound called {{33}} and an enzyme catalyst (luciferase) reacting with {{34}}, producing almost no {{35}}.</p>
  <p><strong>Color Advantage:</strong> Shorter {{36}} wavelengths travel furthest through clear seawater.</p>
  <p><strong>Three Survival Functions:</strong></p>
  <ul style="padding-left:20px;">
    <li><em>Defense:</em> Deep-water {{37}} release a glowing cloud to startle predators.</li>
    <li><em>Camouflage:</em> Hatchetfish use underside light organs to erase their {{38}} from below.</li>
    <li><em>Predation:</em> Anglerfish lures rely on symbiotic {{39}}.</li>
  </ul>
  <p><strong>Human Applications:</strong> Used in medical {{40}} to track cancer cells and check food safety.</p>
</div>
""",
                    "items": [
                        {"number": 31, "answer": ["200", "two hundred"], "explanation": "Below a depth of two hundred meters."},
                        {"number": 32, "answer": ["75", "seventy-five"], "explanation": "More than seventy-five percent of open midwater animals."},
                        {"number": 33, "answer": ["luciferin"], "explanation": "A light-emitting compound called luciferin."},
                        {"number": 34, "answer": ["oxygen"], "explanation": "When luciferin reacts with oxygen."},
                        {"number": 35, "answer": ["heat"], "explanation": "Wasting virtually no energy as heat."},
                        {"number": 36, "answer": ["blue"], "explanation": "Shorter blue wavelengths travel farther through seawater."},
                        {"number": 37, "answer": ["squid"], "explanation": "Certain deep-water squid eject a luminous cloud."},
                        {"number": 38, "answer": ["silhouette"], "explanation": "Erasing their silhouette from predators gazing upward."},
                        {"number": 39, "answer": ["bacteria"], "explanation": "A glowing lure powered by symbiotic bacteria."},
                        {"number": 40, "answer": ["imaging"], "explanation": "Harmless markers in medical imaging."}
                    ]
                }
            ]
        }
    ]

    write_json(CONTENT / "listening" / "sets" / "starter-pack-01.json", {
        "id": "ls-starter-pack-01",
        "title": "Listening Starter Test 01 (4 Sections)",
        "set": "Starter Pack 01",
        "category": "Starter Tests",
        "durationMinutes": 40,
        "totalQuestions": 40,
        "questionTypes": ["Form Completion", "Multiple Choice", "Note Completion", "Matching Decisions", "Lecture Note Completion"],
        "sections": sections
    })

    # Seed placeholder dictation sets (exact timestamps get populated by generate_starter_audio.py)
    for sec in sections:
        write_json(CONTENT / "dictation" / "sets" / f"dictation-s{sec['number']}.json", {
            "id": f"dc-starter1-s{sec['number']}",
            "title": f"Listening Starter 01 — {sec['title']}",
            "set": "Listening Starter 01",
            "sectionCount": 1,
            "accent": sec["accent"],
            "audio": sec["audio"],
            "sentences": [
                {
                    "id": idx + 1,
                    "speaker": line["speaker"],
                    "start": round(idx * 6.0, 2),
                    "end": round((idx + 1) * 6.0, 2),
                    "text": line["text"]
                }
                for idx, line in enumerate(sec["transcript"])
            ]
        })


# ---------------------------------------------------------------------------
# 4. WRITING (6 Task 1 with crisp SVG Charts + 8 Task 2 + 3 Two-Task Sets)
# ---------------------------------------------------------------------------
def seed_writing_charts() -> None:
    charts = {
        "t1-bar-renewable.svg": """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 380" font-family="Plus Jakarta Sans, Arial, sans-serif">
  <rect width="680" height="380" rx="12" fill="#FFFFFF"/>
  <text x="340" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#18181B">Renewable Electricity Share in Four Countries (2015 vs 2025)</text>
  <text x="340" y="54" text-anchor="middle" font-size="12" fill="#71717A">Percentage of total national electricity generation (%)</text>
  <!-- Legend -->
  <rect x="255" y="68" width="14" height="14" rx="3" fill="#94A3B8"/><text x="275" y="80" font-size="12" font-weight="600" fill="#334155">2015</text>
  <rect x="345" y="68" width="14" height="14" rx="3" fill="#D97706"/><text x="365" y="80" font-size="12" font-weight="600" fill="#334155">2025</text>
  <!-- Gridlines -->
  <g stroke="#E4E4E7" stroke-width="1">
    <line x1="70" y1="310" x2="640" y2="310"/>
    <line x1="70" y1="265" x2="640" y2="265"/>
    <line x1="70" y1="220" x2="640" y2="220"/>
    <line x1="70" y1="175" x2="640" y2="175"/>
    <line x1="70" y1="130" x2="640" y2="130"/>
    <line x1="70" y1="100" x2="640" y2="100" stroke-dasharray="4 4"/>
  </g>
  <!-- Y Labels -->
  <g font-size="11" fill="#71717A" text-anchor="end">
    <text x="60" y="314">0%</text><text x="60" y="269">20%</text><text x="60" y="224">40%</text><text x="60" y="179">60%</text><text x="60" y="134">80%</text>
  </g>
  <!-- Bars (scale: 2.25px per %) -->
  <!-- Denmark: 56% -> 84% -->
  <rect x="105" y="184" width="38" height="126" rx="4" fill="#94A3B8"/><text x="124" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">56%</text>
  <rect x="149" y="121" width="38" height="189" rx="4" fill="#D97706"/><text x="168" y="115" text-anchor="middle" font-size="11" font-weight="700" fill="#B45309">84%</text>
  <text x="146" y="335" text-anchor="middle" font-size="13" font-weight="700" fill="#18181B">Denmark</text>
  <!-- Germany: 31% -> 62% -->
  <rect x="245" y="240" width="38" height="70" rx="4" fill="#94A3B8"/><text x="264" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">31%</text>
  <rect x="289" y="170" width="38" height="140" rx="4" fill="#D97706"/><text x="308" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#B45309">62%</text>
  <text x="286" y="335" text-anchor="middle" font-size="13" font-weight="700" fill="#18181B">Germany</text>
  <!-- Vietnam: 36% -> 51% -->
  <rect x="385" y="229" width="38" height="81" rx="4" fill="#94A3B8"/><text x="404" y="223" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">36%</text>
  <rect x="429" y="195" width="38" height="115" rx="4" fill="#D97706"/><text x="448" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#B45309">51%</text>
  <text x="426" y="335" text-anchor="middle" font-size="13" font-weight="700" fill="#18181B">Vietnam</text>
  <!-- Japan: 16% -> 34% -->
  <rect x="525" y="274" width="38" height="36" rx="4" fill="#94A3B8"/><text x="544" y="268" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">16%</text>
  <rect x="569" y="233" width="38" height="77" rx="4" fill="#D97706"/><text x="588" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#B45309">34%</text>
  <text x="566" y="335" text-anchor="middle" font-size="13" font-weight="700" fill="#18181B">Japan</text>
</svg>
""",
        "t1-line-commute.svg": """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 380" font-family="Plus Jakarta Sans, Arial, sans-serif">
  <rect width="680" height="380" rx="12" fill="#FFFFFF"/>
  <text x="340" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#18181B">Daily Commuters by Transport Mode in Metro City (2005–2025)</text>
  <text x="340" y="54" text-anchor="middle" font-size="12" fill="#71717A">Thousands of daily commuters</text>
  <g stroke="#E4E4E7" stroke-width="1">
    <line x1="75" y1="310" x2="620" y2="310"/>
    <line x1="75" y1="255" x2="620" y2="255"/>
    <line x1="75" y1="200" x2="620" y2="200"/>
    <line x1="75" y1="145" x2="620" y2="145"/>
    <line x1="75" y1="90" x2="620" y2="90"/>
  </g>
  <g font-size="11" fill="#71717A" text-anchor="end">
    <text x="64" y="314">0</text><text x="64" y="259">100k</text><text x="64" y="204">200k</text><text x="64" y="149">300k</text><text x="64" y="94">400k</text>
  </g>
  <g font-size="12" font-weight="600" fill="#334155" text-anchor="middle">
    <text x="100" y="335">2005</text><text x="225" y="335">2010</text><text x="350" y="335">2015</text><text x="475" y="335">2020</text><text x="600" y="335">2025</text>
  </g>
  <!-- Private Car: 310k, 330k, 295k, 240k, 210k -->
  <polyline fill="none" stroke="#DC2626" stroke-width="3.5" points="100,140 225,129 350,148 475,178 600,195"/>
  <!-- Metro Rail: 110k, 145k, 210k, 290k, 365k -->
  <polyline fill="none" stroke="#2563EB" stroke-width="3.5" points="100,250 225,230 350,195 475,151 600,109"/>
  <!-- Cycling: 35k, 48k, 75k, 125k, 160k -->
  <polyline fill="none" stroke="#16A34A" stroke-width="3.5" points="100,291 225,284 350,269 475,241 600,222"/>
  <g fill="#DC2626"><circle cx="100" cy="140" r="4.5"/><circle cx="225" cy="129" r="4.5"/><circle cx="350" cy="148" r="4.5"/><circle cx="475" cy="178" r="4.5"/><circle cx="600" cy="195" r="4.5"/></g>
  <g fill="#2563EB"><circle cx="100" cy="250" r="4.5"/><circle cx="225" cy="230" r="4.5"/><circle cx="350" cy="195" r="4.5"/><circle cx="475" cy="151" r="4.5"/><circle cx="600" cy="109" r="4.5"/></g>
  <g fill="#16A34A"><circle cx="100" cy="291" r="4.5"/><circle cx="225" cy="284" r="4.5"/><circle cx="350" cy="269" r="4.5"/><circle cx="475" cy="241" r="4.5"/><circle cx="600" cy="222" r="4.5"/></g>
  <!-- Legend -->
  <line x1="150" y1="362" x2="176" y2="362" stroke="#2563EB" stroke-width="3.5"/><text x="183" y="366" font-size="12" font-weight="700" fill="#18181B">Metro Rail</text>
  <line x1="295" y1="362" x2="321" y2="362" stroke="#DC2626" stroke-width="3.5"/><text x="328" y="366" font-size="12" font-weight="700" fill="#18181B">Private Car</text>
  <line x1="445" y1="362" x2="471" y2="362" stroke="#16A34A" stroke-width="3.5"/><text x="478" y="366" font-size="12" font-weight="700" fill="#18181B">Cycling</text>
</svg>
""",
        "t1-pie-spending.svg": """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 380" font-family="Plus Jakarta Sans, Arial, sans-serif">
  <rect width="680" height="380" rx="12" fill="#FFFFFF"/>
  <text x="340" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#18181B">Average Household Monthly Budget (2000 vs 2025)</text>
  <!-- Donut 2000 (circumference r=62 -> C=389.56) -->
  <g transform="translate(185,185)">
    <circle r="62" fill="none" stroke="#2563EB" stroke-width="44" stroke-dasharray="125 390" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#D97706" stroke-width="44" stroke-dasharray="109 390" stroke-dashoffset="-125" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#16A34A" stroke-width="44" stroke-dasharray="66 390" stroke-dashoffset="-234" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#9333EA" stroke-width="44" stroke-dasharray="47 390" stroke-dashoffset="-300" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#94A3B8" stroke-width="44" stroke-dasharray="43 390" stroke-dashoffset="-347" transform="rotate(-90)"/>
    <text y="5" text-anchor="middle" font-size="18" font-weight="800" fill="#18181B">2000</text>
  </g>
  <!-- Donut 2025 -->
  <g transform="translate(495,185)">
    <circle r="62" fill="none" stroke="#2563EB" stroke-width="44" stroke-dasharray="164 390" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#D97706" stroke-width="44" stroke-dasharray="78 390" stroke-dashoffset="-164" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#16A34A" stroke-width="44" stroke-dasharray="58 390" stroke-dashoffset="-242" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#9333EA" stroke-width="44" stroke-dasharray="55 390" stroke-dashoffset="-300" transform="rotate(-90)"/>
    <circle r="62" fill="none" stroke="#94A3B8" stroke-width="44" stroke-dasharray="35 390" stroke-dashoffset="-355" transform="rotate(-90)"/>
    <text y="5" text-anchor="middle" font-size="18" font-weight="800" fill="#18181B">2025</text>
  </g>
  <!-- Legend Table -->
  <g font-size="12" fill="#334155">
    <rect x="75" y="305" width="12" height="12" rx="3" fill="#2563EB"/><text x="93" y="315" font-weight="700">Housing (32% → 42%)</text>
    <rect x="260" y="305" width="12" height="12" rx="3" fill="#D97706"/><text x="278" y="315" font-weight="700">Food (28% → 20%)</text>
    <rect x="435" y="305" width="12" height="12" rx="3" fill="#16A34A"/><text x="453" y="315" font-weight="700">Transport (17% → 15%)</text>
    <rect x="135" y="335" width="12" height="12" rx="3" fill="#9333EA"/><text x="153" y="345" font-weight="700">Education &amp; Tech (12% → 14%)</text>
    <rect x="385" y="335" width="12" height="12" rx="3" fill="#94A3B8"/><text x="403" y="345" font-weight="700">Other (11% → 9%)</text>
  </g>
</svg>
""",
        "t1-table-study.svg": """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 340" font-family="Plus Jakarta Sans, Arial, sans-serif">
  <rect width="680" height="340" rx="12" fill="#FFFFFF"/>
  <text x="340" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="#18181B">International University Enrolments by Field (2018 vs 2024)</text>
  <!-- Table Box -->
  <rect x="36" y="58" width="608" height="248" rx="10" fill="#FAFAFA" stroke="#E4E4E7" stroke-width="1.5"/>
  <rect x="36" y="58" width="608" height="44" rx="10" fill="#18181B"/>
  <g font-size="13" font-weight="700" fill="#FFFFFF">
    <text x="58" y="85">Field of Study</text>
    <text x="320" y="85" text-anchor="middle">2018</text>
    <text x="445" y="85" text-anchor="middle">2024</text>
    <text x="570" y="85" text-anchor="middle">% Change</text>
  </g>
  <g font-size="13" fill="#18181B">
    <line x1="36" y1="143" x2="644" y2="143" stroke="#E4E4E7"/>
    <text x="58" y="128" font-weight="700">Computer Science &amp; AI</text><text x="320" y="128" text-anchor="middle">48,200</text><text x="445" y="128" text-anchor="middle">91,600</text><text x="570" y="128" text-anchor="middle" font-weight="700" fill="#15803D">+90.0%</text>
    <line x1="36" y1="184" x2="644" y2="184" stroke="#E4E4E7"/>
    <text x="58" y="169" font-weight="700">Business &amp; Management</text><text x="320" y="169" text-anchor="middle">112,500</text><text x="445" y="169" text-anchor="middle">124,900</text><text x="570" y="169" text-anchor="middle" font-weight="700" fill="#15803D">+11.0%</text>
    <line x1="36" y1="225" x2="644" y2="225" stroke="#E4E4E7"/>
    <text x="58" y="210" font-weight="700">Health &amp; Medicine</text><text x="320" y="210" text-anchor="middle">39,400</text><text x="445" y="210" text-anchor="middle">57,100</text><text x="570" y="210" text-anchor="middle" font-weight="700" fill="#15803D">+44.9%</text>
    <line x1="36" y1="266" x2="644" y2="266" stroke="#E4E4E7"/>
    <text x="58" y="251" font-weight="700">Engineering</text><text x="320" y="251" text-anchor="middle">64,000</text><text x="445" y="251" text-anchor="middle">70,400</text><text x="570" y="251" text-anchor="middle" font-weight="700" fill="#15803D">+10.0%</text>
    <text x="58" y="292" font-weight="700">Humanities &amp; Arts</text><text x="320" y="292" text-anchor="middle">34,800</text><text x="445" y="292" text-anchor="middle">28,500</text><text x="570" y="292" text-anchor="middle" font-weight="700" fill="#DC2626">-18.1%</text>
  </g>
</svg>
""",
        "t1-process-recycling.svg": """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 340" font-family="Plus Jakarta Sans, Arial, sans-serif">
  <rect width="680" height="340" rx="12" fill="#FFFFFF"/>
  <text x="340" y="32" text-anchor="middle" font-size="16" font-weight="700" fill="#18181B">Closed-Loop Process of Recycling Plastic Bottles</text>
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#D97706"/>
    </marker>
  </defs>
  <!-- Top row 1-3 -->
  <rect x="34" y="68" width="170" height="82" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
  <text x="119" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#92400E">1. COLLECTION</text>
  <text x="119" y="118" text-anchor="middle" font-size="11.5" fill="#451A03">Curbside bins &amp; bottle</text>
  <text x="119" y="134" text-anchor="middle" font-size="11.5" fill="#451A03">return machines</text>

  <line x1="204" y1="109" x2="250" y2="109" stroke="#D97706" stroke-width="2.5" marker-end="url(#arr)"/>

  <rect x="255" y="68" width="170" height="82" rx="12" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
  <text x="340" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#1E40AF">2. OPTICAL SORTING</text>
  <text x="340" y="118" text-anchor="middle" font-size="11.5" fill="#1E3A8A">Infrared sensors separate</text>
  <text x="340" y="134" text-anchor="middle" font-size="11.5" fill="#1E3A8A">PET by color &amp; resin</text>

  <line x1="425" y1="109" x2="471" y2="109" stroke="#D97706" stroke-width="2.5" marker-end="url(#arr)"/>

  <rect x="476" y="68" width="170" height="82" rx="12" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>
  <text x="561" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">3. WASH &amp; SHRED</text>
  <text x="561" y="118" text-anchor="middle" font-size="11.5" fill="#14532D">Labels removed; crushed</text>
  <text x="561" y="134" text-anchor="middle" font-size="11.5" fill="#14532D">into clean plastic flakes</text>

  <!-- Down arrow -->
  <line x1="561" y1="150" x2="561" y2="198" stroke="#D97706" stroke-width="2.5" marker-end="url(#arr)"/>

  <!-- Bottom row 6-4 -->
  <rect x="476" y="204" width="170" height="82" rx="12" fill="#FEF2F2" stroke="#C42B1C" stroke-width="2"/>
  <text x="561" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#991B1B">4. MELT &amp; PELLETIZE</text>
  <text x="561" y="254" text-anchor="middle" font-size="11.5" fill="#7F1D1D">Heated at 270°C into</text>
  <text x="561" y="270" text-anchor="middle" font-size="11.5" fill="#7F1D1D">food-grade rPET pellets</text>

  <line x1="476" y1="245" x2="430" y2="245" stroke="#D97706" stroke-width="2.5" marker-end="url(#arr)"/>

  <rect x="255" y="204" width="170" height="82" rx="12" fill="#F5F3FF" stroke="#7C3AED" stroke-width="2"/>
  <text x="340" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#5B21B6">5. BLOW MOLDING</text>
  <text x="340" y="254" text-anchor="middle" font-size="11.5" fill="#4C1D95">Pellets shaped into new</text>
  <text x="340" y="270" text-anchor="middle" font-size="11.5" fill="#4C1D95">bottles &amp; textile fibers</text>

  <line x1="255" y1="245" x2="209" y2="245" stroke="#D97706" stroke-width="2.5" marker-end="url(#arr)"/>

  <rect x="34" y="204" width="170" height="82" rx="12" fill="#ECFEFF" stroke="#0891B2" stroke-width="2"/>
  <text x="119" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#155E75">6. RETAIL &amp; REUSE</text>
  <text x="119" y="254" text-anchor="middle" font-size="11.5" fill="#164E63">Bottled goods returned</text>
  <text x="119" y="270" text-anchor="middle" font-size="11.5" fill="#164E63">to stores &amp; loop repeats</text>

  <line x1="119" y1="204" x2="119" y2="156" stroke="#D97706" stroke-width="2.5" stroke-dasharray="5 4" marker-end="url(#arr)"/>
</svg>
""",
        "t1-map-harbor.svg": """
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 350" font-family="Plus Jakarta Sans, Arial, sans-serif">
  <rect width="680" height="350" rx="12" fill="#FFFFFF"/>
  <text x="340" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#18181B">Redevelopment of Riverside Town Center (2000 vs 2025)</text>
  <!-- Left Map 2000 -->
  <rect x="24" y="48" width="302" height="278" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="175" y="72" text-anchor="middle" font-size="14" font-weight="800" fill="#334155">2000</text>
  <rect x="24" y="274" width="302" height="52" rx="6" fill="#BFDBFE"/><text x="175" y="305" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">BLUE RIVER</text>
  <rect x="40" y="88" width="115" height="68" rx="6" fill="#E2E8F0" stroke="#64748B"/><text x="97" y="126" text-anchor="middle" font-size="11" font-weight="700">Old Textile Factory</text>
  <rect x="180" y="88" width="130" height="68" rx="6" fill="#BBF7D0" stroke="#16A34A"/><text x="245" y="126" text-anchor="middle" font-size="11" font-weight="700">Farmland</text>
  <rect x="40" y="180" width="115" height="72" rx="6" fill="#FED7AA" stroke="#EA580C"/><text x="97" y="220" text-anchor="middle" font-size="11" font-weight="700">Cargo Warehouse</text>
  <rect x="180" y="180" width="130" height="72" rx="6" fill="#FEF08A" stroke="#CA8A04"/><text x="245" y="220" text-anchor="middle" font-size="11" font-weight="700">Surface Car Park</text>

  <!-- Right Map 2025 -->
  <rect x="354" y="48" width="302" height="278" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="505" y="72" text-anchor="middle" font-size="14" font-weight="800" fill="#15803D">2025 (Present)</text>
  <rect x="354" y="274" width="302" height="52" rx="6" fill="#BFDBFE"/><text x="505" y="305" text-anchor="middle" font-size="12" font-weight="700" fill="#1D4ED8">BLUE RIVER + FERRY PIER</text>
  <rect x="370" y="88" width="115" height="68" rx="6" fill="#DDD6FE" stroke="#7C3AED"/><text x="427" y="118" text-anchor="middle" font-size="11" font-weight="700">Design Museum</text><text x="427" y="134" text-anchor="middle" font-size="10" fill="#5B21B6">&amp; Coworking Hub</text>
  <rect x="510" y="88" width="130" height="68" rx="6" fill="#FECACA" stroke="#DC2626"/><text x="575" y="126" text-anchor="middle" font-size="11" font-weight="700">Eco Apartments</text>
  <rect x="370" y="180" width="115" height="72" rx="6" fill="#BAE6FD" stroke="#0284C7"/><text x="427" y="220" text-anchor="middle" font-size="11" font-weight="700">Waterfront Cafés</text>
  <rect x="510" y="180" width="130" height="72" rx="6" fill="#86EFAC" stroke="#15803D"/><text x="575" y="216" text-anchor="middle" font-size="11" font-weight="700">Pedestrian Park</text><text x="575" y="232" text-anchor="middle" font-size="10" fill="#166534">(Underground Parking)</text>
</svg>
"""
    }
    for name, svg in charts.items():
        write_text(IMAGES_WRITING / name, svg)


def seed_writing() -> None:
    seed_writing_charts()

    write_json(CONTENT / "writing" / "_template.json", {
        "id": "wr-t2-example",
        "task": 2,
        "title": "Sample Writing Task 2 Title",
        "year": 2026,
        "essayType": "Opinion (Agree or Disagree)",
        "topic": "Education",
        "durationMinutes": 40,
        "minWords": 250,
        "prompt": "Write the full IELTS Writing prompt here.",
        "outline": [
            {"section": "Introduction", "labelVi": "Mở bài", "ideas": [{"en": "Paraphrase question.", "vi": "Diễn đạt lại đề bài."}]}
        ],
        "samples": [{"band": 8.0, "wordCount": 265, "essay": "Sample essay text..."}]
    })

    task1_prompts = [
        ("t1-bar-renewable", "Renewable Electricity Share in Four Countries (2015 vs 2025)", 2026, "Bar Chart", "Environment",
         "./assets/images/writing/t1-bar-renewable.svg",
         "The bar chart compares the proportion of national electricity generated from renewable sources in Denmark, Germany, Vietnam, and Japan in 2015 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Paraphrase: The chart illustrates the percentage of electricity derived from renewable energy across four nations in 2015 and 2025.", "vi": "Diễn đạt lại đề: Biểu đồ thể hiện tỷ lệ điện năng tái tạo tại 4 quốc gia năm 2015 và 2025."}
             ]},
             {"section": "Overview", "labelVi": "Tổng quan (Overview)", "ideas": [
                 {"en": "All four nations experienced substantial growth over the decade.", "vi": "Cả 4 quốc gia đều tăng trưởng mạnh trong 10 năm."},
                 {"en": "Denmark consistently led by a wide margin, while Japan remained the lowest despite more than doubling.", "vi": "Đan Mạch luôn dẫn đầu, còn Nhật Bản thấp nhất dù tăng hơn gấp đôi."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Châu Âu)", "ideas": [
                 {"en": "Denmark climbed from 56% in 2015 to 84% in 2025, approaching full renewable transition.", "vi": "Đan Mạch tăng từ 56% lên 84%."},
                 {"en": "Germany recorded the sharpest percentage-point jump, doubling from 31% to 62%.", "vi": "Đức tăng gấp đôi từ 31% lên 62%."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Châu Á)", "ideas": [
                 {"en": "Vietnam rose steadily from 36% to just over half (51%), overtaking Germany's 2015 baseline.", "vi": "Việt Nam tăng từ 36% lên 51%."},
                 {"en": "Japan expanded from 16% to 34%, still trailing the other three countries.", "vi": "Nhật Bản tăng từ 16% lên 34% nhưng vẫn thấp nhất."}
             ]}
         ],
         "The bar chart illustrates the share of total electricity produced from renewable sources in Denmark, Germany, Vietnam, and Japan in 2015 and 2025.\n\nOverall, renewable adoption rose significantly across all four countries over the ten-year period. Denmark remained the clear leader in both years, whereas Japan consistently generated the smallest proportion, even though its share more than doubled.\n\nIn Europe, Denmark stood far ahead of the other nations, expanding from 56% in 2015 to an impressive 84% by 2025. Germany witnessed the largest absolute surge of 31 percentage points, exactly doubling its renewable electricity share from 31% to 62% and overtaking Vietnam in the process.\n\nTurning to Asia, Vietnam posted steady progress, climbing by 15 percentage points from 36% to just over half of total generation (51%) in 2025. Japan started from the lowest base at 16%, yet achieved rapid relative growth to reach 34% a decade later."),
        ("t1-line-commute", "Daily Commuters by Transport Mode in Metro City (2005–2025)", 2026, "Line Graph", "Transport",
         "./assets/images/writing/t1-line-commute.svg",
         "The line graph shows the number of daily commuters using metro rail, private cars, and cycling in Metro City between 2005 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "The line graph tracks daily commuter numbers across three modes of transport in Metro City over a 20-year period from 2005 to 2025.", "vi": "Biểu đồ đường theo dõi số người đi làm hằng ngày theo 3 phương tiện giai đoạn 2005–2025."}
             ]},
             {"section": "Overview", "labelVi": "Tổng quan", "ideas": [
                 {"en": "Metro rail and cycling rose dramatically, whereas private car commuting declined after peaking in 2010.", "vi": "Tàu điện ngầm và xe đạp tăng mạnh; ô tô cá nhân giảm sau đỉnh năm 2010."},
                 {"en": "Metro rail overtook private cars around 2018 to become the dominant mode.", "vi": "Tàu điện vượt ô tô cá nhân để trở thành phương tiện chính."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Metro & Ô tô)", "ideas": [
                 {"en": "Private cars began at 310,000 in 2005, peaked at 330,000 in 2010, then dropped steadily to 210,000 in 2025.", "vi": "Ô tô bắt đầu 310k, đạt đỉnh 330k năm 2010 rồi giảm còn 210k."},
                 {"en": "Metro ridership more than tripled from 110,000 to 365,000.", "vi": "Metro tăng hơn gấp 3 từ 110k lên 365k."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Xe đạp)", "ideas": [
                 {"en": "Cycling remained the smallest category throughout, yet surged more than fourfold from 35,000 to 160,000.", "vi": "Xe đạp vẫn thấp nhất nhưng tăng hơn 4 lần từ 35k lên 160k."}
             ]}
         ],
         "The line graph tracks the number of daily commuters using metro rail, private cars, and bicycles in Metro City from 2005 to 2025.\n\nOverall, sustainable transport modes experienced rapid expansion, whereas car commuting contracted after reaching a peak in 2010. Notably, metro rail overtook private cars in the late 2010s to become the city's primary commuting option.\n\nIn 2005, private cars dominated with 310,000 daily users and edged up to 330,000 by 2010. Thereafter, car usage fell steadily to 210,000 in 2025. Conversely, metro rail passengers climbed continuously from 110,000 in 2005 to 290,000 in 2020 before surging to 365,000 at the end of the period.\n\nCycling accounted for the fewest commuters throughout the two decades, yet recorded the fastest proportional rise. Starting at just 35,000 in 2005, bicycle commuting accelerated sharply after 2015 to reach 160,000 daily trips by 2025."),
        ("t1-pie-spending", "Average Household Monthly Budget (2000 vs 2025)", 2025, "Pie Chart", "Economy",
         "./assets/images/writing/t1-pie-spending.svg",
         "The two pie charts compare how an average household allocated its monthly budget across five categories in 2000 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "The pie charts compare the breakdown of average monthly household expenditure across five areas in 2000 and 2025.", "vi": "Hai biểu đồ tròn so sánh cơ cấu chi tiêu hộ gia đình năm 2000 và 2025."}
             ]},
             {"section": "Overview", "labelVi": "Tổng quan", "ideas": [
                 {"en": "Housing remained the largest expense and absorbed a notably larger share by 2025, while food dropped markedly.", "vi": "Nhà ở chiếm tỷ trọng lớn nhất và tăng mạnh, trong khi thực phẩm giảm rõ rệt."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1", "ideas": [
                 {"en": "Housing rose by 10 percentage points from 32% to 42%, while Education & Tech edged up from 12% to 14%.", "vi": "Nhà ở tăng từ 32% lên 42%; Giáo dục & Công nghệ tăng nhẹ 12% → 14%."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2", "ideas": [
                 {"en": "Food fell from 28% to 20%, and Transport and Other declined slightly to 15% and 9% respectively.", "vi": "Thực phẩm giảm từ 28% còn 20%; Giao thông và Khác giảm nhẹ."}
             ]}
         ],
         "The pie charts compare average monthly household spending across five categories in 2000 and 2025.\n\nOverall, housing constituted the single largest outlay in both years and expanded substantially over the quarter century, whereas spending on food declined sharply. Minor shifts occurred across transport, education and technology, and miscellaneous expenses.\n\nIn 2000, housing accounted for nearly a third of household budgets at 32%, followed closely by food at 28%. By 2025, housing costs had surged by ten percentage points to 42%, widening the gap over food, which shrank to exactly one-fifth of total spending.\n\nMeanwhile, education and technology was the only other category to grow, edging up from 12% to 14%. Both transport and other expenses saw modest reductions of two percentage points each, falling from 17% to 15% and from 11% to 9%, respectively."),
        ("t1-table-study", "International University Enrolments by Field (2018 vs 2024)", 2025, "Table", "Education",
         "./assets/images/writing/t1-table-study.svg",
         "The table gives information about international university enrolments across five academic fields in 2018 and 2024, together with percentage changes. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "The table compares international student enrolments across five disciplines in 2018 and 2024.", "vi": "Bảng số liệu so sánh số sinh viên quốc tế ở 5 ngành học năm 2018 và 2024."}
             ]},
             {"section": "Overview", "labelVi": "Tổng quan", "ideas": [
                 {"en": "Four of the five fields expanded, led by a 90% surge in Computer Science & AI, whereas Humanities & Arts was the sole discipline to contract.", "vi": "4/5 ngành tăng trưởng, nổi bật nhất là CS & AI (+90%), riêng Nhân văn & Nghệ thuật giảm."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1", "ideas": [
                 {"en": "Business remained the most populous field (112,500 to 124,900), while Computer Science & AI nearly doubled to 91,600.", "vi": "Kinh doanh đông nhất; CS & AI gần như tăng gấp đôi lên 91,600."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2", "ideas": [
                 {"en": "Health & Medicine jumped 44.9%, Engineering grew 10%, and Humanities dropped 18.1% to 28,500.", "vi": "Y tế tăng 44.9%, Kỹ thuật tăng 10%, Nhân văn giảm 18.1%."}
             ]}
         ],
         "The table compares international university enrolments across five fields of study between 2018 and 2024.\n\nOverall, global student demand grew in four out of five academic fields, with Computer Science and AI experiencing by far the fastest expansion. By contrast, Humanities and Arts was the only sector to lose enrolments, while Business and Management remained the largest overall.\n\nIn 2018, Business attracted 112,500 international students, rising moderately by 11% to 124,900 in 2024. Computer Science and AI recorded the most dramatic trajectory, soaring by 90% from 48,200 to 91,600 and overtaking Engineering to claim second place.\n\nHealth and Medicine also posted robust growth of 44.9%, climbing from 39,400 to 57,100, whereas Engineering rose modestly by 10% to 70,400. Conversely, enrolments in Humanities and Arts fell by 18.1%, dropping from 34,800 to 28,500."),
        ("t1-process-recycling", "Closed-Loop Process of Recycling Plastic Bottles", 2026, "Process", "Environment",
         "./assets/images/writing/t1-process-recycling.svg",
         "The diagram illustrates the closed-loop process by which used plastic bottles are recycled into new products. Summarize the information by selecting and reporting the main features.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "The diagram outlines the six-stage circular process through which used plastic bottles are collected and remanufactured.", "vi": "Sơ đồ mô tả quy trình khép kín 6 bước tái chế chai nhựa."}
             ]},
             {"section": "Overview", "labelVi": "Tổng quan", "ideas": [
                 {"en": "The closed-loop cycle comprises six main stages, transforming discarded bottles via optical sorting, shredding, and high-temperature melting back into retail goods.", "vi": "Quy trình gồm 6 bước chính từ thu gom, phân loại quang học, nghiền rửa, nấu chảy đến đóng chai tái sử dụng."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Bước 1–3)", "ideas": [
                 {"en": "Collection via curbside bins/return machines → infrared optical sorting by color/resin → washing, label removal, and shredding into flakes.", "vi": "Thu gom → phân loại bằng cảm biến hồng ngoại → rửa, bỏ nhãn và nghiền thành mảnh nhựa."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Bước 4–6)", "ideas": [
                 {"en": "Flakes melted at 270°C into food-grade rPET pellets → blow-molded into new bottles/fibers → returned to retail shelves to restart the cycle.", "vi": "Nấu chảy ở 270°C tạo hạt rPET → thổi khuôn chai mới → phân phối lại cửa hàng."}
             ]}
         ],
         "The diagram illustrates the six-stage closed-loop cycle used to recycle discarded plastic bottles into new packaging and textiles.\n\nOverall, the process is completely circular, converting post-consumer waste into clean flakes and food-grade pellets before molding them into fresh products that eventually re-enter the collection stream.\n\nInitially, used bottles are gathered from curbside recycling bins and automated return machines. Next, they undergo optical sorting, where infrared sensors separate PET bottles by color and resin type. In the third stage, labels are stripped away and the bottles are thoroughly washed and shredded into clean plastic flakes.\n\nDuring the fourth stage, these flakes are heated to 270°C and formed into food-grade rPET pellets. Subsequently, blow-molding machines reshape the pellets into new beverage bottles or textile fibers. Finally, the finished bottles are filled and distributed to retail stores, allowing the loop to begin again."),
        ("t1-map-harbor", "Redevelopment of Riverside Town Center (2000 vs 2025)", 2026, "Map", "Urbanization",
         "./assets/images/writing/t1-map-harbor.svg",
         "The two maps show the changes that took place in Riverside Town Center between 2000 and 2025. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "The maps depict the transformation of Riverside Town Center over a 25-year period from 2000 to 2025.", "vi": "Hai bản đồ cho thấy sự thay đổi của trung tâm thị trấn Riverside từ năm 2000 đến 2025."}
             ]},
             {"section": "Overview", "labelVi": "Tổng quan", "ideas": [
                 {"en": "The town shifted from an industrial and agricultural riverfront to a pedestrian-friendly residential, cultural, and leisure hub.", "vi": "Thị trấn chuyển từ khu công nghiệp – nông nghiệp ven sông thành khu dân cư, văn hóa và giải trí thân thiện với người đi bộ."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Phía Bắc)", "ideas": [
                 {"en": "In the northwest, the old textile factory was converted into a Design Museum and Coworking Hub; northeast farmland was replaced by Eco Apartments.", "vi": "Nhà máy dệt cũ thành Bảo tàng Thiết kế & Coworking; đất nông nghiệp thành Căn hộ sinh thái."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Ven sông phía Nam)", "ideas": [
                 {"en": "The cargo warehouse became waterfront cafés, the surface car park was turned into a pedestrian park with underground parking, and a ferry pier was added on Blue River.", "vi": "Kho hàng thành quán cà phê ven sông, bãi xe mặt đất thành công viên đi bộ + bãi đỗ ngầm, thêm bến phà."}
             ]}
         ],
         "The maps illustrate the redevelopment of Riverside Town Center between 2000 and 2025.\n\nOverall, the district underwent a sweeping transition from an industrial and agricultural waterfront into a modern cultural, residential, and pedestrian-oriented hub, while Blue River remained along the southern edge with new ferry connectivity.\n\nIn the northern half, the old textile factory in the northwest was repurposed into a Design Museum and coworking hub. Directly to the east, the open farmland that occupied the northeast corner in 2000 was cleared to make room for a complex of eco apartments.\n\nAlong the southern riverfront, the former cargo warehouse was transformed into waterfront cafés. Adjacent to it, the surface car park was replaced by a green pedestrian park with parking relocated underground, complemented by a new ferry pier along Blue River.")
    ]

    t1_objects = {}
    for slug, title, year, etype, topic, img, prompt, outline, essay in task1_prompts:
        obj = {
            "id": f"wr-{slug}",
            "task": 1,
            "title": title,
            "year": year,
            "essayType": etype,
            "topic": topic,
            "durationMinutes": 20,
            "minWords": 150,
            "chartImage": img,
            "prompt": prompt,
            "outline": outline,
            "scaffolds": [
                {"label": "Introduction (Mở bài)", "starter": "The [chart/diagram/map] illustrates..."},
                {"label": "Overview (Tổng quan)", "starter": "Overall, it is clear that..."},
                {"label": "Body Paragraph 1 (Thân bài 1)", "starter": "Looking at the details, ..."},
                {"label": "Body Paragraph 2 (Thân bài 2)", "starter": "In contrast / Meanwhile, ..."}
            ],
            "samples": [{"band": 8.0, "wordCount": len(essay.split()), "essay": essay}]
        }
        t1_objects[slug] = obj
        write_json(CONTENT / "writing" / "task1" / f"{slug}.json", obj)

    task2_prompts = [
        ("t2-remote-work", "Remote Work vs Traditional Office", 2026, "Opinion (Agree or Disagree)", "Work & Career",
         "Some people believe that working from home brings more benefits to employees and companies than working in a traditional office. To what extent do you agree or disagree?",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Digital collaboration tools have made remote work mainstream worldwide.", "vi": "Công cụ số đã đưa làm việc từ xa trở nên phổ biến."},
                 {"en": "Thesis: Largely agree that remote work yields greater benefits, provided teams maintain intentional communication.", "vi": "Luận điểm: Phần lớn đồng ý làm việc từ xa mang lại nhiều lợi ích hơn nếu duy trì giao tiếp tốt."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Lợi ích)", "ideas": [
                 {"en": "Eliminating daily commutes saves hours each week and reduces burnout and urban traffic emissions.", "vi": "Loại bỏ thời gian đi lại giúp giảm kiệt sức và khí thải giao thông."},
                 {"en": "Companies cut real-estate overhead and recruit top talent across geographic borders.", "vi": "Doanh nghiệp tiết kiệm chi phí văn phòng và tuyển dụng nhân tài toàn cầu."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Hạn chế & giải pháp)", "ideas": [
                 {"en": "Critics warn that remote setups weaken spontaneous mentoring and blur work-life boundaries.", "vi": "Ý kiến trái chiều lo ngại thiếu tương tác trực tiếp và mờ ranh giới công việc – cuộc sống."},
                 {"en": "However, structured hybrid sprints and clear digital boundaries effectively mitigate these drawbacks.", "vi": "Tuy nhiên lịch làm việc linh hoạt và quy tắc rõ ràng có thể khắc phục."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "Reiterate that flexibility, cost savings, and productivity outweigh manageable collaboration hurdles.", "vi": "Khẳng định lại lợi ích vượt trội hơn các thách thức có thể kiểm soát."}
             ]}
         ],
         "The rapid rise of cloud computing and video conferencing has transformed remote work from a rare perk into a mainstream employment model. I largely agree that working from home offers greater advantages to both employees and organizations than traditional office attendance, even though certain collaborative challenges must be managed thoughtfully.\n\nThe most compelling benefit of remote work is the dramatic improvement in time efficiency and employee wellbeing. Eliminating two hours of daily commuting lowers stress, reduces urban carbon emissions, and allows staff to invest time in family, exercise, or personal learning. Simultaneously, employers enjoy substantial savings on commercial office rent and utilities while gaining access to a global talent pool unconstrained by city boundaries.\n\nAdmittedly, skeptics point out that working exclusively from home can erode spontaneous brainstorming and make it harder for junior staff to absorb informal mentoring. Some employees also struggle with social isolation or find it difficult to switch off after hours. Nevertheless, these drawbacks are not inherent flaws of remote work itself; rather, they stem from outdated management habits. Companies that adopt clear asynchronous documentation, periodic in-person workshops, and strict right-to-disconnect policies consistently report high engagement alongside strong output.\n\nIn conclusion, while traditional offices still play a useful role for occasional team building, the productivity gains, cost reductions, and lifestyle flexibility of remote work clearly outweigh its manageable limitations."),
        ("t2-ai-education", "AI Tutors vs Human Teachers in Schools", 2026, "Discussion (Both Views)", "Education",
         "Some people think artificial intelligence tools will eventually replace classroom teachers, while others argue that human teachers remain irreplaceable. Discuss both views and give your own opinion.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "AI tutors now personalize explanations and grade exercises instantaneously.", "vi": "Gia sư AI hiện có thể cá nhân hóa bài giảng và chấm bài tức thì."},
                 {"en": "Thesis: AI is a powerful assistant, yet human teachers remain indispensable for mentorship and emotional growth.", "vi": "Luận điểm: AI là trợ thủ đắc lực, nhưng giáo viên con người không thể thay thế."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Quan điểm AI thay thế)", "ideas": [
                 {"en": "Adaptive algorithms tailor pace and difficulty to each student 24/7 at low marginal cost.", "vi": "Thuật toán thích ứng điều chỉnh tốc độ học 24/7 với chi phí thấp."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Quan điểm giáo viên không thể thay thế)", "ideas": [
                 {"en": "Education goes beyond information transfer—teachers model empathy, ethical judgment, and collaborative debate.", "vi": "Giáo dục không chỉ truyền đạt kiến thức mà còn rèn cảm xúc, đạo đức và kỹ năng xã hội."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "The ideal classroom pairs AI automation with human mentorship.", "vi": "Lớp học lý tưởng kết hợp AI tự động hóa với sự dẫn dắt của giáo viên."}
             ]}
         ],
         "Advances in generative artificial intelligence have sparked intense debate over the future of schooling. While some observers predict that adaptive software will eventually replace classroom teachers, I side with those who believe human educators remain irreplaceable.\n\nProponents of AI-led instruction highlight its remarkable capacity for personalization. In a crowded class of forty students, a single teacher can rarely customize every drill to each learner's exact pace. By contrast, AI platforms can diagnose grammar gaps immediately, offer patient round-the-clock practice, and free schools from administrative grading bottlenecks.\n\nDespite these efficiencies, learning is fundamentally a social and emotional endeavor rather than mere data transfer. Human teachers read subtle signs of discouragement, inspire curiosity through lived stories, and guide students through ethical dilemmas and teamwork. Without a caring adult mentor, vulnerable young learners are far more likely to disengage or rely passively on machine-generated shortcuts.\n\nIn conclusion, although AI tools can dramatically amplify personalized practice, they cannot replicate human empathy or moral guidance. The most effective education systems will use AI to handle routine drills so teachers can devote more energy to inspiring and mentoring students."),
        ("t2-public-transit", "Free Public Transport to Reduce Urban Traffic", 2026, "Advantages & Disadvantages", "Transport",
         "Some cities have decided to make public transport completely free of charge in order to reduce traffic congestion. Do the advantages of this policy outweigh the disadvantages?",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Fare-free public transit has been piloted in several metropolitan areas to curb gridlock.", "vi": "Giao thông công cộng miễn phí đã được thí điểm ở nhiều đô thị để giảm ùn tắc."},
                 {"en": "Thesis: Advantages outweigh disadvantages if funded sustainably alongside service expansion.", "vi": "Luận điểm: Lợi ích vượt trội nếu có nguồn tài trợ bền vững đi kèm nâng cấp chất lượng."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Hạn chế)", "ideas": [
                 {"en": "Heavy fiscal burden on municipal budgets; risk of overcrowding or reduced maintenance funds.", "vi": "Gánh nặng ngân sách thành phố và nguy cơ quá tải, thiếu vốn bảo trì."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Lợi ích vượt trội)", "ideas": [
                 {"en": "Directly supports low-income commuters, cuts air pollution, and lowers healthcare/congestion costs across the city.", "vi": "Hỗ trợ người thu nhập thấp, giảm ô nhiễm không khí và chi phí kẹt xe toàn xã hội."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "When paired with congestion pricing for private cars, free transit yields net social and environmental gains.", "vi": "Khi kết hợp thu phí ô tô vào nội đô, giao thông công cộng miễn phí mang lại lợi ích ròng rõ rệt."}
             ]}
         ],
         "In an effort to relieve chronic traffic congestion, several cities have abolished fares on buses and trains. Although fare-free public transport creates fiscal pressures, I believe its social and environmental advantages outweigh the drawbacks when implemented alongside targeted urban policies.\n\nThe primary disadvantage of eliminating fares is the immediate loss of operating revenue. Municipal governments must cover maintenance, driver wages, and fleet expansion through higher local taxes or reallocations from other public services. Furthermore, if ridership surges without matching increases in bus frequency, commuters may face uncomfortable overcrowding.\n\nNevertheless, the broader payoffs are substantial. Removing financial barriers dramatically improves mobility for students, seniors, and low-income workers, stimulating local retail and employment. Even a modest shift away from private cars cuts particulate air pollution, lowers road-maintenance bills, and saves thousands of productive hours otherwise lost in gridlock. Cities can finance these networks fairly through congestion charges on private vehicles and commercial parking levies.\n\nIn conclusion, while budget sustainability demands careful planning, free public transport delivers far-reaching economic, social, and ecological dividends that outweigh its costs."),
        ("t2-urban-loneliness", "Causes and Solutions of Social Isolation in Modern Cities", 2025, "Problem & Solution", "Society",
         "Despite living closer together than ever before, many residents of large cities experience growing feelings of loneliness and social isolation. What are the main causes of this problem, and what measures can be taken to solve it?",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "High-density urban living paradoxically coincides with rising loneliness.", "vi": "Sống ở đô thị mật độ cao nhưng tỷ lệ cô đơn lại tăng."},
                 {"en": "Outline: Driven by long working hours and screen-mediated lifestyles; solvable via walkable third places and community programs.", "vi": "Nguyên nhân từ áp lực công việc & màn hình số; giải pháp qua không gian công cộng và chương trình cộng đồng."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Nguyên nhân)", "ideas": [
                 {"en": "High living costs force long working hours; residents migrate away from extended families and substitute social media for real contact.", "vi": "Chi phí sống cao buộc làm việc nhiều giờ, xa gia đình và thay tương tác thật bằng mạng xã hội."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Giải pháp)", "ideas": [
                 {"en": "Planners should invest in accessible parks, libraries, and neighborhood hubs; employers and schools can encourage local volunteering and hobby clubs.", "vi": "Quy hoạch công viên, thư viện, nhà văn hóa và khuyến khích câu lạc bộ, tình nguyện địa phương."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "Combining human-centered urban design with healthier digital habits can rebuild genuine community bonds.", "vi": "Kết hợp thiết kế đô thị lấy con người làm trung tâm và thói quen số lành mạnh."}
             ]}
         ],
         "One of the sharpest ironies of contemporary life is that millions of people packed into bustling metropolises feel profoundly disconnected. This epidemic of urban loneliness stems largely from economic pressure and digital substitution, yet thoughtful urban planning and community initiatives can reverse it.\n\nTwo key forces drive isolation in big cities. First, steep housing costs compel young adults to work exhausting hours and relocate far from extended family networks, leaving scant energy for neighborhood friendships. Second, smartphones and delivery apps allow residents to work, shop, and seek entertainment without exchanging a single word face-to-face, replacing deep belonging with shallow online scrolling.\n\nAddressing this issue requires action from both city planners and citizens. Municipalities should prioritize free 'third places'—shaded pocket parks, public libraries, and mixed-use plazas—where neighbors naturally cross paths without having to spend money. Meanwhile, community centers and workplaces can sponsor weekly sports leagues, language exchanges, and intergenerational volunteering schemes that give newcomers an easy entry point into local friendships.\n\nIn conclusion, urban isolation is not an inevitable byproduct of population density. By designing welcoming public spaces and nurturing offline communal routines, cities can become vibrant networks of genuine connection."),
        ("t2-plastic-tax", "Taxing Single-Use Plastics vs Public Education", 2026, "Opinion (Agree or Disagree)", "Environment",
         "Imposing heavy taxes on single-use plastic products is the most effective way to protect the environment. To what extent do you agree or disagree?",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Single-use plastics clog waterways and persist for centuries.", "vi": "Nhựa dùng một lần gây ô nhiễm nguồn nước hàng trăm năm."},
                 {"en": "Thesis: Partly agree—taxes trigger fast behavioral change, yet affordable alternatives and producer responsibility are equally vital.", "vi": "Luận điểm: Đồng ý một phần—thuế tạo thay đổi nhanh nhưng cần giải pháp thay thế giá rẻ và trách nhiệm doanh nghiệp."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Hiệu quả của thuế)", "ideas": [
                 {"en": "Bag levies in countries like Ireland and the UK slashed single-use bag consumption by over 80% within years.", "vi": "Phí túi nhựa giúp giảm hơn 80% lượng tiêu thụ tại nhiều nước."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Cần kết hợp giải pháp khác)", "ideas": [
                 {"en": "Taxes alone burden low-income households unless paired with reusable infrastructure and strict packaging rules for manufacturers.", "vi": "Chỉ đánh thuế sẽ gây gánh nặng cho người thu nhập thấp nếu thiếu hạ tầng tái sử dụng và quy định nhà sản xuất."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "Plastic taxes are a potent catalyst, best deployed within a broader circular-economy toolkit.", "vi": "Thuế nhựa là chất xúc tác mạnh khi kết hợp trong chiến lược kinh tế tuần hoàn."}
             ]}
         ],
         "Plastic waste has become one of the most visible ecological crises of the twenty-first century. While I agree that taxing single-use plastics is an exceptionally effective catalyst for reducing consumption, I contend that lasting progress also depends on manufacturer regulation and affordable reusable alternatives.\n\nFinancial disincentives work swiftly because they alter everyday habits at the point of purchase. Whenever governments introduce even modest fees on disposable carrier bags or beverage cups, shoppers rapidly adopt reusable totes and tumblers. Furthermore, revenue collected from plastic taxes can be ring-fenced to upgrade municipal recycling facilities and clean up polluted rivers.\n\nHowever, taxation alone is insufficient if consumers have no practical substitutes. Much plastic waste originates upstream in supermarket food packaging rather than consumer choice. Without strict laws requiring corporations to redesign packaging with biodegradable or refillable materials, heavy taxes risk penalizing lower-income families while leaving industrial output untouched.\n\nIn conclusion, taxing single-use plastics delivers immediate behavioral gains, yet it achieves maximum environmental impact only when combined with corporate packaging standards and accessible refill infrastructure."),
        ("t2-gap-year", "Taking a Gap Year Before University", 2025, "Two-Part Question", "Education",
         "In many countries, young people choose to take a year off between finishing high school and starting university to work or travel. Why is this trend becoming more common, and is it a positive or negative development?",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Gap years have gained popularity worldwide among high-school graduates.", "vi": "Gap year ngày càng phổ biến với học sinh tốt nghiệp THPT."},
                 {"en": "Thesis: Driven by academic burnout and desire for career clarity; overall a highly positive trend when planned purposefully.", "vi": "Xuất phát từ áp lực học tập và nhu cầu định hướng; nhìn chung rất tích cực nếu có kế hoạch rõ ràng."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Nguyên nhân)", "ideas": [
                 {"en": "Intense exam pressure leaves teenagers exhausted; high tuition makes choosing the wrong major financially risky.", "vi": "Áp lực thi cử kéo dài và học phí đại học cao khiến người trẻ muốn chắc chắn khi chọn ngành."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Đánh giá tích cực)", "ideas": [
                 {"en": "Internships, part-time jobs, and travel foster maturity, financial literacy, and sharper motivation upon entering university.", "vi": "Thực tập, làm thêm và trải nghiệm giúp trưởng thành, hiểu tài chính và có động lực học tập cao hơn."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "A structured gap year is a worthwhile investment rather than a wasted delay.", "vi": "Một năm gap year có định hướng là khoản đầu tư xứng đáng."}
             ]}
         ],
         "An increasing number of school leavers now postpone university enrolment for twelve months to gain work experience, volunteer, or travel abroad. This shift stems primarily from rising academic pressure and tuition costs, and I consider it a largely positive development provided the year is used purposefully.\n\nTwo practical motives explain the trend. First, twelve consecutive years of exam-driven schooling leave many eighteen-year-olds mentally fatigued and uncertain about their passions. Second, with university degrees becoming increasingly expensive, young people are reluctant to rush into a four-year major they might later regret. Spending a year shadowing professionals or earning money offers crucial real-world perspective.\n\nWhen structured thoughtfully, a gap year delivers lasting personal and academic benefits. Teenagers who manage their own budgets, navigate unfamiliar cultures, or handle workplace deadlines arrive on campus far more self-reliant and focused than peers who transition straight from high school. Although critics worry students may lose study momentum, universities consistently report that gap-year entrants achieve strong grades and lower dropout rates.\n\nIn conclusion, the growing appeal of gap years reflects a sensible desire for maturity and informed career choices, making it an overwhelmingly constructive trend."),
        ("t2-preventive-health", "Funding Preventive Healthcare vs Hospital Treatment", 2025, "Opinion (Agree or Disagree)", "Health",
         "Governments should spend more money on preventing diseases through healthy lifestyle campaigns than on treating people who are already ill. To what extent do you agree or disagree?",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Chronic lifestyle illnesses strain national healthcare budgets globally.", "vi": "Bệnh mạn tính do lối sống đang tạo gánh nặng cho ngân sách y tế."},
                 {"en": "Thesis: Strongly agree on boosting preventive investment while safeguarding essential hospital care.", "vi": "Đồng ý tăng mạnh đầu tư phòng bệnh nhưng vẫn đảm bảo điều trị cấp thiết."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Lợi ích phòng bệnh)", "ideas": [
                 {"en": "Vaccination, nutrition education, and walkable sports parks prevent diabetes and heart disease at a fraction of surgical costs.", "vi": "Tiêm chủng, giáo dục dinh dưỡng và công viên thể thao tiết kiệm chi phí hơn nhiều so với điều trị."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Cân bằng điều trị)", "ideas": [
                 {"en": "Hospital funding cannot be slashed recklessly since emergencies and genetic illnesses still require modern equipment.", "vi": "Không thể cắt giảm quá mức bệnh viện vì cấp cứu và bệnh di truyền vẫn cần thiết bị hiện đại."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "Shifting incremental funding toward prevention creates healthier citizens and more resilient hospitals.", "vi": "Ưu tiên mở rộng ngân sách phòng bệnh giúp giảm tải bệnh viện về dài hạn."}
             ]}
         ],
         "Rising rates of diabetes, obesity, and cardiovascular disease have pushed public healthcare systems to their financial limits. I strongly agree that governments should allocate a significantly larger share of health budgets to disease prevention, while still maintaining robust hospital care for unavoidable illnesses.\n\nInvesting in prevention is both more humane and far more cost-effective than late-stage treatment. Funding clean cycling lanes, nutritious school lunches, regular health screenings, and anti-smoking campaigns tackles root causes before conditions escalate into expensive surgeries or lifelong medication. A healthier workforce also suffers fewer sick days, boosting national productivity.\n\nOf course, prioritizing prevention must not come at the expense of emergency wards or specialized care for genetic and acute conditions. Rather, prevention works as a long-term pressure valve: every chronic illness averted frees up hospital beds, doctors, and funding for patients whose conditions genuinely require intensive clinical treatment.\n\nIn conclusion, rebalancing healthcare budgets toward preventive public health is the smartest way to protect citizen wellbeing and keep medical systems financially sustainable."),
        ("t2-cultural-heritage", "Preserving Historic Buildings vs Modern Urban Development", 2026, "Discussion (Both Views)", "Urbanization",
         "Some people argue that historic buildings should be preserved at all costs, while others believe they should be replaced with modern structures to meet housing and business needs. Discuss both views and give your own opinion.",
         [
             {"section": "Introduction", "labelVi": "Mở bài", "ideas": [
                 {"en": "Growing cities constantly face tension between heritage conservation and urban density.", "vi": "Đô thị phát triển luôn đối mặt mâu thuẫn giữa bảo tồn di sản và mở rộng không gian."},
                 {"en": "Thesis: Rather than choosing extremes, cities should protect landmark heritage through adaptive reuse while permitting modern development elsewhere.", "vi": "Nên bảo tồn các công trình tiêu biểu bằng tái sử dụng thích ứng và phát triển hiện đại ở khu vực phù hợp."}
             ]},
             {"section": "Body 1", "labelVi": "Thân bài 1 (Phát triển hiện đại)", "ideas": [
                 {"en": "Dilapidated old structures are energy-inefficient and occupy prime transit land needed for affordable apartments.", "vi": "Công trình cũ xuống cấp tốn năng lượng và chiếm đất trung tâm cần cho nhà ở."}
             ]},
             {"section": "Body 2", "labelVi": "Thân bài 2 (Bảo tồn di sản)", "ideas": [
                 {"en": "Historic architecture anchors cultural identity, attracts tourism, and can be retrofitted into cafés, museums, and studios.", "vi": "Kiến trúc lịch sử giữ bản sắc văn hóa, thu hút du lịch và có thể cải tạo thành bảo tàng, studio."}
             ]},
             {"section": "Conclusion", "labelVi": "Kết bài", "ideas": [
                 {"en": "Selective preservation and adaptive reuse allow cities to grow without erasing their soul.", "vi": "Bảo tồn có chọn lọc giúp đô thị phát triển mà không đánh mất linh hồn."}
             ]}
         ],
         "Rapidly growing cities frequently confront a difficult dilemma: whether to safeguard historic architecture or clear prime land for modern towers. While urban density is undeniably vital, I believe selective conservation paired with adaptive reuse strikes the wisest balance.\n\nAdvocates of redevelopment point out that aging, uninsulated structures consume excessive energy and cost fortunes to maintain. In cities facing acute housing shortages, replacing derelict low-rise buildings with energy-efficient apartments and transit hubs directly improves everyday affordability for thousands of residents.\n\nConversely, demolition carried too far leaves cities looking sterile and indistinguishable. Landmark heritage buildings anchor collective memory, showcase irreplaceable craftsmanship, and draw cultural tourism that enriches local businesses. Increasingly, architects demonstrate that preservation need not freeze buildings in time: old warehouses and townhouses can be retrofitted with modern insulation and transformed into vibrant libraries, galleries, and coworking spaces.\n\nIn conclusion, while unsafe structures of little historical merit should give way to modern housing, architecturally significant buildings deserve thoughtful preservation so cities can modernize without erasing their cultural identity.")
    ]

    t2_objects = {}
    for slug, title, year, etype, topic, prompt, outline, essay in task2_prompts:
        obj = {
            "id": f"wr-{slug}",
            "task": 2,
            "title": title,
            "year": year,
            "essayType": etype,
            "topic": topic,
            "durationMinutes": 40,
            "minWords": 250,
            "prompt": prompt,
            "outline": outline,
            "scaffolds": [
                {"label": "Introduction (Mở bài)", "starter": "In recent decades, ... While some argue that ..., I believe that ..."},
                {"label": "Body Paragraph 1 (Thân bài 1)", "starter": "On the one hand / First and foremost, ... For example, ..."},
                {"label": "Body Paragraph 2 (Thân bài 2)", "starter": "On the other hand / Furthermore, ... Consequently, ..."},
                {"label": "Conclusion (Kết bài)", "starter": "In conclusion, although ..., it is clear that ..."}
            ],
            "samples": [{"band": 8.0, "wordCount": len(essay.split()), "essay": essay}]
        }
        t2_objects[slug] = obj
        write_json(CONTENT / "writing" / "task2" / f"{slug}.json", obj)

    # 3 Full Two-Task 60-minute sets
    two_tasks = [
        ("two-task-01", "Full Writing Mock 01 — Renewable Energy & Remote Work", 2026, "t1-bar-renewable", "t2-remote-work"),
        ("two-task-02", "Full Writing Mock 02 — Urban Commuting & Free Public Transit", 2026, "t1-line-commute", "t2-public-transit"),
        ("two-task-03", "Full Writing Mock 03 — Plastic Recycling & Plastic Taxes", 2026, "t1-process-recycling", "t2-plastic-tax"),
    ]
    for slug, title, year, t1_slug, t2_slug in two_tasks:
        write_json(CONTENT / "writing" / "two-task" / f"{slug}.json", {
            "id": f"wr-{slug}",
            "title": title,
            "year": year,
            "durationMinutes": 60,
            "task1": t1_objects[t1_slug],
            "task2": t2_objects[t2_slug]
        })


# ---------------------------------------------------------------------------
# 5. VOCABULARY (8 Topic Packs, ~120 Band 7.0–8.5 Words)
# ---------------------------------------------------------------------------
def seed_vocab() -> None:
    write_json(CONTENT / "vocab" / "_template.json", {
        "id": "vc-template",
        "topic": "Topic Name",
        "topicVi": "Tên chủ đề",
        "level": "Band 7.5+",
        "words": [
            {
                "word": "mitigate",
                "ipa": "/ˈmɪt.ɪ.ɡeɪt/",
                "pos": "verb",
                "meaningVi": "giảm nhẹ, làm dịu bớt",
                "meaningEn": "to make something less harmful, unpleasant, or bad",
                "example": "Urban trees help mitigate extreme summer heat in dense cities.",
                "collocations": ["mitigate risks", "mitigate climate change"]
            }
        ]
    })

    packs = [
        ("environment", "Environment & Climate", "Môi trường & Khí hậu", "Band 7.5+", [
            ("mitigate", "/ˈmɪt.ɪ.ɡeɪt/", "v.", "giảm thiểu, làm dịu bớt", "make less severe or painful", "Planting urban trees helps mitigate the heat island effect."),
            ("biodegradable", "/ˌbaɪ.əʊ.dɪˈɡreɪ.də.bəl/", "adj.", "có thể phân hủy sinh học", "capable of being decomposed naturally", "Supermarkets are switching to biodegradable packaging."),
            ("carbon footprint", "/ˈkɑː.bən ˈfʊt.prɪnt/", "n.", "dấu chân carbon", "total greenhouse gases generated by actions", "Taking trains significantly lowers your carbon footprint."),
            ("conservation", "/ˌkɒn.səˈveɪ.ʃən/", "n.", "sự bảo tồn", "protection of natural environments and wildlife", "Marine conservation zones protect endangered coral reefs."),
            ("deforestation", "/diːˌfɒr.ɪˈsteɪ.ʃən/", "n.", "nạn phá rừng", "clearing of forests on a massive scale", "Illegal logging accelerates tropical deforestation."),
            ("renewable", "/rɪˈnjuː.ə.bəl/", "adj.", "tái tạo được", "naturally replenished energy source", "Solar and wind power are the fastest-growing renewable sources."),
            ("ecosystem", "/ˈiː.kəʊˌsɪs.təm/", "n.", "hệ sinh thái", "biological community of interacting organisms", "Plastic runoff disrupts delicate river ecosystems."),
            ("sustainable", "/səˈsteɪ.nə.bəl/", "adj.", "bền vững", "able to be maintained without depleting resources", "Cities must invest in sustainable public transit."),
            ("emissions", "/ɪˈmɪʃ.ənz/", "n.", "khí thải", "production and discharge of gas or radiation", "Stricter laws aim to halve industrial emissions by 2035."),
            ("permeable", "/ˈpɜː.mi.ə.bəl/", "adj.", "thấm nước được", "allowing liquids or gases to pass through", "Permeable paving reduces flash flooding after heavy storms."),
            ("biodiversity", "/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/", "n.", "đa dạng sinh học", "variety of plant and animal life in a habitat", "Urban wildflower meadows boost pollinator biodiversity."),
            ("disposable", "/dɪˈspəʊ.zə.bəl/", "adj.", "dùng một lần", "intended to be thrown away after one use", "Many cafés now charge extra for disposable cups."),
            ("contamination", "/kənˌtæm.ɪˈneɪ.ʃən/", "n.", "sự ô nhiễm, nhiễm bẩn", "presence of unwanted polluting substances", "Bioluminescent tests quickly detect water contamination."),
            ("resilient", "/rɪˈzɪl.i.ənt/", "adj.", "có sức chống chịu tốt", "able to withstand or recover quickly from difficulty", "Climate-resilient infrastructure protects coastal towns."),
            ("ecological", "/ˌiː.kəˈlɒdʒ.ɪ.kəl/", "adj.", "thuộc sinh thái", "relating to the environment and organisms", "Careless dredging caused severe ecological damage.")
        ]),
        ("education", "Education & Learning", "Giáo dục & Học tập", "Band 7.5+", [
            ("curriculum", "/kəˈrɪk.jə.ləm/", "n.", "chương trình giảng dạy", "subjects comprising a course of study", "Financial literacy should be part of the secondary curriculum."),
            ("pedagogy", "/ˈped.ə.ɡɒdʒ.i/", "n.", "phương pháp sư phạm", "the method and practice of teaching", "Modern pedagogy emphasizes active problem-solving over rote drills."),
            ("retention", "/rɪˈten.ʃən/", "n.", "khả năng ghi nhớ", "continued possession or recall of knowledge", "Spaced retrieval dramatically improves long-term retention."),
            ("literacy", "/ˈlɪt.ər.ə.si/", "n.", "trình độ hiểu biết / biết chữ", "competence or knowledge in a specified area", "Digital media literacy helps students spot misinformation."),
            ("self-directed", "/ˌself.daɪˈrek.tɪd/", "adj.", "tự định hướng", "guided by oneself without constant supervision", "Self-directed learners set clear weekly revision targets."),
            ("mentorship", "/ˈmen.tɔː.ʃɪp/", "n.", "sự cố vấn, hướng dẫn", "guidance provided by an experienced mentor", "Strong mentorship accelerates early career confidence."),
            ("tuition", "/tjuːˈɪʃ.ən/", "n.", "học phí", "fee charged for academic instruction", "Rising university tuition makes scholarships vital."),
            ("extracurricular", "/ˌek.strə.kəˈrɪk.jə.lər/", "adj.", "ngoại khóa", "outside the regular academic course", "Debate clubs are valuable extracurricular activities."),
            ("proficient", "/prəˈfɪʃ.ənt/", "adj.", "thành thạo", "competent or skilled in doing something", "Consistent daily listening builds proficient comprehension."),
            ("cognitive", "/ˈkɒɡ.nə.tɪv/", "adj.", "thuộc nhận thức", "relating to mental processes of acquiring knowledge", "Bilingualism strengthens cognitive flexibility."),
            ("enrolment", "/ɪnˈrəʊl.mənt/", "n.", "sự ghi danh, tuyển sinh", "official registration in a course or institution", "International enrolment in computer science surged by 90%."),
            ("dropout", "/ˈdrɒp.aʊt/", "n.", "người bỏ học", "person who abandons a course of study", "Supportive advising helps lower college dropout rates."),
            ("plagiarism", "/ˈpleɪ.dʒər.ɪ.zəm/", "n.", "đạo văn", "taking someone else's work as one's own", "Universities enforce strict penalties for academic plagiarism."),
            ("discipline", "/ˈdɪs.ə.plɪn/", "n.", "kỷ luật / ngành học", "branch of knowledge or controlled behavior", "Wayfinding is a sophisticated navigational discipline."),
            ("aptitude", "/ˈæp.tɪ.tjuːd/", "n.", "năng khiếu", "natural ability to do something well", "Early exposure uncovers a child's musical aptitude.")
        ]),
        ("technology", "Technology & AI", "Công nghệ & Trí tuệ nhân tạo", "Band 7.5+", [
            ("algorithm", "/ˈæl.ɡə.rɪ.ðəm/", "n.", "thuật toán", "set of rules followed in calculations by a computer", "Streaming algorithms recommend music tailored to your mood."),
            ("automation", "/ˌɔː.təˈmeɪ.ʃən/", "n.", "tự động hóa", "use of largely automatic equipment in operations", "Automation handles repetitive tasks while creating new tech roles."),
            ("indispensable", "/ˌɪn.dɪˈspen.sə.bəl/", "adj.", "không thể thiếu", "absolutely necessary", "Cloud backups have become indispensable for remote teams."),
            ("obsolete", "/ˌɒb.səˈliːt/", "adj.", "lỗi thời", "no longer produced or used; out of date", "Streaming platforms rendered optical discs nearly obsolete."),
            ("innovative", "/ˈɪn.ə.və.tɪv/", "adj.", "đổi mới, sáng tạo", "featuring new methods or original ideas", "Innovative cool-roof coatings lower summer electricity bills."),
            ("cybersecurity", "/ˌsaɪ.bə.sɪˈkjʊə.rə.ti/", "n.", "an ninh mạng", "protection of digital systems from attacks", "Banks invest heavily in cybersecurity to guard user data."),
            ("disruptive", "/dɪsˈrʌp.tɪv/", "adj.", "mang tính đột phá / gây gián đoạn", "radically changing an existing industry", "Generative AI is a disruptive force in software development."),
            ("intuitive", "/ɪnˈtjuː.ɪ.tɪv/", "adj.", "trực quan, dễ dùng", "easy to understand and use without instruction", "An intuitive interface reduces friction for first-time learners."),
            ("privacy", "/ˈprɪv.ə.si/", "n.", "quyền riêng tư", "state of being free from unwanted surveillance", "Strict data-privacy laws protect citizens from tracking."),
            ("digital divide", "/ˈdɪdʒ.ɪ.təl dɪˈvaɪd/", "n.", "khoảng cách số", "gulf between those with and without internet access", "Rural broadband projects aim to narrow the digital divide."),
            ("autonomous", "/ɔːˈtɒn.ə.məs/", "adj.", "tự hành, tự chủ", "acting independently without human control", "Autonomous electric shuttles are being tested in campuses."),
            ("misinformation", "/ˌmɪs.ɪn.fəˈmeɪ.ʃən/", "n.", "thông tin sai lệch", "false or inaccurate information spread online", "Fact-checking portals help curb viral misinformation."),
            ("efficiency", "/ɪˈfɪʃ.ən.si/", "n.", "hiệu suất", "achieving maximum output with minimum wasted effort", "Optical sensors boost recycling sorting efficiency."),
            ("immersive", "/ɪˈmɜː.sɪv/", "adj.", "nhập vai, sống động", "deeply engaging and surrounding the user", "Podcasts offer an immersive way to absorb natural English."),
            ("breakthrough", "/ˈbreɪk.θruː/", "n.", "bước đột phá", "sudden dramatic and important discovery", "Battery breakthroughs are extending electric vehicle range.")
        ]),
        ("urbanization", "Cities & Urbanization", "Đô thị hóa & Thành phố", "Band 7.5+", [
            ("infrastructure", "/ˈɪn.frə.strʌk.tʃər/", "n.", "cơ sở hạ tầng", "basic physical systems like roads and power", "Modern rail infrastructure eases highway bottlenecks."),
            ("congestion", "/kənˈdʒes.tʃən/", "n.", "sự tắc nghẽn", "overcrowding of traffic on roads", "Congestion charges encourage commuters to take the metro."),
            ("metropolitan", "/ˌmet.rəˈpɒl.ɪ.tən/", "adj.", "thuộc đô thị lớn", "relating to a large dense city and suburbs", "Metropolitan regions often experience warmer night temperatures."),
            ("pedestrianize", "/pəˈdes.tri.ə.naɪz/", "v.", "chuyển thành phố đi bộ", "make a street free of motor vehicles", "City planners decided to pedestrianize the historic waterfront."),
            ("redevelopment", "/ˌriː.dɪˈvel.əp.mənt/", "n.", "sự tái phát triển", "rebuilding or renovating an urban area", "Harbor redevelopment turned old warehouses into cafés."),
            ("commuter", "/kəˈmjuː.tər/", "n.", "người đi làm hằng ngày", "person who travels regularly to work", "Thousands of daily commuters rely on the suburban train."),
            ("affordability", "/əˌfɔː.dəˈbɪl.ə.ti/", "n.", "khả năng chi trả", "extent to which something is reasonably priced", "Housing affordability is a pressing issue for young graduates."),
            ("gentrification", "/ˌdʒen.trɪ.fɪˈkeɪ.ʃən/", "n.", "sự chỉnh trang làm tăng giá khu phố", "renovation that raises property values and displaces locals", "Rapid gentrification can push out longtime family shops."),
            ("amenities", "/əˈmiː.nə.tiz/", "n.", "tiện ích công cộng", "useful features or facilities of a place", "Residents appreciate local amenities like libraries and parks."),
            ("high-density", "/ˌhaɪ ˈden.sə.ti/", "adj.", "mật độ cao", "closely compacted housing or population", "High-density neighborhoods work best near transit lines."),
            ("preservation", "/ˌprez.əˈveɪ.ʃən/", "n.", "sự bảo tồn di sản", "maintaining historic sites in their original state", "Heritage preservation protects a city's architectural soul."),
            ("retrofit", "/ˈret.rəʊ.fɪt/", "v.", "cải tạo nâng cấp", "add new technology or insulation to an older building", "Architects can retrofit old factories into modern studios."),
            ("urban sprawl", "/ˈɜː.bən sprɔːl/", "n.", "sự mở rộng đô thị dàn trải", "uncontrolled expansion of urban areas", "Unchecked urban sprawl encroaches on fertile farmland."),
            ("walkable", "/ˈwɔː.kə.bəl/", "adj.", "thuận tiện đi bộ", "safe and pleasant to travel on foot", "Walkable neighborhoods foster spontaneous social interaction."),
            ("vibrant", "/ˈvaɪ.brənt/", "adj.", "sôi động, đầy sức sống", "full of energy and enthusiasm", "Night markets give the downtown district a vibrant atmosphere.")
        ]),
        ("work-economy", "Work & Economy", "Công việc & Kinh tế", "Band 7.5+", [
            ("productivity", "/ˌprɒd.ʌkˈtɪv.ə.ti/", "n.", "năng suất", "rate of output per unit of effort or time", "Focused time-blocking noticeably increases daily productivity."),
            ("burnout", "/ˈbɜːn.aʊt/", "n.", "kiệt sức nghề nghiệp", "physical or mental collapse caused by overwork", "Clear work-life boundaries protect staff from burnout."),
            ("overhead", "/ˈəʊ.və.hed/", "n.", "chi phí vận hành cố định", "ongoing business expenses like rent and utilities", "Hybrid work helped startups cut commercial office overhead."),
            ("entrepreneur", "/ˌɒn.trə.prəˈnɜːr/", "n.", "doanh nhân khởi nghiệp", "person who sets up a business taking financial risk", "Young entrepreneurs leverage e-commerce to reach global buyers."),
            ("incentive", "/ɪnˈsen.tɪv/", "n.", "động lực / chính sách khuyến khích", "something that motivates action", "Tax incentives encourage firms to install rooftop solar panels."),
            ("fluctuate", "/ˈflʌk.tʃu.eɪt/", "v.", "dao động, biến động", "rise and fall irregularly in number or amount", "Fuel prices often fluctuate during geopolitical tensions."),
            ("revenue", "/ˈrev.ən.juː/", "n.", "doanh thu / ngân sách thu", "income generated by a company or government", "Congestion charges generate revenue for better bus fleets."),
            ("expenditure", "/ɪkˈspen.dɪ.tʃər/", "n.", "chi tiêu", "the action of spending funds", "Housing represents the largest share of household expenditure."),
            ("subsidize", "/ˈsʌb.sɪ.daɪz/", "v.", "trợ cấp, trợ giá", "support financially through public funds", "Governments often subsidize student rail passes."),
            ("adaptability", "/əˌdæp.təˈbɪl.ə.ti/", "n.", "khả năng thích nghi", "quality of adjusting to new conditions", "Adaptability is prized in rapidly evolving industries."),
            ("remuneration", "/rɪˌmjuː.nərˈeɪ.ʃən/", "n.", "thù lao, đãi ngộ", "money paid for work or a service", "Fair remuneration helps retain skilled healthcare workers."),
            ("asynchronous", "/eɪˈsɪŋ.krə.nəs/", "adj.", "không đồng bộ (làm việc khác múi giờ)", "not occurring at the same time", "Clear asynchronous notes reduce unnecessary video meetings."),
            ("outweigh", "/ˌaʊtˈweɪ/", "v.", "vượt trội hơn, nặng ký hơn", "be heavier, greater, or more significant than", "The long-term benefits of exercise outweigh the initial effort."),
            ("tangible", "/ˈtæn.dʒə.bəl/", "adj.", "hữu hình, rõ rệt", "clear and definite; real", "Daily dictation delivers tangible improvements in spelling."),
            ("budget-friendly", "/ˈbʌdʒ.ɪt ˈfrend.li/", "adj.", "tiết kiệm, hợp túi tiền", "inexpensive and affordable", "Cooking at home is healthier and more budget-friendly.")
        ]),
        ("health-society", "Health & Society", "Sức khỏe & Xã hội", "Band 7.5+", [
            ("preventive", "/prɪˈven.tɪv/", "adj.", "mang tính phòng ngừa", "designed to keep something undesirable from occurring", "Preventive screenings catch chronic illnesses early."),
            ("sedentary", "/ˈsed.ən.tər.i/", "adj.", "ít vận động", "tending to spend much time seated", "A sedentary office lifestyle increases back pain risks."),
            ("wellbeing", "/ˌwelˈbiː.ɪŋ/", "n.", "sức khỏe tinh thần & thể chất", "state of being comfortable, healthy, and happy", "Access to green parks directly boosts mental wellbeing."),
            ("longevity", "/lɒnˈdʒev.ə.ti/", "n.", "tuổi thọ", "long existence or service", "Balanced diets and community ties contribute to longevity."),
            ("isolation", "/ˌaɪ.səˈleɪ.ʃən/", "n.", "sự cô lập, cô đơn", "state of being separated from others", "Public libraries help combat social isolation among seniors."),
            ("civic pride", "/ˈsɪv.ɪk praɪd/", "n.", "niềm tự hào cộng đồng", "pride residents take in their city or neighborhood", "Volunteer cleanups spark genuine civic pride."),
            ("intergenerational", "/ˌɪn.təˌdʒen.əˈreɪ.ʃən.əl/", "adj.", "liên thế hệ", "relating to or involving several generations", "Intergenerational workshops connect teenagers with retired artisans."),
            ("therapeutic", "/ˌθer.əˈpjuː.tɪk/", "adj.", "có tác dụng chữa lành, thư giãn", "having a good effect on the body or mind", "Gardening on weekends can be surprisingly therapeutic."),
            ("chronic", "/ˈkrɒn.ɪk/", "adj.", "mạn tính, kéo dài", "persisting for a long time or constantly recurring", "Chronic urban noise can disrupt deep sleep."),
            ("empathy", "/ˈem.pə.θi/", "n.", "sự thấu cảm", "ability to understand and share the feelings of another", "Great teachers lead with patience and empathy."),
            ("cardiovascular", "/ˌkɑː.di.əʊˈvæs.kjə.lər/", "adj.", "thuộc tim mạch", "relating to the heart and blood vessels", "Brisk morning jogging strengthens cardiovascular health."),
            ("equitable", "/ˈek.wɪ.tə.bəl/", "adj.", "công bằng", "fair and impartial", "Free transit makes urban mobility more equitable."),
            ("demographics", "/ˌdem.əˈɡræf.ɪks/", "n.", "nhân khẩu học", "statistical data relating to population groups", "Aging demographics are reshaping healthcare priorities."),
            ("solitude", "/ˈsɒl.ɪ.tjuːd/", "n.", "sự tĩnh lặng một mình", "peaceful state of being alone", "Brief moments of solitude recharge creative energy."),
            ("alleviate", "/əˈliː.vi.eɪt/", "v.", "làm giảm bớt (nỗi đau/vấn đề)", "make suffering or a problem less severe", "Expanding metro lines helps alleviate rush-hour stress.")
        ]),
        ("culture-travel", "Culture, Travel & Daily Life", "Văn hóa, Du lịch & Đời sống", "Band 7.0+", [
            ("heritage", "/ˈher.ɪ.tɪdʒ/", "n.", "di sản", "valued objects and qualities passed down through generations", "Coastal towns take pride in their maritime heritage."),
            ("authentic", "/ɔːˈθen.tɪk/", "adj.", "đích thực, nguyên bản", "of undisputed origin; genuine", "Travelers seek authentic local street food over chain cafés."),
            ("eclectic", "/ɪˈklek.tɪk/", "adj.", "đa dạng, phong phú gu", "deriving ideas or tastes from a broad range of sources", "She has an eclectic playlist spanning jazz and indie rock."),
            ("punctual", "/ˈpʌŋk.tʃu.əl/", "adj.", "đúng giờ", "happening or doing something at the agreed time", "Wearing a wristwatch helps me stay punctual for meetings."),
            ("heirloom", "/ˈeə.luːm/", "n.", "vật gia truyền", "valuable object belonging to a family for generations", "A mechanical watch can become a cherished family heirloom."),
            ("sanctuary", "/ˈsæŋk.tʃu.ə.ri/", "n.", "chốn bình yên / khu bảo tồn", "place of refuge or peaceful safety", "The quiet second-floor café is my weekend study sanctuary."),
            ("broaden horizons", "/ˈbrɔː.dən həˈraɪ.zənz/", "phr.", "mở rộng tầm nhìn", "expand one's range of interests and knowledge", "Studying abroad helps young people broaden their horizons."),
            ("itinerary", "/aɪˈtɪn.ər.ər.i/", "n.", "lịch trình du lịch", "planned route or journey", "We left a free afternoon in our itinerary to explore alleys."),
            ("hospitality", "/ˌhɒs.pɪˈtæl.ə.ti/", "n.", "lòng hiếu khách", "friendly and generous reception of guests", "Vietnam is renowned for its warm hospitality."),
            ("craftsmanship", "/ˈkrɑːfts.mən.ʃɪp/", "n.", "tay nghề thủ công tinh xảo", "skill in a particular craft", "Traditional wooden boats display remarkable craftsmanship."),
            ("unwind", "/ʌnˈwaɪnd/", "v.", "thư giãn xả hơi", "relax after a period of work or tension", "I walk around the lake at sunset to unwind."),
            ("culinary", "/ˈkʌl.ɪ.nər.i/", "adj.", "thuộc ẩm thực", "connected with cooking or kitchens", "Hue is celebrated for its royal culinary traditions."),
            ("discreet", "/dɪˈskriːt/", "adj.", "kín đáo, tinh tế", "careful and unobtrusive", "Glancing at a watch is more discreet than checking a phone."),
            ("nostalgic", "/nɒsˈtæl.dʒɪk/", "adj.", "hoài niệm", "feeling longing for the past", "The scent of old paperbacks makes me feel nostalgic."),
            ("smoothie", "/ˈsmuː.ði/", "n.", "sinh tố trái cây", "thick smooth drink of fresh fruit blended with milk or yogurt", "A mango smoothie is my favorite afternoon study refresher.")
        ]),
        ("academic-connectors", "Academic IELTS Writing & Speaking Phrases", "Cụm từ học thuật Writing & Speaking", "Band 8.0+", [
            ("conversely", "/ˈkɒn.vɜːs.li/", "adv.", "ngược lại", "introducing a contrasting statement", "Car usage fell; conversely, metro ridership tripled."),
            ("nevertheless", "/ˌnev.ə.ðəˈles/", "adv.", "tuy nhiên, dẫu vậy", "in spite of that; notwithstanding", "The policy is costly; nevertheless, its benefits are clear."),
            ("predominantly", "/prɪˈdɒm.ɪ.nənt.li/", "adv.", "chủ yếu là", "mainly; for the most part", "Solar growth occurred predominantly in southern provinces."),
            ("proportion", "/prəˈpɔː.ʃən/", "n.", "tỷ lệ, phần", "part or share considered in relation to a whole", "The proportion of renewable electricity doubled in a decade."),
            ("trajectory", "/trəˈdʒek.tər.i/", "n.", "quỹ đạo, xu hướng phát triển", "path or progression followed over time", "AI enrolments followed an upward trajectory after 2020."),
            ("catalyst", "/ˈkæt.əl.ɪst/", "n.", "chất xúc tác", "event or factor that precipitates rapid change", "Plastic bag fees acted as a catalyst for reusable totes."),
            ("paradox", "/ˈpær.ə.dɒks/", "n.", "nghịch lý", "seemingly contradictory situation that proves true", "Cramming presents a paradox: it feels easy yet fades fast."),
            ("substantial", "/səbˈstæn.ʃəl/", "adj.", "đáng kể, lớn", "of considerable importance, size, or worth", "All four nations posted substantial clean-energy gains."),
            ("marginally", "/ˈmɑː.dʒɪ.nəl.i/", "adv.", "nhẹ, không đáng kể", "to only a limited extent; slightly", "Transport spending dipped only marginally by two percent."),
            ("compelling", "/kəmˈpel.ɪŋ/", "adj.", "thuyết phục mạnh mẽ", "evoking interest or conviction powerfully", "Time savings remain the most compelling case for remote work."),
            ("unprecedented", "/ʌnˈpres.ɪ.den.tɪd/", "adj.", "chưa từng có tiền lệ", "never done or known before", "AI tools offer unprecedented access to personalized drills."),
            ("inevitable", "/ɪnˈev.ɪ.tə.bəl/", "adj.", "tất yếu, không thể tránh khỏi", "certain to happen; unavoidable", "Urban loneliness is not an inevitable result of density."),
            ("strikingly", "/ˈstraɪ.kɪŋ.li/", "adv.", "một cách nổi bật, ấn tượng", "in a way that attracts strong attention", "Denmark stood strikingly ahead of the other countries."),
            ("pivotal", "/ˈpɪv.ə.təl/", "adj.", "then chốt, mang tính bước ngoặt", "of crucial importance to success", "Establishing a daily study habit was a pivotal decision."),
            ("comprehensive", "/ˌkɒm.prɪˈhen.sɪv/", "adj.", "toàn diện", "complete and including all or nearly all elements", "A comprehensive IELTS plan balances all four skills evenly.")
        ])
    ]

    for slug, topic, topic_vi, level, rows in packs:
        write_json(CONTENT / "vocab" / "packs" / f"{slug}.json", {
            "id": f"vc-{slug}",
            "topic": topic,
            "topicVi": topic_vi,
            "level": level,
            "words": [
                {
                    "word": w,
                    "ipa": ipa,
                    "pos": pos,
                    "meaningVi": m_vi,
                    "meaningEn": m_en,
                    "example": ex
                }
                for (w, ipa, pos, m_vi, m_en, ex) in rows
            ]
        })


def main() -> None:
    AUDIO_LISTENING.mkdir(parents=True, exist_ok=True)
    write_text(AUDIO_LISTENING / "README.md", "# Listening Audio Folder\n\nDrop `.mp3` files here and reference them from `content/listening/sets/*.json` or `content/dictation/sets/*.json`.")
    seed_speaking()
    seed_reading()
    seed_listening_and_dictation()
    seed_writing()
    seed_vocab()
    print("Seeded all 4-skill starter content, templates, and SVG charts successfully!")


if __name__ == "__main__":
    main()
