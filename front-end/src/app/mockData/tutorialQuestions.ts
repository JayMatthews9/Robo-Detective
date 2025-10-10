// src/app/mockData/tutorialQuestions.ts

export interface TutorialTip {
  text: string;
  highlight?: string;
  position?: string;
}

export interface TutorialQuestion {
  id: number;
  content: string;
  isAI: boolean;
  explanation: string;
  tips: TutorialTip[];
}

export const TUTORIAL_QUESTIONS: Record<string, TutorialQuestion[]> = {
  "M-TEXT": [
    {
      id: 1,
      content: "The weather today is absolutely delightful and wonderful. The sun is shining brightly and beautifully. It is a perfect day for outdoor activities and fun.",
      isAI: true,
      explanation: "AI text often uses repetitive adjectives like 'delightful and wonderful' or 'brightly and beautifully'. Real people usually don't double up on similar words like this!",
      tips: [
        { text: "Repetitive adjectives - AI loves to use similar words together", highlight: "absolutely delightful and wonderful" },
        { text: "Doubled descriptors make text sound unnatural", highlight: "brightly and beautifully" },
        { text: "Generic phrases that don't add real meaning", highlight: "perfect day" }
      ]
    },
    {
      id: 2,
      content: "My dog escaped this morning, bolted right through the gap in the fence I keep meaning to fix. Found her three blocks away, tail wagging, completely unbothered.",
      isAI: false,
      explanation: "This sounds like a real person telling a story! Notice the casual tone, the specific details like 'three blocks away', and the natural admission about 'meaning to fix' something.",
      tips: [
        { text: "Natural, conversational tone - real people talk this way", highlight: "keep meaning to fix" },
        { text: "Specific details make stories feel real", highlight: "three blocks away" },
        { text: "Personality shines through in descriptions", highlight: "completely unbothered" }
      ]
    },
    {
      id: 3,
      content: "In today's modern world, technology plays a crucial role in our daily lives. It is important to understand artificial intelligence.",
      isAI: true,
      explanation: "This sounds very formal and generic - like it came from an AI! Phrases like 'In today's modern world' and 'plays a crucial role' are too stiff for how real people talk.",
      tips: [
        { text: "Generic opening phrases are an AI red flag", highlight: "In today's modern world" },
        { text: "Formal, textbook language sounds robotic", highlight: "plays a crucial role" },
        { text: "Vague statements without personality or opinion", highlight: "It is important to understand" }
      ]
    },
    {
      id: 4,
      content: "I burnt the toast again because I was watching a video about penguins. Now my kitchen smells weird and I'm late for work. Classic Monday.",
      isAI: false,
      explanation: "Real people write about random, funny situations like this! The specific detail about 'penguins' and phrases like 'Classic Monday' show personality and humor.",
      tips: [
        { text: "Quirky, specific details = human writing", highlight: "video about penguins" },
        { text: "Honest admissions feel natural", highlight: "burnt the toast again" },
        { text: "Casual phrases with personality", highlight: "Classic Monday" }
      ]
    },
    {
      id: 5,
      content: "Cooking is an essential life skill. It allows people to prepare nutritious meals. Many recipes are available online for beginners.",
      isAI: true,
      explanation: "This feels like it was written by AI because it's too formal and sounds like a textbook. Real people don't usually write in such short, simple sentences about cooking.",
      tips: [
        { text: "Textbook-like statements sound like AI", highlight: "essential life skill" },
        { text: "Robotic sentence structure is unnatural", highlight: "It allows people to" },
        { text: "Generic advice without real experience", highlight: "Many recipes are available online" }
      ]
    },
    {
      id: 6,
      content: "Tried making that viral pasta recipe everyone's obsessed with. Somehow managed to make it taste like cardboard mixed with sadness. Back to ordering takeout.",
      isAI: false,
      explanation: "This is definitely written by a real person! The funny metaphor 'cardboard mixed with sadness' and references to 'viral pasta recipe' show a real human's voice and humor.",
      tips: [
        { text: "References to current trends feel human", highlight: "viral pasta recipe" },
        { text: "Creative, funny metaphors show personality", highlight: "cardboard mixed with sadness" },
        { text: "Self-deprecating humor is very human", highlight: "Back to ordering takeout" }
      ]
    },
    {
      id: 7,
      content: "Exercise and physical activity are beneficial for health and wellness. Regular movement improves overall fitness and wellbeing for everyone.",
      isAI: true,
      explanation: "AI wrote this! It uses vague health terms like 'beneficial for health and wellness' without saying anything specific. Real people give actual advice or share their experiences.",
      tips: [
        { text: "Vague buzzwords are a sign of AI", highlight: "health and wellness" },
        { text: "Generic statements that apply to everyone", highlight: "wellbeing for everyone" },
        { text: "No personal perspective or experience", highlight: "Regular movement improves" }
      ]
    },
    {
      id: 8,
      content: "Went for a run and immediately regretted it. Why is running so hard? I made it two streets before deciding walking counts as exercise.",
      isAI: false,
      explanation: "A real person wrote this! The honest struggle and funny justification 'walking counts as exercise' shows real human thoughts and experiences.",
      tips: [
        { text: "Honest struggles feel authentic", highlight: "immediately regretted it" },
        { text: "Rhetorical questions show real thoughts", highlight: "Why is running so hard?" },
        { text: "Funny self-justifications are very human", highlight: "walking counts as exercise" }
      ]
    },
    {
      id: 9,
      content: "Reading books is a wonderful activity that enhances knowledge. Libraries provide excellent resources for learning and personal growth.",
      isAI: true,
      explanation: "This is AI-generated text! It sounds like a library poster instead of a real person. The formal tone and generic statements give it away.",
      tips: [
        { text: "Generic praise without depth", highlight: "wonderful activity" },
        { text: "Formal language feels robotic", highlight: "enhances knowledge" },
        { text: "Sounds like an advertisement, not a person", highlight: "excellent resources for learning" }
      ]
    },
    {
      id: 10,
      content: "Finally finished that book everyone recommended. Took me six months because I kept falling asleep. The ending was worth it though!",
      isAI: false,
      explanation: "This is real! The honest admission about falling asleep and taking 'six months' shows a genuine reading experience that AI wouldn't naturally describe.",
      tips: [
        { text: "Honest personal details are a human trait", highlight: "Took me six months" },
        { text: "Relatable struggles connect with readers", highlight: "kept falling asleep" },
        { text: "Casual, conversational endings", highlight: "worth it though!" }
      ]
    },
  ],

  "M-IMAGES": [
    {
      id: 1,
      content: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c",
      isAI: false,
      explanation: "This is a REAL sports car! Real photos have consistent reflections, natural lighting, and proper wheel proportions. The background is clear and in focus.",
      tips: [
        { text: "Wheels are perfectly round and symmetrical", position: "center" },
        { text: "Natural reflections on the car body", position: "center" },
        { text: "Sharp, clear details throughout", position: "center" },
      ]
    },
    {
      id: 2,
      content: "https://plus.unsplash.com/premium_photo-1664695368767-c42483a0bda1?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dHJ1Y2t8ZW58MHx8MHx8fDA%3D",
      isAI: false,
      explanation: "Real truck photo! Notice how the grill, lights, and bumper all look natural and symmetrical. The chrome is shiny and the logo is readable.",
      tips: [
        { text: "Symmetrical front grill and headlights", position: "center" },
        { text: "Chrome trim is sharp and realistic", position: "center" },
      ]
    },
    {
      id: 3,
      content: "https://cdn.motor1.com/images/mgl/mMxxrj/s1/lamborghini---ai-designed-supercars-of-the-future.jpg",
      isAI: true,
      explanation: "This is AI-GENERATED! Look carefully at the wheels - they might be warped or have uneven spokes. AI often struggles with circular shapes and making both sides match.",
      tips: [
        { text: "Check for warped or asymmetrical wheels", position: "center" },
        { text: "Logo or text might be unreadable or gibberish", position: "center" },
        { text: "One side might look different from the other", position: "center" },
      ]
    },
    {
      id: 4,
      content: "https://images.unsplash.com/photo-1684627539737-2cf0198b5482?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      isAI: false,
      explanation: "This is a REAL fighter jet! Real aircraft have straight panel lines, proper rivets, and clear military markings. Everything is symmetrical.",
      tips: [
        { text: "Panel lines are straight and consistent", position: "center" },
        { text: "Wings and tail are perfectly symmetrical", position: "center" },
      ]
    },
    {
      id: 5,
      content: "https://media.meer.com/attachments/7042387ef6337a0280bb030dd5cea5454ba47d93/store/fill/1090/613/f3a661baa00a028761e64be046bbe318c53426d7c5d375551ab82b5d1668/The-Sky-Whale-aircraft-is-a-concept-that-focuses-on-the-green-aircraft-designs-of-the-future-for.jpg",
      isAI: true,
      explanation: "This is AI-GENERATED! Watch for weird details on the plane - windows might be different sizes, wings could look uneven, or the tail might be oddly shaped. AI struggles with aircraft symmetry.",
      tips: [
        { text: "Windows might be uneven or strange size or blurred out", position: "center" },
        { text: "Wings may not be symmetrical", position: "center" },
        { text: "Cockpit or details might look blurry or merged", position: "center" },
      ]
    },
    {
      id: 6,
      content: "https://www.boeing.com/content/theboeingcompany/us/en/commercial/747-8/_jcr_content/root/container/container_1204990377/hero_teaser.coreimg.jpeg/1705982128711/home.jpeg",
      isAI: false,
      explanation: "Real airplane! Commercial aircraft have precise lines and perfect symmetry. All windows are evenly spaced and identical in size.",
      tips: [
        { text: "Windows are evenly spaced and identical", position: "center" },
        { text: "Wing shape is perfectly symmetrical", position: "center" },
        { text: "Airline logos and text are clear", position: "center" },
      ]
    },
    {
      id: 7,
      content: "https://cdn.mos.cms.futurecdn.net/U6oVMkuDGgrYS9sbeAd6wG.jpg",
      isAI: false,
      explanation: "Real rocket launch! The smoke plume looks natural with realistic turbulence.",
      tips: [
        { text: "Smoke and fire look natural with real texture", position: "center" },
        { text: "Structural details are clear and consistent", position: "center" },
      ]
    },
    {
      id: 8,
      content: "https://i.ytimg.com/vi/DY1MDJzXxrA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLC_CAeHAkqYWcQB5KqR95_rcNF42A",
      isAI: true,
      explanation: "This is AI-GENERATED! Military vehicles are complex, and AI often messes up details. Look for weapons that look weird, treads that don't line up, or armor that blurs together strangely.",
      tips: [
        { text: "Military equipment might have weird proportions", position: "center" },
        { text: "Treads or wheels might look warped or uneven", position: "center" },
        { text: "Small details like guns or antennas might blur together", position: "center" },
      ]
    },
    {
      id: 9,
      content: "https://cdn.shopify.com/s/files/1/0679/1584/1811/files/Won_and_Done_image_3_1.webp?v=1682423812",
      isAI: false,
      explanation: "This is a REAL classic car! Look at the  details – they're sharp and reflective. The body panels line up perfectly, and the paint has natural depth. Plus, the person driving the car isn’t blurred out or covered in weird textures – everything looks clean and realistic.",
      tips: [
        { text: "Driver isn’t  blurred out or covered in weird textures", position: "center" },
        { text: "Body panel gaps are consistent and even", position: "center" },
        { text: "Paint reflections look natural", position: "center" },
      ]
    },
    {
      id: 10,
      content: "https://img.freepik.com/premium-photo/concept-vehicle-future-oriented-electric-truck-operating-public-road_410516-2846.jpg",
      isAI: true,
      explanation: "This is AI-GENERATED! Check the background carefully - it might have weird distortions or impossible shapes. Also look at reflections - they might not match what should be reflected. AI can't always get physics right!",
      tips: [
        { text: "Background might have strange or impossible shapes", position: "center" },
        { text: "Reflections on vehicle might not match surroundings", position: "center" },
        { text: "Text on signs or vehicle might be gibberish", position: "center" },
      ]
    },
  ],

  "M-PASS": [
    {
      id: 1,
      content: "password123",
      isAI: true,
      explanation: "This is a WEAK password! It's one of the most common passwords and would be cracked in seconds. Never use simple words with numbers at the end!",
      tips: [
        { text: "Common word 'password' is easy to guess", highlight: "password" },
        { text: "Predictable number sequence", highlight: "123" },
      ]
    },
    {
      id: 2,
      content: "Tr0pic@lM00n#2024!",
      isAI: false,
      explanation: "This is a STRONG password! It mixes upper and lowercase letters, numbers, special characters, and is long enough to be very secure.",
      tips: [
        { text: "Mixed case letters add complexity", highlight: "Tr0pic@lM00n" },
        { text: "Special characters make it harder to crack", highlight: "@#!" },
        { text: "Good length (16+ characters) = more secure", highlight: "Tr0pic@lM00n#2024!" }
      ]
    },
    {
      id: 3,
      content: "johnsmith1990",
      isAI: true,
      explanation: "This is a WEAK password! Using a common name with a birth year is very easy to guess. Hackers try these combinations first!",
      tips: [
        { text: "Common names are easily guessed", highlight: "johnsmith" },
        { text: "Birth years are predictable", highlight: "1990" },
      ]
    },
    {
      id: 4,
      content: "P@ssw0rd!",
      isAI: true,
      explanation: "This is WEAK even with special characters! Just replacing letters with numbers and adding symbols doesn't make 'password' secure. Hackers know these tricks!",
      tips: [
        { text: "Still recognizable as 'password'", highlight: "P@ssw0rd" },
        { text: "Common substitutions (a→@, o→0) are well-known", highlight: "@0" },
      ]
    },
    {
      id: 5,
      content: "xK9$mZ2&qL5#vN8",
      isAI: false,
      explanation: "This is a STRONG password! It's completely random, long, and mixes all types of characters. This would take centuries to crack!",
      tips: [
        { text: "Random characters are hard to guess", highlight: "xK9$mZ2" },
        { text: "Multiple special characters add security", highlight: "$&#" },
        { text: "No recognizable patterns = very strong", highlight: "qL5#vN8" }
      ]
    },
    {
      id: 6,
      content: "iloveyou",
      isAI: true,
      explanation: "This is VERY WEAK! It's literally in the top 10 most used passwords ever. Hackers try common phrases like this immediately!",
      tips: [
        { text: "Common phrases are first to be tried", highlight: "iloveyou" },
        { text: "All lowercase = weak", highlight: "iloveyou" },
        { text: "No numbers or special characters", highlight: "iloveyou" }
      ]
    },
    {
      id: 7,
      content: "B1u3$kyM0unt@in#7",
      isAI: false,
      explanation: "This is STRONG! It combines multiple words with creative character substitutions, special symbols, and good length.",
      tips: [
        { text: "Multiple words create complexity", highlight: "B1u3$kyM0unt@in" },
        { text: "Creative substitutions add strength", highlight: "1u3$0@" },
        { text: "Good length and variety = secure", highlight: "B1u3$kyM0unt@in#7" }
      ]
    },
    {
      id: 8,
      content: "123456789",
      isAI: true,
      explanation: "This is EXTREMELY WEAK! This is literally the second most common password in the world. It would be cracked instantly!",
      tips: [
        { text: "Sequential numbers are terrible passwords", highlight: "123456789" },
        { text: "No letters or symbols = very weak", highlight: "123456789" },
      ]
    },
    {
      id: 9,
      content: "qwerty",
      isAI: true,
      explanation: "This is VERY WEAK! It's just the first six keys on a keyboard. Hackers always try keyboard patterns like this!",
      tips: [
        { text: "Keyboard patterns are common and weak", highlight: "qwerty" },
        { text: "Too short to be secure", highlight: "qwerty" },
        { text: "All lowercase adds no security", highlight: "qwerty" }
      ]
    },
    {
      id: 10,
      content: "F!r3fly$G@rd3n89",
      isAI: false,
      explanation: "This is STRONG! It combines creative words with symbols, numbers, and mixed case. The length and complexity make it very secure!",
      tips: [
        { text: "Creative word combinations are strong", highlight: "F!r3fly$G@rd3n" },
        { text: "Mixed characters throughout = complex", highlight: "!@$3" },
        { text: "Strong length makes it hard to crack", highlight: "F!r3fly$G@rd3n89" }
      ]
    },
  ],
};