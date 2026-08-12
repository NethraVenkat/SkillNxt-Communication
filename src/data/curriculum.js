// Structured curriculum data sourced from the Grade 3–9 curriculum PDFs.
// Shape:
// grade: { number, title, ageRange, overview, modules: [ { title, overview, classes: [ { title, objective, activity, task, deliverable, deliverable1 } ] } ] }

export const grades = [
  {
    number: 3,
    title: "Communication Foundation",
    ageRange: "Ages 8–9",
    overview:
      "Establishes everyday conversations, descriptive vocabulary and expression, creative storytelling, active listening & reading, and first presentations.",
    modules: [
      {
        title: "Everyday Conversations",
        overview:
          "Polite social interactions, simple questions, clear voice projection, and baseline conversational manners.",
        classes: [
          {
            title: "Polite Greetings & Introductions",
            objective: "Practice polite verbal greetings and state personal names clearly to peers and teachers.",
            activity: "Pair-up role-playing walking up to a partner, making eye contact, and saying a polite greeting.",
            task: "Greet a classmate with a smile and state your full name clearly.",
            deliverable: "Walk toward your partner confidently, make eye contact, smile, and give a polite greeting such as “Good morning” or “Hello.” This activity helps improve confidence, body language, and communication skills.",
            deliverable1: "Approach a classmate with a smile, make eye contact, greet them politely, and clearly introduce yourself by saying your full name."
          },
          {
            title: "Asking Simple Questions",
            objective: "Formulate basic open or closed questions to initiate friendly conversations.",
            activity: "\"Interview Tag\" game asking a partner one simple question about their favorite color or hobby.",
            task: "Ask a peer 2 simple questions and listen to their answers.",
            deliverable: "Pair up with a classmate and participate in 'Interview Tag' by asking them one simple question about their favorite color or hobby. Listen carefully to their answer and respond politely.",
            deliverable1: "Ask your classmate two simple questions and listen carefully to their answers without interrupting (e.g., “What is your favorite hobby?” or “What is your favorite food?”)."
          },
          {
            title: "Clear Pronunciation & Volume",
            objective: "Project the voice at an appropriate indoor volume and articulate words clearly without mumbling.",
            activity: "Echo games repeating clear sentences back to the teacher, focusing on sharp consonant sounds.",
            task: "Say a 5-word sentence across the room so a partner can hear it clearly.",
            deliverable: "Participate in an echo game by listening to the teacher and repeating sentences back, paying special attention to enunciating sharp consonant sounds clearly.",
            deliverable1: "Project your voice to say a 5-word sentence loudly and clearly enough for a partner on the other side of the room to understand."
          },
          {
            title: "Conversational Manners Assessment",
            objective: "Demonstrate polite communication manners including \"please,\" \"thank you,\" and attentive listening.",
            activity: "Roleplay scenarios practicing polite requests, apologies, and expressions of gratitude.",
            task: "Greet the teacher and a peer using clear voice projection and answer 2 basic conversational questions.",
            deliverable: "Engage in roleplay scenarios with peers, practicing how to make polite requests, offer apologies, and express gratitude naturally.",
            deliverable1: "Successfully greet the teacher and a peer with clear volume and proper manners, then listen to and answer 2 basic conversational questions."
          },
        ],
      },
      {
        title: "Vocabulary & Expression",
        overview:
          "Expands descriptive language, enhances word choice precision, eliminates filler sounds, and builds verbal emotional expression.",
        classes: [
          {
            title: "Discovering Descriptive Words",
            objective: "Identify and use basic descriptive adjectives to add detail to everyday objects.",
            activity: "\"Mystery Bag\" game describing texture, color, or shape using adjectives.",
            task: "Name 2 descriptive words for an object drawn from the bag.",
            deliverable: "Take part in the 'Mystery Bag' game by feeling an object without looking and describing its physical traits like texture, color, or shape to the group.",
            deliverable1: "Successfully identify and speak at least two specific descriptive words that accurately match the object pulled from the bag."
          },
          {
            title: "Expanding Everyday Vocabulary",
            objective: "Replace common overused words (\"good,\" \"bad\") with more precise vocabulary choices.",
            activity: "Synonym matching game pairing simple words with colorful alternatives.",
            task: "Replace the word \"happy\" or \"big\" in a sentence with a new vocabulary word.",
            deliverable: "Play a synonym matching game where you find and pair up basic, overused words with their more exciting and colorful alternatives.",
            deliverable1: "Rewrite or speak a sentence, successfully swapping out a basic word like 'happy' or 'big' for a newly learned, precise vocabulary word."
          },
          {
            title: "Eliminating Filler Sounds",
            objective: "Recognize filler sounds (\"um,\" \"ah,\" \"like\") and practice pausing silently instead of rushing speech.",
            activity: "30-second speaking drill describing their morning without saying \"um.\"",
            task: "Speak for 20 seconds while catching and eliminating filler sounds.",
            deliverable: "Perform a 30-second speaking drill describing your morning routine, focusing entirely on pausing silently instead of using filler sounds.",
            deliverable1: "Successfully speak continuously for 20 seconds, actively catching yourself and avoiding the use of sounds like 'um,' 'ah,' or 'like.'"
          },
          {
            title: "Emotional Expression Assessment",
            objective: "Use descriptive adjectives and vocal tone to express basic emotions (excited, calm, curious) verbally.",
            activity: "\"Word of the Day\" circle game describing an object passed around.",
            task: "Share 3 sentences about a favorite toy using at least 2 newly learned descriptive words.",
            deliverable: "Participate in a circle game where you pass around an object and take turns using descriptive adjectives and matching vocal tones to express an emotion about it.",
            deliverable1: "Deliver 3 sentences about your favorite toy to the group, ensuring you include at least 2 descriptive adjectives and express the correct emotional tone."
          },
        ],
      },
      {
        title: "Creative Storytelling",
        overview:
          "Teaches foundational narrative structure, physical expression, collaborative storytelling, and structured personal storytelling.",
        classes: [
          {
            title: "Beginning, Middle, and End",
            objective: "Understand the standard three-part narrative structure of a story.",
            activity: "Sorting scrambled picture cards representing the start, middle, and resolution of a simple event.",
            task: "Arrange 3 picture cards in correct chronological order and explain them.",
            deliverable: "Work with scrambled picture cards to identify and sort them into a logical sequence representing the start, middle, and resolution of a story.",
            deliverable1: "Correctly lay out 3 picture cards in chronological order and provide a brief verbal explanation of what is happening in each part."
          },
          {
            title: "Using Facial Expressions & Gestures",
            objective: "Enhance spoken storytelling by matching facial expressions and body language to narrative emotion.",
            activity: "Pantomime game acting out emotions while telling a 1-sentence story.",
            task: "Tell a 1-sentence story with a matching happy or surprised facial expression.",
            deliverable: "Play a pantomime game where you act out specific emotions using only your face and body language while delivering a single-sentence story.",
            deliverable1: "Speak a 1-sentence story aloud while simultaneously displaying a strong facial expression (like happy or surprised) that matches the sentence's meaning."
          },
          {
            title: "Collaborative Story Building",
            objective: "Listen to peers and build upon ongoing narratives creatively and seamlessly.",
            activity: "Collaborative \"Story Train\" where each student adds one sentence to a continuous group story.",
            task: "Add a logical next sentence to the evolving group story train.",
            deliverable: "Participate in a 'Story Train' activity by listening closely to the narrative being built and contributing one sentence when it's your turn.",
            deliverable1: "Provide a spoken sentence that makes logical sense and seamlessly continues the plot established by the previous students in the story train."
          },
          {
            title: "Personal Storytelling Assessment",
            objective: "Independently narrate a short, structured personal or fictional story with a clear beginning, middle, and end.",
            activity: "Solo practice session outlining a 3-part micro-story before presenting to a small group.",
            task: "Narrate a simple 3-part personal story lasting 1 minute in front of a small group.",
            deliverable: "Engage in a solo practice session to mentally outline and prepare a micro-story that has a clear beginning, middle, and end.",
            deliverable1: "Deliver a 1-minute oral performance of a personal story in front of a small group, ensuring the narrative structure is easy to follow."
          },
        ],
      },
      {
        title: "Active Listening & Reading",
        overview: "Builds auditory attention, reading comprehension, expressive reading delivery, and peer Q&A skills.",
        classes: [
          {
            title: "The Art of Listening",
            objective: "Practice attentive listening behaviors, including maintaining eye contact with a speaker and remaining quiet.",
            activity: "\"Telephone\" game passing a whispered sentence around a circle to test listening accuracy.",
            task: "Listen to a whispered message and repeat it accurately to the next person.",
            deliverable: "Play the 'Telephone' game by quietly passing a whispered sentence around a circle, requiring total silence and concentration to get it right.",
            deliverable1: "Successfully hear the whispered message from your neighbor and repeat it accurately to the next person without changing the words."
          },
          {
            title: "Listening Comprehension",
            objective: "Retain auditory details from a spoken passage and recall core facts.",
            activity: "Listening closely to a short teacher-read fable and answering rapid-fire detail questions.",
            task: "Answer 2 specific questions about characters and events from the read-aloud story.",
            deliverable: "Listen attentively while the teacher reads a short fable out loud, focusing on retaining details for a rapid-fire questioning session.",
            deliverable1: "Provide correct oral responses to 2 specific comprehension questions regarding the characters and events of the story."
          },
          {
            title: "Reading Aloud with Expression",
            objective: "Read printed text out loud with appropriate pacing, pausing at periods, and tonal expression.",
            activity: "Choral reading practice reading a short paragraph together following teacher cues.",
            task: "Read a single sentence aloud with a joyful or questioning tone.",
            deliverable: "Participate in a choral reading exercise, reading a paragraph out loud as a group while following the teacher's cues for pacing and tone.",
            deliverable1: "Independently read a designated sentence out loud, actively applying either a joyful or questioning vocal tone to the delivery."
          },
          {
            title: "Read-Aloud Assessment",
            objective: "Demonstrate active listening and expressive public reading skills simultaneously.",
            activity: "Read-aloud circle where peers listen closely and answer 2 quick comprehension questions.",
            task: "Read a 4-sentence paragraph aloud with appropriate pausing and correctly answer a peer's question about the text.",
            deliverable: "Join a read-aloud circle where you will take turns reading and actively listening to others to answer quick comprehension questions.",
            deliverable1: "Deliver a smooth reading of a 4-sentence paragraph with proper pauses, and then correctly answer a question asked by a peer about what you just read."
          },
        ],
      },
      {
        title: "First Presentations",
        overview: "Cultivates stage confidence, physical posture, audience eye contact distribution, and initial show-and-tell delivery.",
        classes: [
          {
            title: "Posture & Stage Presence",
            objective: "Learn proper physical posture for public sharing: standing tall, shoulders back, feet planted.",
            activity: "\"Statue Drill\" practicing confident, upright body stances before speaking in front of peers.",
            task: "Stand in front of the room in a strong posture position for 15 seconds.",
            deliverable: "Engage in the 'Statue Drill' by practicing how to freeze in a confident, upright posture with shoulders back and feet firmly planted.",
            deliverable1: "Successfully stand at the front of the room maintaining a strong, professional posture for 15 full seconds without fidgeting."
          },
          {
            title: "Eye Contact & Audience Scanning",
            objective: "Distribute eye contact across different parts of a room rather than staring at the floor or ceiling.",
            activity: "\"Lighthouse Game\" sweeping gaze across left, center, and right sections of the classroom.",
            task: "Make eye contact with 3 different classmates while reciting your name.",
            deliverable: "Play the 'Lighthouse Game' by practicing sweeping your gaze smoothly across the left, center, and right sections of the room like a lighthouse beam.",
            deliverable1: "Clearly recite your name while successfully distributing your eye contact to look directly at 3 different classmates in the room."
          },
          {
            title: "Show-and-Tell Preparation",
            objective: "Select physical objects and organize 2 clear facts to share with an audience.",
            activity: "Drafting simple 2-sentence note cards detailing what an object is and why it is special.",
            task: "Write down 2 simple facts about a chosen object on a small card.",
            deliverable: "Prepare for a presentation by drafting a simple note card that contains a description of a physical object and an explanation of why it is special.",
            deliverable1: "Complete a note card by clearly writing down 2 specific, simple facts about the object you have chosen to present."
          },
          {
            title: "First Presentation Assessment",
            objective: "Deliver a short presentation holding an object while maintaining physical composure, eye contact, and voice projection.",
            activity: "Bring a favorite object to class and present 2 simple facts about it to the table group.",
            task: "Deliver a 30-second mini-presentation holding a favorite object while maintaining eye contact with at least 2 classmates.",
            deliverable: "Bring a chosen object to class and participate in a presentation circle, taking a turn to share facts about the object with your group.",
            deliverable1: "Successfully deliver a 30-second presentation holding your object, ensuring you project your voice and maintain eye contact with at least 2 peers."
          },
        ],
      },
    ],
  },
  {
    number: 4,
    title: "Effective Communication",
    ageRange: "Ages 9–10",
    overview:
      "Establishes fluent speaking, descriptive and public reading, listening comprehension, creative writing and speaking, and team collaboration.",
    modules: [
      {
        title: "Fluent Speaking",
        overview: "Speech pacing, natural breath control, expanding thoughts into multi-sentence responses, and fluent delivery under timed assessments.",
        classes: [
          {
            title: "Pacing & Controlling Speed",
            objective: "Learn to control speaking speed and avoid rushing through sentences.",
            activity: "Paced reading drills using metronome beats or hand-clapping cues to practice steady syllable pacing.",
            task: "Read a short sentence aloud while matching a steady, measured clapping beat.",
            deliverable: "Participate in paced reading drills, listening to a metronome or clapping cue to practice speaking at a steady, controlled speed.",
            deliverable1: "Successfully read a sentence out loud, matching the rhythm of your words to a steady clapping beat without rushing."
          },
          {
            title: "Natural Pauses & Breath Control",
            objective: "Use silent pauses and natural breaths instead of rushing or filling silence with stammering.",
            activity: "Marking punctuation pauses on printed paragraphs with slash marks to practice breathing before new thoughts.",
            task: "Read a paragraph inserting deliberate 1-second pauses at every period and comma.",
            deliverable: "Take a printed paragraph and use a pen to mark slash lines at punctuation points, visually identifying where to take a natural breath.",
            deliverable1: "Read a marked paragraph out loud, successfully executing a deliberate 1-second silent pause at every comma and period."
          },
          {
            title: "Expanding Multi-Sentence Responses",
            objective: "Expand short single-word answers into structured, multi-sentence explanations.",
            activity: "\"Tell Me More\" game adding \"Because...\" and \"For example...\" extensions.",
            task: "Answer an everyday question using at least 3 connected sentences.",
            deliverable: "Play the 'Tell Me More' game by practicing how to attach extension phrases like 'Because...' and 'For example...' to basic answers.",
            deliverable1: "Provide a spoken answer to a basic question that successfully links together at least 3 structured, complete sentences."
          },
          {
            title: "Timed \"Just a Minute\" (JAM) Assessment",
            objective: "Speak continuously and fluently on a familiar topic without long awkward pauses or nervous stammering.",
            activity: "Timed JAM speaking practice on simple everyday topics like \"My Favorite Season.\"",
            task: "Speak continuously for 45 seconds on a given familiar topic without long awkward pauses.",
            deliverable: "Engage in timed practice rounds where you try to speak continuously on a familiar, simple topic for a set duration.",
            deliverable1: "Successfully speak continuously for 45 seconds on your assigned topic without relying on filler words or long awkward pauses."
          },
        ],
      },
      {
        title: "Descriptive & Public Reading",
        overview: "Enhances descriptive sensory vocabulary, vocal range variation, keyword emphasis, and public reading delivery.",
        classes: [
          {
            title: "Painting Pictures with Words",
            objective: "Use descriptive sensory vocabulary to make spoken descriptions vivid and engaging.",
            activity: "Sensory word association mapping for sights, sounds, and textures of a forest or beach.",
            task: "Describe an outdoor scene using at least 3 sensory words aloud.",
            deliverable: "Participate in a mapping exercise where you brainstorm and list out sight, sound, and texture words associated with a specific environment.",
            deliverable1: "Deliver a spoken description of an outdoor scene that successfully incorporates at least 3 vivid sensory adjectives."
          },
          {
            title: "Varying Tone and Pitch",
            objective: "Adjust vocal pitch and emotional tone to match the mood of a story or poem.",
            activity: "Dramatic reading of a short poem or dialogue snippet, focusing on changing tone to match emotion.",
            task: "Read a short cheerful line followed by a mysterious line using distinct vocal pitches.",
            deliverable: "Practice a dramatic reading of a text, focusing intentionally on shifting your voice to convey the emotions written on the page.",
            deliverable1: "Read two contrasting lines aloud, successfully demonstrating a clear shift in vocal pitch between the cheerful line and the mysterious line."
          },
          {
            title: "Emphasizing Keywords",
            objective: "Identify and stress crucial anchor words in a sentence to highlight key meaning for listeners.",
            activity: "Underlining core action and noun words in sample texts and practicing louder, clearer delivery on those words.",
            task: "Read a sentence out loud while verbally emphasizing 2 designated keywords.",
            deliverable: "Analyze a sample text by underlining the most important action verbs and nouns, then practice delivering those specific words with more power.",
            deliverable1: "Read a sentence out loud and successfully use your volume and tone to emphasize 2 specific keywords designated by the instructor."
          },
          {
            title: "Public Reading Assessment",
            objective: "Read an unfamiliar text aloud to an audience with proper intonation, clarity, and voice modulation.",
            activity: "Final rehearsal reading a short unseen passage with a partner to check for pacing and volume.",
            task: "Read an unfamiliar 5-line paragraph aloud to the class, demonstrating proper intonation and voice modulation.",
            deliverable: "Conduct a final rehearsal with a partner, reading an unseen text aloud while receiving immediate feedback on your pacing and volume.",
            deliverable1: "Successfully read a 5-line unfamiliar paragraph to the class, proving you can modulate your voice and intonation correctly on the fly."
          },
        ],
      },
      {
        title: "Listening Comprehension & Analysis",
        overview: "Develops auditory attention, core theme identification, concise summarization, and independent comprehension analysis.",
        classes: [
          {
            title: "Retaining Auditory Details",
            objective: "Focus entirely on a spoken speaker to capture and remember specific facts, names, or numbers.",
            activity: "\"Audio Detective\" game listening to a short factual story and writing down 3 hidden details mentioned.",
            task: "Listen to a 30-second spoken passage and list 3 specific details recalled from memory.",
            deliverable: "Play the 'Audio Detective' game by listening closely to a factual story and racing to write down hidden details mentioned by the speaker.",
            deliverable1: "Successfully recall and list 3 specific, accurate details from memory immediately after listening to a 30-second audio passage."
          },
          {
            title: "Identifying Core Themes",
            objective: "Distinguish between minor details and the main overarching message of a short speech or story.",
            activity: "Listen to a short teacher-read fable and map out the main characters and moral on a whiteboard.",
            task: "State the central lesson or moral of a read-aloud story in one sentence.",
            deliverable: "Listen to a fable read by the teacher and collaborate to map out the narrative's main characters and underlying moral on the board.",
            deliverable1: "Successfully formulate and state the central overarching theme or moral of the story in a single, clear spoken sentence."
          },
          {
            title: "Summarizing Spoken Information",
            objective: "Condense a longer auditory message into a concise, accurate 2-sentence summary.",
            activity: "Partner summarization relay retelling a mini-speech briefly to a partner.",
            task: "Summarize a peer's 1-minute talk in exactly two sentences.",
            deliverable: "Participate in a summarization relay, listening to a partner's mini-speech and practicing how to retell the main points as briefly as possible.",
            deliverable1: "Successfully condense the entirety of a peer's 1-minute speech into exactly two accurate and cohesive summary sentences."
          },
          {
            title: "Listening Comprehension Assessment",
            objective: "Accurately listen to, process, and summarize the core message of an audio clip or speech independently.",
            activity: "Listening to a curated short speech recording twice with eyes closed while taking brief outline notes.",
            task: "Listen to a 1-minute audio clip or speech and accurately summarize its core message in 2 sentences.",
            deliverable: "Practice active listening by closing your eyes to focus on an audio clip played twice, taking brief outline notes to capture the essence.",
            deliverable1: "Successfully deliver a 2-sentence written or spoken summary that accurately captures the core message of the 1-minute assessment audio clip."
          },
        ],
      },
      {
        title: "Creative Writing & Speaking",
        overview: "Bridges written notes to spoken delivery, outlines logical presentation structures, crafts engaging hooks, and evaluates creative speeches.",
        classes: [
          {
            title: "Translating Notes into Speech",
            objective: "Learn how to convert written bullet points into natural, conversational spoken sentences without reading verbatim.",
            activity: "Converting a written paragraph into a 3-bullet speaker card and practicing speaking from memory.",
            task: "Write 3 bullet points on a card and explain them out loud to a partner.",
            deliverable: "Analyze a written paragraph, reduce it down to 3 simple bullet points on a card, and practice expanding those points back into spoken sentences.",
            deliverable1: "Successfully write 3 concise bullet points on a note card and use them to deliver a fluid, natural explanation out loud to a partner."
          },
          {
            title: "Organizing Speech Outlines",
            objective: "Structure short presentations into a logical sequence with an opening, middle points, and a closing.",
            activity: "Writing a 5-bullet-point speech outline about an imaginary superhero and presenting it to a partner.",
            task: "Complete a structured 5-bullet speech planning template.",
            deliverable: "Work through a creative exercise to write a 5-bullet outline about an imaginary superhero, ensuring the points flow logically from start to finish.",
            deliverable1: "Successfully fill out and submit a speech planning template containing 5 clearly organized bullet points for a presentation."
          },
          {
            title: "Crafting Creative Hooks",
            objective: "Grab an audience's attention right at the start using an interesting question, sound effect, or bold statement.",
            activity: "Brainstorming engaging opening lines for imaginative topics.",
            task: "Write down 2 different creative opening hooks for a short talk.",
            deliverable: "Participate in a brainstorming session focused purely on developing exciting, unusual, or bold opening statements for various topics.",
            deliverable1: "Successfully write and submit 2 distinct, creative opening hooks designed to immediately capture an audience's attention."
          },
          {
            title: "Creative Speech Assessment",
            objective: "Deliver a 1-minute creative speech using only rough bulleted notes, maintaining natural eye contact and flow.",
            activity: "Final run-through of bullet outlines in front of a mirror or tiny group.",
            task: "Deliver a 1-minute creative speech from a rough bulleted outline without reading word-for-word from a paper.",
            deliverable: "Conduct a final run-through of your bulleted presentation notes in front of a mirror or small group to ensure smooth conversational flow.",
            deliverable1: "Successfully deliver a full 1-minute creative speech using only a bulleted outline, maintaining eye contact and avoiding verbatim reading."
          },
        ],
      },
      {
        title: "Team Collaboration & Problem Solving",
        overview: "Practices respectful opinion sharing, active listening acknowledgment, small-group consensus negotiation, and collaborative teamwork assessments.",
        classes: [
          {
            title: "Expressing Opinions Respectfully",
            objective: "Share personal viewpoints using polite phrases like \"I think,\" \"In my opinion,\" or \"Another idea is...\"",
            activity: "Roundtable opinion sharing stating preferences on simple group choices.",
            task: "Share an idea using a polite introductory phrase during a group chat.",
            deliverable: "Join a roundtable discussion where participants state their preferences on simple choices, practicing the use of polite introductory phrasing.",
            deliverable1: "Successfully contribute an idea to the group conversation by starting your sentence with a polite phrase like 'In my opinion' or 'I think'."
          },
          {
            title: "Active Team Listening",
            objective: "Listen to teammates' proposals without interrupting and acknowledge their points before responding.",
            activity: "Collaborative puzzle-solving challenge discussing and agreeing on the best strategy before acting.",
            task: "Repeat back a teammate's idea accurately before offering your own input.",
            deliverable: "Engage in a collaborative puzzle challenge where the team must discuss and agree on a unified strategy before making any physical moves.",
            deliverable1: "Successfully acknowledge a teammate by repeating their idea accurately out loud before you propose your own solution."
          },
          {
            title: "Reaching Joint Decisions",
            objective: "Negotiate differences within a small group to arrive at a single consensus or team plan.",
            activity: "Group planning simulation allocating imaginary points to choose items for a class camping trip.",
            task: "Agree on 3 shared items with your table group through brief negotiation.",
            deliverable: "Participate in a planning simulation where your group has a limited budget of imaginary points to allocate toward items for a camping trip.",
            deliverable1: "Successfully negotiate with your group members to arrive at a unanimous agreement on 3 specific shared items to 'purchase'."
          },
          {
            title: "Team Collaboration Assessment",
            objective: "Collaborate effectively in a group task and verbally articulate a constructive contribution that helps the team succeed.",
            activity: "Completing a rapid team building challenge and debriefing the group process together.",
            task: "Participate in a group task and verbally share one constructive idea that helped the team reach its goal.",
            deliverable: "Work with a team to complete a rapid, timed physical or mental challenge, followed by a group debrief on how well the team communicated.",
            deliverable1: "Actively participate in the challenge and verbally offer at least one clear, constructive idea that directly aids the team in achieving the goal."
          },
        ],
      },
    ],
  },
  {
    number: 5,
    title: "Advanced Communication",
    ageRange: "Ages 10–11",
    overview:
      "Establishes structured speaking frameworks, story presentation and dramatic performance, peer interview techniques, team leadership, and real-life public interactions.",
    modules: [
      {
        title: "Structured Speaking",
        overview: "Public speaking architecture, transitional flow, maintaining topical focus, and delivering cohesive 3-part structured speeches.",
        classes: [
          {
            title: "The 3-Part Presentation Structure",
            objective: "Understand the classic public speaking framework: Introduction, Body, and Conclusion.",
            activity: "Dissecting a sample speech into its three distinct structural components.",
            task: "Label the introduction, body points, and conclusion on a sample paragraph.",
            deliverable: "Review a provided sample speech and actively dissect it, drawing lines to separate the text into its introduction, body, and conclusion.",
            deliverable1: "Successfully apply labels to a sample text, correctly identifying which sentences belong to the introduction, body points, and conclusion."
          },
          {
            title: "Using Transition Phrases",
            objective: "Connect main points smoothly using transition words (\"Furthermore,\" \"On the other hand,\" \"In conclusion\").",
            activity: "Transition matching game linking separate ideas with the correct bridge phrases.",
            task: "Write 2 sentences connecting two different topics using a transition phrase.",
            deliverable: "Play a matching game where you link disjointed ideas together by selecting the most logical transition phrase to bridge them.",
            deliverable1: "Successfully write two complete sentences that bridge two entirely different topics using an appropriate transition word or phrase."
          },
          {
            title: "Staying on Topic",
            objective: "Keep speech content focused on the core thesis without drifting into unrelated tangents.",
            activity: "\"Red Card\" game where peers hold up a warning card if a speaker drifts off-topic.",
            task: "Speak for 45 seconds on a strict topic without introducing stray ideas.",
            deliverable: "Participate in the 'Red Card' game, speaking to the group while peers listen carefully to hold up a card if you begin to drift off-topic.",
            deliverable1: "Successfully speak continuously for 45 seconds on your assigned topic without introducing any unrelated or stray ideas."
          },
          {
            title: "Structured Speech Assessment",
            objective: "Deliver a structured speech following a clear opening, main body point, and memorable closing.",
            activity: "Outline a mini-speech using an \"Intro-Point 1-Point 2-Conclusion\" graphic organizer.",
            task: "Deliver a structured 90-second speech following a clear opening, main body point, and memorable closing.",
            deliverable: "Prepare for your speech by filling out a graphic organizer template to map out your introduction, two body points, and conclusion.",
            deliverable1: "Successfully deliver a 90-second speech that audibly follows the prepared 3-part structure, complete with a clear opening and closing."
          },
        ],
      },
      {
        title: "Story Presentation & Drama",
        overview: "Enhances theatrical expression, character voice modulation, emotional pacing, purposeful stage movement, and monologue delivery.",
        classes: [
          {
            title: "Character Voices & Persona",
            objective: "Modify vocal tone, pitch, and accent to portray different fictional or historical characters.",
            activity: "Vocal modulation warm-ups practicing high, low, eager, and stern character voices.",
            task: "Read a single line of dialogue using two completely different character voices.",
            deliverable: "Engage in vocal warm-ups, practicing how to push your vocal pitch high and low to mimic different eager or stern personas.",
            deliverable1: "Successfully read one line of dialogue out loud twice, using two distinctly different vocal tones to represent two different characters."
          },
          {
            title: "Emotional Delivery & Theatrics",
            objective: "Convey deep emotions (suspense, joy, urgency) through vocal pacing and dynamic emphasis.",
            activity: "Expressive script readings practicing pauses and emotional crescendos on dramatic lines.",
            task: "Read a short paragraph expressing surprise or suspense through voice tone.",
            deliverable: "Practice expressive script reading, focusing on using strategic pauses and volume crescendos to build drama on specific lines.",
            deliverable1: "Successfully read a short paragraph aloud, conveying a clear emotion of surprise or suspense entirely through your vocal pacing and tone."
          },
          {
            title: "Stage Movement & Physical Gestures",
            objective: "Incorporate purposeful physical movement and hand gestures while speaking on a stage area.",
            activity: "Blocking out simple stage movements (stepping forward for emphasis, gesturing to the side).",
            task: "Practice 2 deliberate physical gestures to match spoken descriptive words.",
            deliverable: "Walk through basic stage blocking exercises, practicing how to step forward for emphasis or use your arms to gesture to the side naturally.",
            deliverable1: "Successfully deliver a short spoken phrase while simultaneously executing 2 deliberate physical gestures that match the meaning of the words."
          },
          {
            title: "Monologue & Drama Assessment",
            objective: "Perform a short character monologue incorporating physical gestures and varied vocal tone.",
            activity: "Role-playing historical or fictional characters in short 2-minute dialogue scenes.",
            task: "Perform a short character monologue or story presentation incorporating physical gestures and varied vocal tone.",
            deliverable: "Engage in short role-playing scenes, taking on the persona of a historical or fictional character and interacting with peers.",
            deliverable1: "Successfully perform a character monologue in front of the class, combining varied vocal tone and purposeful physical gestures."
          },
        ],
      },
      {
        title: "Interview Skills",
        overview: "Develops open-ended question formulation, rapid active note-taking, formal guest speaker introductions, and live interview reporting.",
        classes: [
          {
            title: "Framing Open-Ended Questions",
            objective: "Formulate open-ended questions that require detailed, thoughtful responses rather than simple \"Yes/No\" answers.",
            activity: "Transforming closed questions into open questions.",
            task: "Rewrite 3 closed questions into open-ended interview questions.",
            deliverable: "Practice identifying questions that only require a Yes/No answer and participate in an exercise to transform them into open, thought-provoking inquiries.",
            deliverable1: "Successfully rewrite 3 provided closed-ended questions into properly framed open-ended questions suitable for an interview."
          },
          {
            title: "Active Interview Listening & Note-Taking",
            objective: "Listen intently to a speaker and jot down concise, accurate notes without losing eye contact.",
            activity: "Rapid-fire Q&A note-taking drills capturing key facts from a partner's statements.",
            task: "Take 3 bullet-point notes while listening to a partner describe their hobby.",
            deliverable: "Participate in a rapid-fire Q&A drill, practicing the physical skill of jotting down key facts on paper while maintaining eye contact with the speaker.",
            deliverable1: "Successfully produce 3 accurate written bullet-point notes capturing the most important facts while a partner describes their hobby."
          },
          {
            title: "Introducing a Guest Speaker",
            objective: "Draft and deliver a professional, welcoming introduction for a guest or peer speaker.",
            activity: "Writing brief 3-sentence speaker introductions highlighting background and achievements.",
            task: "Write a formal introduction script for an imaginary guest speaker.",
            deliverable: "Draft a brief, professional 3-sentence introduction designed to welcome a speaker to the stage and highlight their key achievements.",
            deliverable1: "Successfully write and submit a complete, formal introduction script formatted for an imaginary guest speaker."
          },
          {
            title: "Peer Interview Assessment",
            objective: "Conduct a live interview, ask well-formed questions, and report findings back to the audience.",
            activity: "Peer-to-peer interview simulation interviewing each other about hobbies and aspirations.",
            task: "Ask a partner 3 well-formed interview questions and report back 2 interesting facts learned to the class.",
            deliverable: "Engage in a live simulation where you pair up with a peer and take turns conducting a structured interview about hobbies and future goals.",
            deliverable1: "Successfully ask your partner 3 open-ended questions, take notes, and orally report 2 interesting facts you learned to the rest of the class."
          },
        ],
      },
      {
        title: "Team Communication & Leadership",
        overview: "Practices role delegation, inclusive group management, constructive dispute resolution, and designated team leadership delivery.",
        classes: [
          {
            title: "Role Delegation in Teams",
            objective: "Assign specific responsibilities within a group based on individual strengths and task needs.",
            activity: "Group planning session mapping out who will lead, note-take, design, and present a mini project.",
            task: "Write down assigned team roles for a group project task.",
            deliverable: "Participate in a team planning session to discuss individual strengths and map out who will take on roles like leader, note-taker, or designer.",
            deliverable1: "Successfully produce a written chart or list detailing the specific role assigned to each team member for the upcoming project."
          },
          {
            title: "Encouraging Quieter Members",
            objective: "Use inclusive communication techniques to invite quieter peers into the group discussion.",
            activity: "Roundtable discussion where active speakers must intentionally prompt their neighbor before speaking again.",
            task: "Ask a quieter partner for their opinion during a group problem-solving task.",
            deliverable: "Join a structured roundtable discussion where the rules require active speakers to explicitly prompt another student before they can speak a second time.",
            deliverable1: "Successfully use an inclusive communication phrase to directly ask a quieter teammate for their input during a group task."
          },
          {
            title: "Resolving Minor Disagreements",
            objective: "Navigate differing opinions constructively using compromise and polite mediation phrases.",
            activity: "Scenario roleplay practicing how to settle creative disputes within a team without arguing.",
            task: "Propose a compromise solution during a simulated team disagreement.",
            deliverable: "Engage in a roleplay scenario that simulates a creative dispute within a team, practicing the use of polite language to mediate the conflict.",
            deliverable1: "Successfully verbally propose a logical compromise solution that addresses both sides of a simulated disagreement within your group."
          },
          {
            title: "Leadership Role Assessment",
            objective: "Act as the designated group leader, coordinating members and presenting the final team output.",
            activity: "Group project planning session delegating tasks and presenting the team's game plan to the teacher.",
            task: "Act as the designated group leader for an activity, coordinating team members and presenting the final output to the room.",
            deliverable: "Lead a group planning session, ensuring tasks are delegated fairly, and organize the team to present the final game plan to the instructor.",
            deliverable1: "Successfully fulfill the role of team leader by coordinating your peers during an activity and confidently presenting the team's final output."
          },
        ],
      },
      {
        title: "Real-Life Communication",
        overview: "Cultivates polite public service interactions, respectful protocol with elders/guests, calm impromptu Q&A handling, and real-life scenario responses.",
        classes: [
          {
            title: "Polite Public Requests",
            objective: "Communicate needs clearly and politely in public service settings (shops, libraries, transit).",
            activity: "Roleplay drills asking store staff for assistance or ordering items politely.",
            task: "Formulate a polite 2-sentence request asking a librarian for help finding a book.",
            deliverable: "Participate in roleplay drills simulating public settings, practicing how to approach store staff to ask for assistance or place an order politely.",
            deliverable1: "Successfully speak a formulated 2-sentence request that politely asks a simulated librarian for assistance in finding a specific book."
          },
          {
            title: "Addressing Elders & Guests Respectfully",
            objective: "Use appropriate formal honorifics, polite posture, and respectful tone when addressing adults and visitors.",
            activity: "Greeting protocol practice welcoming simulated school visitors or guest speakers.",
            task: "Properly greet an arriving guest using formal language and steady eye contact.",
            deliverable: "Practice formal greeting protocols by role-playing how to properly welcome a simulated adult visitor or guest speaker to the classroom.",
            deliverable1: "Successfully deliver a formal greeting to an arriving guest using correct honorifics, maintaining respectful posture and steady eye contact."
          },
          {
            title: "Handling Impromptu Questions",
            objective: "Think on your feet and respond gracefully to unexpected questions from an audience.",
            activity: "Quickfire Q&A drill drawing random unexpected questions from a hat.",
            task: "Answer an impromptu question within 5 seconds using a structured, calm response.",
            deliverable: "Participate in a quickfire drill by pulling a random, unexpected question from a hat and practicing immediate, calm response formulation.",
            deliverable1: "Successfully begin answering an unexpected impromptu question within 5 seconds, maintaining a calm demeanor and providing a structured response."
          },
          {
            title: "Real-Life Communication Assessment",
            objective: "Demonstrate a polite, structured Q&A interaction responding to an unexpected question from the instructor.",
            activity: "Mock scenario practice asking a store clerk for help or greeting an invited school guest.",
            task: "Demonstrate a polite, structured Q&A interaction responding to an impromptu question from the instructor.",
            deliverable: "Engage in a series of mock scenarios combining public requests and formal greetings to prepare for real-life interactions.",
            deliverable1: "Successfully field an impromptu question from the instructor during a simulated scenario, answering politely and gracefully."
          },
        ],
      },
    ],
  },
  {
    number: 6,
    title: "Public Speaking Foundation",
    ageRange: "Ages 11–12",
    overview:
      "Establishes self-introductions and stage presence, breath control and vocal modulation, active listening and body language, show-and-tell presentation skills, and constructive peer reflection.",
    modules: [
      {
        title: "Self-Introduction & Presence",
        overview: "Professional self-introduction crafting, commanding physical posture, systematic eye contact distribution, and confident stage presence.",
        classes: [
          {
            title: "Crafting an Elevator Pitch",
            objective: "Design a concise, high-impact 60-second professional self-introduction covering identity, interests, and goals.",
            activity: "Writing and editing a 5-sentence personal introduction, trimming unnecessary filler words.",
            task: "Draft a 60-second elevator pitch script on your personal profile.",
            deliverable: "Draft, edit, and trim a 5-sentence personal introduction to create a highly efficient and impactful summary of your identity and goals.",
            deliverable1: "Successfully write and submit a polished 60-second elevator pitch script detailing your personal profile."
          },
          {
            title: "Posture and Stage Authority",
            objective: "Establish physical command of the stage using upright posture, balanced weight distribution, and open stances.",
            activity: "Mirror drills adjusting shoulder placement, chin height, and foot positioning to project confidence.",
            task: "Stand in an authoritative speaking posture for 30 seconds without shifting weight.",
            deliverable: "Use a mirror to practice and adjust your physical stance, checking shoulder placement, chin height, and balanced foot positioning to build confidence.",
            deliverable1: "Successfully maintain a completely still, authoritative speaking posture at the front of the room for 30 seconds without shifting your weight."
          },
          {
            title: "Eye Contact Distribution",
            objective: "Systematically scan the audience across different quadrants rather than staring at a single fixed point.",
            activity: "\"Four-Corner Eye Contact\" exercise shifting gaze intentionally every 10 seconds.",
            task: "Practice scanning all four corners of the room while delivering a 30-second memorized intro.",
            deliverable: "Engage in the 'Four-Corner' exercise, practicing the mechanical skill of intentionally shifting your gaze to a different section of the room every 10 seconds.",
            deliverable1: "Successfully deliver a 30-second memorized speech while audibly and visibly shifting your eye contact to all four corners of the room."
          },
          {
            title: "Self-Introduction Assessment",
            objective: "Deliver a confident 1-minute self-introduction maintaining steady eye contact and an upright posture.",
            activity: "Practice dynamic 1-minute \"Elevator Pitch\" self-introductions in front of small critique circles.",
            task: "Deliver a confident 1-minute self-introduction maintaining steady eye contact and an upright posture.",
            deliverable: "Rehearse your 1-minute elevator pitch in front of a small group of peers to receive preliminary feedback on your posture and eye contact.",
            deliverable1: "Successfully perform a polished, 1-minute self-introduction to the full room, demonstrating confident posture and steady audience eye contact."
          },
        ],
      },
      {
        title: "Voice Clarity & Modulation",
        overview: "Develops diaphragmatic breath control, vocal dynamic variety, silent pause mechanics to eliminate filler words, and vocal modulation delivery.",
        classes: [
          {
            title: "Breath Control & Vocal Projection",
            objective: "Use diaphragmatic breathing to project the voice cleanly across a large room without straining vocal cords.",
            activity: "Abdominal breathing drills and distance-projection exercises speaking phrases to the back row.",
            task: "Project a single sentence across the room so it is clearly audible at the far wall.",
            deliverable: "Practice abdominal breathing techniques and participate in distance-projection drills, aiming to push your voice to the very back row of the classroom.",
            deliverable1: "Successfully deliver a single spoken sentence loudly and clearly enough that a listener standing at the furthest wall can hear every word."
          },
          {
            title: "Vocal Variety (Speed, Volume, Pitch)",
            objective: "Manipulate vocal attributes intentionally to add drama, emphasis, and emotional contrast to a speech.",
            activity: "Reading a suspenseful script with intentional whispered quietness followed by a sudden strong declaration.",
            task: "Read a short passage varying your speed and volume to match a changing storyline.",
            deliverable: "Practice reading a suspenseful text by intentionally manipulating your volume—dropping to a whisper before jumping to a strong, loud declaration.",
            deliverable1: "Successfully read a passage aloud, demonstrating a clear and intentional shift in both reading speed and volume to match the mood of the text."
          },
          {
            title: "Eliminating Filler Words",
            objective: "Identify and eradicate unconscious crutch words (\"um,\" \"ah,\" \"like,\" \"so\") through mindful silent pausing.",
            activity: "Tongue twisters and vocal exercises followed by reading a suspenseful text with intentional volume shifts.",
            task: "Speak for 45 seconds on a simple topic while keeping a partner tally of any filler words uttered.",
            deliverable: "Warm up with tongue twisters, then engage in mindful speaking drills specifically designed to make you aware of and eliminate filler words.",
            deliverable1: "Successfully speak on a topic for 45 seconds while a partner tallies any filler words, aiming for a score as close to zero as possible."
          },
          {
            title: "Voice Modulation Assessment",
            objective: "Present a 1-minute speech focusing strictly on zero filler words and strategic volume modulation.",
            activity: "Record or present a 1-minute speech focusing strictly on zero filler words and strategic volume modulation.",
            task: "Record or present a 1-minute speech focusing strictly on zero filler words and strategic volume modulation.",
            deliverable: "Deliver or record a 1-minute presentation where your primary focus is entirely on utilizing vocal variety and eliminating all filler words.",
            deliverable1: "Successfully complete the 1-minute speech assessment, demonstrating clear volume modulation and successfully avoiding filler words."
          },
        ],
      },
      {
        title: "Active Listening & Body Language",
        overview: "Enhances audience non-verbal cue reading, purposeful hand gestures, open posture alignment, and physical demonstration speeches.",
        classes: [
          {
            title: "Reading Non-Verbal Cues",
            objective: "Observe and interpret audience feedback signals, such as nodding, posture shifts, and facial expressions.",
            activity: "Non-verbal communication charades and peer observation logs rating speaker body language.",
            task: "Identify 3 audience body language signs that indicate engagement or boredom.",
            deliverable: "Play a game of non-verbal charades and fill out observation logs to practice reading and interpreting the body language of your peers.",
            deliverable1: "Successfully observe an audience and write down 3 specific physical signs (like nodding or slouching) that indicate their level of engagement."
          },
          {
            title: "Purposeful Hand Gestures",
            objective: "Utilize natural, open hand gestures that reinforce verbal statements rather than distracting the audience.",
            activity: "Gesture-mapping practice matching physical sweeps, counts, and size indicators to spoken words.",
            task: "Deliver a 1-minute talk using at least 3 distinct, purposeful hand gestures.",
            deliverable: "Engage in a gesture-mapping exercise, practicing how to physically sweep your arms, count on your fingers, or indicate size in sync with spoken words.",
            deliverable1: "Successfully deliver a 1-minute speech while seamlessly integrating at least 3 distinct, purposeful hand gestures that reinforce your points."
          },
          {
            title: "Open vs. Closed Posture",
            objective: "Maintain an open posture (uncrossed arms, uninhibited stance) to project approachability and confidence.",
            activity: "Posture contrast drills comparing the physical feel and visual impact of closed versus open stances.",
            task: "Demonstrate an open stance while answering a mock audience question.",
            deliverable: "Participate in contrast drills, physically shifting between closed (crossed arms, hunched) and open stances to feel and see the difference in impact.",
            deliverable1: "Successfully stand in a completely open, uncrossed posture while listening to and answering a simulated question from the audience."
          },
          {
            title: "Demonstration Speech Assessment",
            objective: "Deliver a 2-minute demonstration speech using natural hand gestures and positive open body language.",
            activity: "Delivering brief \"how-to\" demonstrations emphasizing physical movement.",
            task: "Deliver a 2-minute demonstration speech using natural hand gestures and positive open body language.",
            deliverable: "Practice delivering a short 'how-to' presentation, focusing entirely on using your body and hands to physically demonstrate the steps.",
            deliverable1: "Successfully present a 2-minute demonstration speech to the class, utilizing positive open posture and natural, descriptive hand gestures."
          },
        ],
      },
      {
        title: "Show & Tell / Short Presentations",
        overview: "Teaches thematic outline organization, smooth physical prop handling, strict time management, and prop-based Q&A.",
        classes: [
          {
            title: "Central Theme Organization",
            objective: "Structure a short presentation around a single clear central theme supported by 3 main points.",
            activity: "Mind-mapping sessions linking a core artifact or topic to its history, function, and personal meaning.",
            task: "Create a 3-point mind map for a chosen show-and-tell item.",
            deliverable: "Participate in a mind-mapping session to brainstorm and logically connect the history, function, and personal significance of your chosen artifact.",
            deliverable1: "Successfully draw and submit a completed mind map featuring one central theme branching out into 3 distinct, supportive main points."
          },
          {
            title: "Utilizing Visual Props Effectively",
            objective: "Integrate physical props or visual aids smoothly without letting them block visibility or distract speech.",
            activity: "Prop handling drills practicing how to hold, display, and put away an item at the right moment.",
            task: "Practice showing a physical prop to an audience while maintaining eye contact.",
            deliverable: "Engage in prop handling drills to practice the physical mechanics of picking up, displaying, and putting away an item without breaking your speaking flow.",
            deliverable1: "Successfully demonstrate how to hold up a physical prop so everyone can see it, while keeping your eyes on the audience instead of the object."
          },
          {
            title: "Managing Time Constraints",
            objective: "Pace a presentation to finish precisely within a designated 2-minute time window.",
            activity: "Timed run-throughs checking pacing against a stopwatch with halfway-point checkpoints.",
            task: "Deliver a 2-minute practice speech, adjusting speed to finish within a 10-second margin.",
            deliverable: "Execute timed run-throughs of your presentation using a stopwatch, checking your progress at the 1-minute mark to adjust your speaking speed.",
            deliverable1: "Successfully complete a practice speech, demonstrating the ability to adjust your pacing so that you finish exactly between 1:50 and 2:10."
          },
          {
            title: "Presentation Assessment",
            objective: "Give a timed 2-minute presentation with a prop, keeping within the time limit and fielding 1 audience question.",
            activity: "Bring a cultural artifact, book, or gadget and present its history and personal significance to the class.",
            task: "Give a timed 2-minute presentation with a prop, keeping within the time limit and fielding 1 audience question.",
            deliverable: "Bring your selected artifact to class and present its story and personal significance to your peers in a structured format.",
            deliverable1: "Successfully deliver the 2-minute presentation while handling your prop smoothly, staying within the time limit, and answering 1 question."
          },
        ],
      },
      {
        title: "Reflection & Peer Feedback",
        overview: "Establishes constructive \"sandwich\" critique frameworks, objective rubric scoring, personal performance self-reflection, and personal growth planning.",
        classes: [
          {
            title: "The \"Sandwich\" Feedback Method",
            objective: "Master the constructive feedback framework: Positive observation, constructive area for growth, and encouraging closing.",
            activity: "Analyzing sample peer critique cards and practicing phrasing feedback constructively.",
            task: "Write a sandwich-style feedback note for a sample speech transcript.",
            deliverable: "Review examples of peer critique cards and practice using the 'sandwich' method to phrase feedback in a positive, constructive, and encouraging way.",
            deliverable1: "Successfully write and format a feedback note for a provided sample speech, containing a compliment, a constructive critique, and a positive closing."
          },
          {
            title: "Observing & Evaluating Peers",
            objective: "Watch peer presentations objectively using a structured rubric measuring voice, posture, and content.",
            activity: "Live rubric scoring simulation evaluating recorded or live practice speeches.",
            task: "Fill out a public speaking evaluation rubric for a peer's practice talk.",
            deliverable: "Participate in a scoring simulation by watching recorded speeches and using a formal rubric to objectively grade the speaker's voice, posture, and content.",
            deliverable1: "Successfully complete and submit an evaluation rubric, providing objective scores and notes based on a peer's live or recorded practice speech."
          },
          {
            title: "Self-Reflection & Growth Mindset",
            objective: "Critically evaluate your own recorded performance to identify personal communication habits and growth areas.",
            activity: "Reviewing personal speech notes or recordings to spot verbal crutches or posture habits.",
            task: "List 2 specific communication habits to improve over the next month.",
            deliverable: "Watch a recording of your own speech or review your performance notes to actively search for personal verbal crutches or negative physical habits.",
            deliverable1: "Successfully identify and list 2 specific, actionable communication habits (e.g., 'stop shifting feet') that you will focus on improving."
          },
          {
            title: "Reflection Assessment",
            objective: "Complete a self-reflection worksheet identifying 2 communication strengths and 1 area for future improvement.",
            activity: "Watch recorded clips of class speeches or peer presentations and write constructive feedback notes.",
            task: "Complete a self-reflection worksheet identifying 2 communication strengths and 1 area for future improvement.",
            deliverable: "Actively watch video clips of class speeches and practice writing out constructive feedback notes for the speakers.",
            deliverable1: "Successfully fill out a comprehensive self-reflection worksheet, clearly identifying 2 personal strengths and 1 specific goal for future improvement."
          },
        ],
      },
    ],
  },
  {
    number: 7,
    title: "Confident Expression",
    ageRange: "Ages 12–13",
    overview:
      "Establishes high-impact speech structuring, questioning skills and responsive Q&A, stage presence and audience engagement, rotating team leadership, and objective critique.",
    modules: [
      {
        title: "Effective Speaking & Structuring",
        overview: "Teaches high-impact speech hooks, supporting claims with factual evidence, compelling calls to action, and delivering structured persuasive presentations.",
        classes: [
          {
            title: "Crafting High-Impact Hooks",
            objective: "Learn how to capture an audience's immediate attention using powerful opening hooks like surprising statistics, rhetorical questions, or compelling anecdotes.",
            activity: "Workshop opening hooks in pairs, testing different opening styles for a sample speech topic.",
            task: "Write 3 different opening hooks (a question, a statistic, and a story) for a speech topic.",
            deliverable: "Work with a partner to brainstorm, draft, and test out various styles of opening hooks to see which grabs attention the best.",
            deliverable1: "Successfully write down 3 distinct opening hooks for the same topic: one phrased as a question, one using a statistic, and one using a brief story."
          },
          {
            title: "Supporting Arguments with Evidence",
            objective: "Back up core claims with logical examples, expert quotes, or simple factual data.",
            activity: "Evidence-matching exercise pairing general claims with concrete supporting data points.",
            task: "Add 2 factual examples to support a main argument statement.",
            deliverable: "Participate in an exercise where you are given broad, general claims and must match them to the correct, concrete factual data that proves them true.",
            deliverable1: "Successfully research or create and write down 2 specific factual examples that logically back up a given main argument statement."
          },
          {
            title: "Powerful Concluding Calls to Action",
            objective: "Craft memorable speech closings that leave the audience with a clear takeaway or call to action.",
            activity: "Analyzing famous closing lines and drafting inspiring final sentences for persuasive topics.",
            task: "Write a strong, action-oriented closing statement for a mini-speech.",
            deliverable: "Analyze the closing lines of famous historical speeches to understand their impact, then practice writing your own inspiring final sentences.",
            deliverable1: "Successfully draft a concluding sentence for a speech that gives the audience a direct, clear, and inspiring call to action."
          },
          {
            title: "Structured Speech Assessment",
            objective: "Submit a written speech outline and deliver a 3-minute speech utilizing a high-impact hook and solid structure.",
            activity: "Final review of outlines and timed delivery rehearsals with peer evaluators.",
            task: "Submit a written speech outline and deliver a 3-minute speech utilizing a high-impact hook and solid structure.",
            deliverable: "Conduct a final review of your speech outline and rehearse your delivery in front of peers while being timed with a stopwatch.",
            deliverable1: "Successfully submit a formal written outline and perform a 3-minute speech that clearly utilizes a strong hook and well-supported structure."
          },
        ],
      },
      {
        title: "Questioning Skills & Responsive Dialogue",
        overview: "Focuses on formulating probing questions, active auditory tracking during Q&A, calm impromptu speaking under press conference simulations, and live Q&A handling.",
        classes: [
          {
            title: "Formulating Probing Questions",
            objective: "Learn how to ask deep, insightful questions that uncover underlying details rather than surface facts.",
            activity: "Question-building drills turning simple closed queries into investigative \"How\" and \"Why\" questions.",
            task: "Write 3 probing follow-up questions based on a sample statement.",
            deliverable: "Engage in question-building drills to practice transforming basic, surface-level inquiries into deeper, investigative 'How' and 'Why' formats.",
            deliverable1: "Successfully review a sample statement and write down 3 insightful follow-up questions designed to probe for deeper information."
          },
          {
            title: "Active Listening During Q&A",
            objective: "Practice attentive auditory tracking during question sessions, ensuring you fully understand the question before answering.",
            activity: "Partner listening drills paraphrasing a complex question before providing a response.",
            task: "Accurately repeat back a peer's multipart question before answering it.",
            deliverable: "Participate in drills with a partner where you must actively listen to a complex, multi-part question and successfully paraphrase it back to them.",
            deliverable1: "Successfully listen to a peer's complex question and audibly repeat the core elements back to them accurately before attempting to answer."
          },
          {
            title: "Thinking on Your Feet",
            objective: "Manage unexpected or challenging inquiries calmly and gracefully without panicking.",
            activity: "\"Press Conference\" roleplay where one student acts as a public figure answering unexpected reporter questions.",
            task: "Formulate a calm, structured 30-second response to an impromptu question drawn from a hat.",
            deliverable: "Take part in a 'Press Conference' roleplay, standing at the front while the class fires unexpected 'reporter' questions at you to test your composure.",
            deliverable1: "Successfully draw a random question from a hat and immediately deliver a calm, structured 30-second answer without showing panic."
          },
          {
            title: "Q&A Simulation Assessment",
            objective: "Handle a 2-minute impromptu Q&A session after a short presentation, answering at least 2 audience questions thoughtfully.",
            activity: "Delivering brief 1-minute talks followed immediately by live, unfiltered audience Q&A rounds.",
            task: "Handle a 2-minute impromptu Q&A session after a short presentation, answering at least 2 audience questions thoughtfully.",
            deliverable: "Deliver a short 1-minute presentation to the class, then immediately transition into taking unfiltered, live questions from the audience.",
            deliverable1: "Successfully manage a live 2-minute Q&A session by listening carefully and providing thoughtful answers to at least 2 audience questions."
          },
        ],
      },
      {
        title: "Stage Presence & Audience Engagement",
        overview: "Develops purposeful stage movement, systematic audience eye-contact scanning, interactive audience engagement techniques, and dynamic stage command.",
        classes: [
          {
            title: "Owning the Physical Space",
            objective: "Utilize the entire presentation stage purposefully rather than standing rigidly in one spot.",
            activity: "Floor-mapping drills marking out zones on the floor to practice moving smoothly between speech points.",
            task: "Practice walking across the room during a transition between Introduction and Body Point 1.",
            deliverable: "Participate in floor-mapping drills, using taped zones on the floor to practice moving purposefully from one spot to another during speech transitions.",
            deliverable1: "Successfully demonstrate purposeful movement by physically walking to a new spot on the floor exactly as you transition from your introduction to your first point."
          },
          {
            title: "Audience Scanning & Eye Contact",
            objective: "Engage listeners across the entire room by maintaining steady visual connection and sweeping your gaze.",
            activity: "\"Zone Locking\" exercise pausing eye contact briefly on specific sections of the audience.",
            task: "Deliver a 1-minute excerpt while making deliberate eye contact with every table group in the room.",
            deliverable: "Practice the 'Zone Locking' exercise by breaking the audience into sections and forcing yourself to hold eye contact with each section for a few seconds.",
            deliverable1: "Successfully deliver a 1-minute speech excerpt while visibly ensuring you make direct eye contact with every single table group in the classroom."
          },
          {
            title: "Interactive Audience Engagement",
            objective: "Incorporate interactive techniques such as show-of-hands polls or direct address to keep listeners active.",
            activity: "Drafting engagement hooks (e.g., \"Raise your hand if...\") into sample speeches.",
            task: "Write an interactive engagement question to use at the start of a talk.",
            deliverable: "Review sample speech texts and practice editing them to insert interactive hooks, such as asking the audience to raise their hands or answer a poll.",
            deliverable1: "Successfully write a script for an interactive question (like a show-of-hands poll) designed to be used at the very beginning of a presentation."
          },
          {
            title: "Stage Presence Assessment",
            objective: "Deliver a 3-minute presentation incorporating deliberate stage movement and at least one interactive audience question.",
            activity: "Full dress rehearsal of stage presence techniques in front of the classroom space.",
            task: "Deliver a 3-minute presentation incorporating deliberate stage movement and at least one interactive audience question.",
            deliverable: "Conduct a full dress rehearsal of your presentation, focusing entirely on integrating your stage movement, eye contact, and audience interaction.",
            deliverable1: "Successfully perform a 3-minute presentation that clearly demonstrates deliberate walking transitions and includes one live interactive audience poll or question."
          },
        ],
      },
      {
        title: "Team Collaboration & Leadership Rotation",
        overview: "Practices shared team meeting management, rotating chairperson leadership roles, project timeline tracking, and leadership execution assessments.",
        classes: [
          {
            title: "Shared Responsibility & Meeting Management",
            objective: "Learn how to plan collaborative projects, assign tasks fairly, and run efficient team meetings.",
            activity: "Team agenda-setting workshop mapping out group milestones and action items.",
            task: "Draft a structured 3-item meeting agenda for a group project.",
            deliverable: "Participate in a team workshop to map out the major milestones of a project and practice running a meeting to assign action items to members.",
            deliverable1: "Successfully draft and submit a formal, structured meeting agenda containing at least 3 distinct discussion items for your group project."
          },
          {
            title: "Rotating Leadership Roles",
            objective: "Experience leadership from different perspectives by rotating chairpersons and project leads across sessions.",
            activity: "Team brainstorming session with rotating chairpersons leading the discussion on a community problem.",
            task: "Act as the designated meeting chair for a 10-minute group discussion block.",
            deliverable: "Engage in a team brainstorming session where a timer rings every few minutes, forcing a new student to take over as the chairperson of the meeting.",
            deliverable1: "Successfully take command as the designated chairperson for a 10-minute block, guiding the discussion and ensuring everyone has a chance to speak."
          },
          {
            title: "Keeping Projects on Track",
            objective: "Monitor timelines, resolve group bottlenecks, and maintain open communication channels within a team.",
            activity: "Milestone check-in simulation identifying lagging tasks and reallocating team support.",
            task: "Write a brief status update report for a mock group project.",
            deliverable: "Participate in a milestone simulation where you review a fake project's timeline, identify tasks that are falling behind, and discuss how to fix them.",
            deliverable1: "Successfully write and submit a brief, professional status report detailing what is on track and what is lagging in a mock group project."
          },
          {
            title: "Leadership Rotation Assessment",
            objective: "Successfully fulfill a rotating leadership role in a group task, managing the agenda and ensuring all members contribute.",
            activity: "Running a live group decision-making task under rotating student leadership.",
            task: "Successfully fulfill a rotating leadership role in a group task, managing the agenda and ensuring all members contribute.",
            deliverable: "Participate in a live, timed group decision-making task where the leadership role rotates among members throughout the exercise.",
            deliverable1: "Successfully perform your duties during your turn as leader, actively managing the agenda timeline and prompting quiet members to contribute."
          },
        ],
      },
      {
        title: "Constructive Feedback & Critique",
        overview: "Teaches public speaking rubric analysis, evaluating vocal tone and structural clarity, rapid feedback iteration, and delivering respectful verbal critiques.",
        classes: [
          {
            title: "Evaluating Public Speaking Rubrics",
            objective: "Understand the objective criteria behind professional public speaking rubrics (voice, structure, engagement).",
            activity: "Rubric breakdown workshop analyzing professional speaker evaluation categories line by line.",
            task: "Score a recorded professional speech using a standard public speaking rubric.",
            deliverable: "Engage in a workshop to dissect a professional evaluation rubric line by line, understanding exactly what criteria like 'voice' and 'structure' mean.",
            deliverable1: "Successfully watch a recording of a professional speech and fill out an entire evaluation rubric, assigning objective scores for each category."
          },
          {
            title: "Analyzing Tone and Clarity",
            objective: "Listen critically to speeches to evaluate speaker tone accuracy, word choice, and structural clarity.",
            activity: "Peer critique panels grading each other using a structured public speaking rubric.",
            task: "Identify 2 specific tonal or clarity strengths in a peer's practice speech.",
            deliverable: "Sit on a peer critique panel, listening carefully to classmates' practice speeches and evaluating them strictly based on the rubric criteria.",
            deliverable1: "Successfully listen to a peer's speech and specifically identify and write down 2 strengths related to their vocal tone or structural clarity."
          },
          {
            title: "Implementing Feedback Rapidly",
            objective: "Take immediate performance feedback and apply adjustments during subsequent practice rounds.",
            activity: "\"Rapid Iteration\" drill giving a 30-second talk, receiving quick critique, and re-delivering immediately.",
            task: "Re-deliver a short speech snippet incorporating instructor critique from the first run.",
            deliverable: "Participate in a 'Rapid Iteration' drill where you deliver a short talk, listen to 10 seconds of immediate critique, and then instantly deliver the talk again.",
            deliverable1: "Successfully perform a second take of your speech snippet, visibly and audibly incorporating the specific piece of feedback you just received."
          },
          {
            title: "Critique & Feedback Assessment",
            objective: "Provide a detailed, respectful oral critique of a peer's presentation highlighting specific areas of strength and growth.",
            activity: "Structured peer-evaluation panel delivering formal verbal feedback to classmates.",
            task: "Provide a detailed, respectful oral critique of a peer's presentation highlighting specific areas of strength and growth.",
            deliverable: "Act as a judge on a structured evaluation panel, taking detailed notes on a classmate's performance to prepare formal verbal feedback.",
            deliverable1: "Successfully deliver a respectful, structured oral critique to a peer in front of the class, clearly pointing out one strength and one area for growth."
          },
        ],
      },
    ],
  },
  {
    number: 8,
    title: "Formal Communication",
    ageRange: "Ages 13–14",
    overview:
      "Establishes formal speaking register and vocabulary, persuasive pitching, group discussion dynamics, debate fundamentals, and synchronized team presentations.",
    modules: [
      {
        title: "Formal Speaking & Tone",
        overview: "Focuses on professional register, formal vocabulary replacement, addressing formal audiences with authority, purging informal idioms, and delivering academic briefings.",
        classes: [
          {
            title: "Professional Register & Vocabulary",
            objective: "Understand the difference between casual conversation and professional register, replacing colloquialisms with formal academic vocabulary.",
            activity: "Transform casual conversational statements into formal, professional business or academic proposals.",
            task: "Rewrite 3 casual sentences into formal, professional statements.",
            deliverable: "Practice the mechanics of tone shifting by taking casual, conversational statements and rewriting them into high-level, academic language.",
            deliverable1: "Successfully rewrite 3 provided casual sentences (e.g., 'This is a good idea') into elevated, professional statements (e.g., 'This is an advantageous proposal')."
          },
          {
            title: "Addressing Formal Audiences",
            objective: "Tailor speech tone and posture to command respect and attention from formal, professional audiences.",
            activity: "Posture and tone calibration exercises practicing authoritative, respectful executive presence.",
            task: "Practice delivering an opening formal greeting suited for a school board or corporate panel.",
            deliverable: "Engage in posture and tone calibration exercises, practicing how to stand and speak with a highly authoritative, executive presence.",
            deliverable1: "Successfully deliver a formal opening greeting out loud, utilizing the posture, tone, and vocabulary appropriate for addressing a school board."
          },
          {
            title: "Eliminating Colloquialisms",
            objective: "Purge slang, conversational fillers, and casual idioms entirely from prepared speeches.",
            activity: "\"Slang Spotter\" editing drills replacing casual phrases with precise terms.",
            task: "Edit a casual speech transcript to remove all informal idioms and slang.",
            deliverable: "Play 'Slang Spotter' by reviewing written transcripts and hunting down casual phrases, idioms, and slang to cross them out and replace them.",
            deliverable1: "Successfully edit a provided speech transcript, identifying and replacing every instance of informal slang with a precise, formal term."
          },
          {
            title: "Formal Announcement Assessment",
            objective: "Deliver a 3-minute formal announcement or academic briefing using professional vocabulary and formal posture.",
            activity: "Final dress rehearsal of formal briefs in front of small peer evaluation panels.",
            task: "Deliver a 3-minute formal announcement or academic briefing using professional vocabulary and formal posture.",
            deliverable: "Conduct a full dress rehearsal of your formal briefing in front of a small peer panel to ensure your posture and vocabulary remain strictly professional.",
            deliverable1: "Successfully deliver a 3-minute academic briefing to the room, maintaining absolute formal posture and utilizing elevated professional vocabulary throughout."
          },
        ],
      },
      {
        title: "Persuasive Communication & Pitching",
        overview: "Teaches classical rhetorical pillars (Ethos, Pathos, Logos), creative product pitching, handling investor objections, and persuasive presentation delivery.",
        classes: [
          {
            title: "The Three Pillars of Persuasion (Ethos, Pathos, Logos)",
            objective: "Master rhetorical persuasion by balancing credibility (Ethos), emotional connection (Pathos), and logical data (Logos).",
            activity: "Categorizing famous advertising or speech snippets into Ethos, Pathos, or Logos appeals.",
            task: "Write 3 sentences supporting a topic using one emotional appeal and one data point.",
            deliverable: "Analyze famous advertisements and speech snippets, categorizing their persuasive techniques into the buckets of Ethos, Pathos, or Logos.",
            deliverable1: "Successfully draft 3 sentences for a persuasive topic, ensuring you include at least one clear emotional appeal (Pathos) and one logical data point (Logos)."
          },
          {
            title: "Designing a Compelling Product Concept",
            objective: "Structure a creative project or business pitch highlighting unique value and problem-solving benefits.",
            activity: "Design and pitch a mock eco-friendly product concept to a panel of \"investor\" classmates.",
            task: "Complete a 4-bullet investor pitch outline for an original idea.",
            deliverable: "Collaborate to design a mock eco-friendly product, structuring a pitch that highlights the specific problem it solves and its unique market value.",
            deliverable1: "Successfully create and submit a structured 4-bullet outline that outlines the core value proposition of your original product idea."
          },
          {
            title: "Handling Investor Objections",
            objective: "Anticipate counter-arguments and address skeptical questions gracefully during a pitch.",
            activity: "\"Shark Tank\" style Q&A simulation defending project ideas against quick doubts.",
            task: "Formulate a 20-second defensive response to a mock budget objection.",
            deliverable: "Participate in a 'Shark Tank' style simulation where you must quickly and gracefully defend your product idea against rapid-fire doubts from 'investors'.",
            deliverable1: "Successfully deliver a calm, logical 20-second oral response defending your project against a specific mock objection regarding the budget."
          },
          {
            title: "Persuasive Pitch Assessment",
            objective: "Deliver a 3-minute persuasive sales or project pitch incorporating at least one emotional appeal and logical data point.",
            activity: "Live pitching session in front of an evaluating student investor panel.",
            task: "Deliver a 3-minute persuasive sales or project pitch incorporating at least one emotional appeal and logical data point.",
            deliverable: "Present your fully developed product pitch live in front of a panel of student investors, utilizing your prepared persuasive techniques.",
            deliverable1: "Successfully deliver a 3-minute persuasive pitch that clearly integrates both an emotional appeal and a factual data point to sway the audience."
          },
        ],
      },
      {
        title: "Group Discussions (GD) Fundamentals",
        overview: "Establishes structured group discussion rules, conversation initiation techniques, polite bridge phrase interjections, and active GD participation.",
        classes: [
          {
            title: "Group Discussion Etiquette & Roles",
            objective: "Understand the rules of structured Group Discussions, including initiation, active contribution, and collaborative tone.",
            activity: "Reviewing GD evaluation rubrics and identifying the traits of effective contributors vs. aggressive talkers.",
            task: "List 3 golden rules for maintaining polite etiquette in a group discussion.",
            deliverable: "Review formal Group Discussion grading rubrics to understand the distinct difference between being an effective contributor and being an aggressive talker.",
            deliverable1: "Successfully write down 3 strict 'golden rules' (e.g., 'Do not interrupt a speaker mid-sentence') for maintaining proper etiquette during a GD."
          },
          {
            title: "Initiating and Steering Conversations",
            objective: "Learn how to open a discussion strongly or steer a drifting conversation back to the central topic constructively.",
            activity: "Moderated group discussion practice on a current school or social topic with rotating observers tracking participation.",
            task: "Practice opening a GD room with a structured summary statement.",
            deliverable: "Engage in a practice group discussion where you focus specifically on how to confidently open the conversation or steer it back when it drifts.",
            deliverable1: "Successfully speak a structured, commanding summary statement designed to officially open a group discussion and set the topic."
          },
          {
            title: "Interrupting Politely & Building on Points",
            objective: "Master the art of interjecting respectfully (\"To build on what [Name] said...\") without cutting teammates off aggressively.",
            activity: "Controlled conversational relay practicing polite bridge phrases to add or counter a point.",
            task: "Use a polite bridge phrase to interject and expand on a peer's statement.",
            deliverable: "Participate in a conversational relay drill, practicing the specific timing and wording required to use bridge phrases to interject politely.",
            deliverable1: "Successfully interject during a live conversation by using a polite bridge phrase (like 'To build on that point...') to add your own thought seamlessly."
          },
          {
            title: "Group Discussion Assessment",
            objective: "Participate actively in a 10-minute group discussion, contributing at least 3 relevant points without cutting others off.",
            activity: "Live unmoderated group discussion session evaluated by instructor observation logs.",
            task: "Participate actively in a 10-minute group discussion, contributing at least 3 relevant points without cutting others off.",
            deliverable: "Join a live, unmoderated 10-minute group discussion circle while the instructor observes and logs your participation and etiquette.",
            deliverable1: "Successfully engage in the 10-minute discussion, successfully speaking at least 3 distinct, relevant points without aggressively interrupting anyone."
          },
        ],
      },
      {
        title: "Debate Fundamentals",
        overview: "Covers debate motion analysis, logical evidence citation, refutation frameworks, and delivering constructive debate speeches.",
        classes: [
          {
            title: "Motion Analysis & Case Building",
            objective: "Analyze a debate motion (Proposition) and build structured affirmative or negative case arguments.",
            activity: "Mini 2-on-2 structured debates on simplified motions (e.g., \"Uniforms vs. Casual Wear\").",
            task: "Draft 2 supporting arguments for an assigned debate motion.",
            deliverable: "Participate in mini 2-on-2 debates, practicing how to break down a simple motion and build a structured affirmative or negative case.",
            deliverable1: "Successfully draft and write down 2 distinct, logical arguments that support your assigned side of the given debate motion."
          },
          {
            title: "Logical Reasoning & Evidence Citation",
            objective: "Back up debate claims with verifiable facts, statistics, and clear logical cause-and-effect reasoning.",
            activity: "Evidence integration workshops turning unsupported claims into bulletproof argumentative statements.",
            task: "Attach a logical impact statement and evidence citation to a core argument.",
            deliverable: "Engage in an evidence workshop, taking weak, unsupported claims and rewriting them into bulletproof arguments backed by cause-and-effect logic.",
            deliverable1: "Successfully rewrite a core argument to include both a specific evidence citation and a clear statement explaining the logical impact of that evidence."
          },
          {
            title: "Rebuttal & Counter-Argumentation",
            objective: "Listen actively to opponent arguments, identify logical weaknesses, and deliver structured rebuttals.",
            activity: "\"Point-Counterpoint\" flash drills refuting mock opponent statements in 30 seconds.",
            task: "Write a 2-step rebuttal addressing a sample opponent claim.",
            deliverable: "Play 'Point-Counterpoint' flash drills, listening to a mock opponent statement and racing to deliver a structured verbal refutation within 30 seconds.",
            deliverable1: "Successfully write out a 2-step rebuttal that explicitly names the opponent's sample claim and then provides the logical counter-argument."
          },
          {
            title: "Debate Assessment",
            objective: "Deliver a 2-minute constructive debate speech presenting 2 clear arguments and 1 rebuttal against the opposing side.",
            activity: "Formal mini-debate rounds conducted in pairs or small groups.",
            task: "Deliver a 2-minute constructive debate speech presenting 2 clear arguments and 1 rebuttal against the opposing side.",
            deliverable: "Participate in a formal mini-debate round against a peer, combining all your case-building and refutation skills in a live setting.",
            deliverable1: "Successfully deliver a 2-minute debate speech that includes exactly 2 structured arguments for your side and 1 clear rebuttal against the opponent."
          },
        ],
      },
      {
        title: "Team Presentations & Critical Thinking",
        overview: "Practices team presentation synchronization, seamless physical and verbal speaker handoffs, minimalist visual slide deck integration, and collaborative delivery.",
        classes: [
          {
            title: "Synchronizing Team Presentations",
            objective: "Coordinate slide content, pacing, and core messaging collaboratively across multiple team speakers.",
            activity: "Collaborative team slide presentation where 3 students share the stage with smooth transitions.",
            task: "Map out speaker transition milestones across a shared team presentation outline.",
            deliverable: "Work with your team to review a shared presentation outline, discussing pacing and coordinating exactly who will say what to ensure a unified message.",
            deliverable1: "Successfully write down and submit a mapped outline that clearly marks the specific transition milestones where speaking roles change hands."
          },
          {
            title: "Seamless Speaker Handoffs",
            objective: "Execute professional physical and verbal handoffs between speakers on stage without awkward pauses.",
            activity: "Stage rehearsal practicing eye contact handoffs, naming the next speaker, and trading podium space.",
            task: "Practice a 30-second verbal handoff passing the mic to a teammate.",
            deliverable: "Conduct stage rehearsals focusing purely on the mechanics of trading places, making eye contact, and verbally introducing the next speaker smoothly.",
            deliverable1: "Successfully execute a 30-second spoken transition on stage, professionally introducing your teammate and stepping aside without any awkward silence."
          },
          {
            title: "Visual Slide Deck Integration",
            objective: "Design clean, minimalist visual presentation decks that support rather than clutter spoken delivery.",
            activity: "Slide review workshop auditing cluttered text slides down to core visual anchor points.",
            task: "Create a 3-slide visual deck supporting a collaborative topic.",
            deliverable: "Participate in a slide review workshop, practicing how to take heavy, text-filled slides and edit them down to clean, minimalist visual anchors.",
            deliverable1: "Successfully design and submit a digital 3-slide presentation deck that is visually clean and uses minimal text to support a topic."
          },
          {
            title: "Team Presentation Assessment",
            objective: "Deliver a 5-minute team presentation with seamless speaker handoffs and a unified visual slide deck.",
            activity: "Full comprehensive team presentation showcase in front of the classroom audience.",
            task: "Deliver a 5-minute team presentation with seamless speaker handoffs and a unified visual slide deck.",
            deliverable: "Perform a final dress rehearsal of your group's presentation, ensuring the slides, spoken content, and physical handoffs are perfectly synchronized.",
            deliverable1: "Successfully deliver a 5-minute collaborative team presentation to the audience, demonstrating smooth verbal handoffs and proper use of visual slides."
          },
        ],
      },
    ],
  },
  {
    number: 9,
    title: "Leadership Communication",
    ageRange: "Ages 14–15",
    overview:
      "Establishes classical rhetorical devices, executive speech crafting, crisis communication, unmoderated group facilitation, competitive parliamentary debate, and final capstone project defense.",
    modules: [
      {
        title: "Executive Speech Writing",
        overview: "Focuses on classical rhetorical devices (tripling, parallelism), calibrating tone for high-stakes stakeholders, drafting keynote manuscripts, and executive delivery.",
        classes: [
          {
            title: "Classical Rhetorical Devices (Tripling & Parallelism)",
            objective: "Master advanced rhetorical structures—such as tricolons (tripling), antithesis, and parallel phrasing—to make executive messaging memorable.",
            activity: "Analyzing historical master speeches to isolate and map out rhetorical patterns.",
            task: "Rewrite 2 standard sentences into powerful parallel structures using the rule of three (tripling).",
            deliverable: "Review transcripts of famous historical speeches, highlighting and mapping out the specific rhetorical patterns (like tricolons) used by master orators.",
            deliverable1: "Successfully rewrite 2 basic sentences into advanced rhetorical statements by applying parallel phrasing and the rule of three."
          },
          {
            title: "Tone Tailoring for Executive Audiences",
            objective: "Calibrate speech tone, vocabulary, and pacing to match high-stakes professional, corporate, or civic stakeholder expectations.",
            activity: "Scenario-based script editing transforming a casual community proposal into an executive-level keynote briefing.",
            task: "Edit an introductory paragraph to establish absolute executive authority and gravity.",
            deliverable: "Participate in a script editing exercise, transforming a casual community proposal draft into a highly formal, executive-level keynote briefing.",
            deliverable1: "Successfully edit and rewrite a provided introductory paragraph, elevating the vocabulary to establish unquestionable executive authority and gravity."
          },
          {
            title: "Drafting a Master Keynote Speech",
            objective: "Combine rhetorical devices, compelling hooks, and structured arguments into a comprehensive master manuscript.",
            activity: "Draft a comprehensive 4-minute keynote speech incorporating classical rhetorical devices and powerful thematic phrasing.",
            task: "Complete sections 1 and 2 (Introduction and Core Thesis) of a full-scale keynote address.",
            deliverable: "Begin drafting a comprehensive 4-minute keynote manuscript, focusing on integrating the rhetorical devices and executive tone practiced previously.",
            deliverable1: "Successfully write and submit the fully polished Introduction and Core Thesis sections of your master keynote manuscript."
          },
          {
            title: "Executive Keynote Assessment",
            objective: "Submit a polished speech manuscript and deliver a 4-minute compelling keynote address with high executive presence.",
            activity: "Formal podium delivery of final master keynotes under simulated executive presentation conditions.",
            task: "Submit a polished speech manuscript and deliver a 4-minute compelling keynote address with high executive presence.",
            deliverable: "Prepare for your final keynote by practicing your formal podium delivery under strict, simulated executive presentation conditions.",
            deliverable1: "Successfully submit your final written manuscript and deliver a highly polished, 4-minute keynote address with commanding executive presence."
          },
        ],
      },
      {
        title: "Advanced Public Speaking & Delivery",
        overview: "Develops master-level auditorium projection, de-escalation techniques for hostile audiences, rapid impromptu speaking structure, and unscripted stage command.",
        classes: [
          {
            title: "Master-Level Voice Projection & Pacing",
            objective: "Command large auditoriums using expert breath support, dramatic pacing, and strategic silence for emotional weight.",
            activity: "Acoustic and pacing exercises practicing micro-pauses before high-impact statements.",
            task: "Read a dramatic excerpt incorporating a strict 3-second strategic pause before the climax.",
            deliverable: "Engage in advanced acoustic exercises, practicing how to use breath support and micro-pauses to command the space in a large auditorium setting.",
            deliverable1: "Successfully read a dramatic excerpt out loud, demonstrating total control by executing a silent, dramatic 3-second pause right before the climax."
          },
          {
            title: "Handling Hostile or Challenging Audiences",
            objective: "Maintain complete composure, poise, and empathetic authority when confronting skeptical, hostile, or trap-laden questions.",
            activity: "\"Crisis Management Q&A\" simulation fielding aggressive objections from mock adversarial audience members.",
            task: "Formulate a calm, de-escalating 30-second response to an aggressive challenge.",
            deliverable: "Participate in a 'Crisis Management' simulation, standing at the podium while peers act as a hostile audience firing aggressive objections at you.",
            deliverable1: "Successfully listen to a simulated aggressive challenge and deliver a calm, 30-second verbal response that de-escalates the tension gracefully."
          },
          {
            title: "High-Stakes Impromptu Speaking",
            objective: "Think, structure, and articulate complex arguments on complex topics with zero preparation time.",
            activity: "Impromptu speaking challenge picking a random complex topic and speaking for 2 minutes with 30 seconds of prep.",
            task: "Deliver a 2-minute impromptu speech on a randomly drawn abstract concept.",
            deliverable: "Take part in an impromptu challenge where you draw a complex, abstract topic and have only 30 seconds to mentally structure a full argument.",
            deliverable1: "Successfully deliver a highly structured, 2-minute impromptu speech on the randomly drawn complex topic without relying on written notes."
          },
          {
            title: "Advanced Delivery Assessment",
            objective: "Deliver a 4-minute polished speech from memory or minimal notes, demonstrating exceptional stage command and emotional resonance.",
            activity: "Unscripted or minimal-note platform delivery showcase.",
            task: "Deliver a 4-minute polished speech from memory or minimal notes, demonstrating exceptional stage command and emotional resonance.",
            deliverable: "Rehearse your delivery to transition away from reading a script, preparing to perform from memory or using only minimal note cards.",
            deliverable1: "Successfully deliver a 4-minute polished speech to the audience from memory (or minimal notes), demonstrating exceptional emotional resonance and command."
          },
        ],
      },
      {
        title: "Group Discussion & Logical Argumentation",
        overview: "Establishes unmoderated group dynamics management, logical fallacy detection in real-time discussions, opinion synthesis, and leadership consensus building.",
        classes: [
          {
            title: "Managing Complex Group Dynamics",
            objective: "Guide unmoderated group discussions, neutralize dominant voices, and draw out quieter contributors diplomatically.",
            activity: "High-level unmoderated group discussion on complex ethical or technological dilemmas.",
            task: "Intervene gracefully to redirect conversational dominance toward a quieter participant.",
            deliverable: "Join a high-level, unmoderated discussion on a complex dilemma, practicing how to guide the flow of conversation without being officially in charge.",
            deliverable1: "Successfully execute a graceful verbal intervention during the live discussion to stop a dominant speaker and invite a quieter participant to share."
          },
          {
            title: "Logical Fallacy Identification",
            objective: "Spot and dismantle common logical fallacies (e.g., straw man, ad hominem, slippery slope) in real-time discussions.",
            activity: "Fallacy-spotting workshops analyzing recorded or live debate transcripts for flawed reasoning.",
            task: "Identify and write down the specific logical fallacy present in a sample argument statement.",
            deliverable: "Participate in a fallacy-spotting workshop, analyzing debate transcripts to locate and name flawed reasoning like 'straw man' or 'ad hominem' arguments.",
            deliverable1: "Successfully read a sample flawed argument and write down the exact name and explanation of the logical fallacy being used."
          },
          {
            title: "Synthesizing Disparate Opinions",
            objective: "Listen across conflicting viewpoints in a heated discussion and weave them into a cohesive summary consensus.",
            activity: "Consensus-building simulation tracking multiple conflicting arguments and formulating a unifying resolution.",
            task: "Draft a 3-sentence synthesis summarizing opposing views into a shared compromise.",
            deliverable: "Engage in a consensus simulation, listening to multiple conflicting arguments and practicing the mental skill of weaving them into a unifying resolution.",
            deliverable1: "Successfully write a 3-sentence summary that fairly acknowledges two opposing views and proposes a logical, shared compromise."
          },
          {
            title: "Group Leadership Assessment",
            objective: "Lead and contribute to a formal group discussion, successfully synthesizing disparate opinions into a unified closing summary.",
            activity: "Live unmoderated leadership panel discussion evaluated on synthesis and facilitation quality.",
            task: "Lead and contribute to a formal group discussion, successfully synthesizing disparate opinions into a unified closing summary.",
            deliverable: "Take part in a live, unmoderated leadership panel discussion where you will be evaluated on your ability to actively facilitate and synthesize the group's ideas.",
            deliverable1: "Successfully lead the discussion by actively managing the flow and providing a final, unified closing summary that synthesizes the group's disparate opinions."
          },
        ],
      },
      {
        title: "Competitive Debate & Counter-Argumentation",
        overview: "Covers advanced closed-loop cross-examination techniques, point-by-point refutation flow-sheeting, parliamentary debate protocols, and tournament-style debate rounds.",
        classes: [
          {
            title: "Advanced Cross-Examination Frameworks",
            objective: "Master the art of direct cross-examination, asking targeted, closed-loop questions to expose opponent vulnerabilities.",
            activity: "Formal debate round with cross-examination periods and timed rebuttals.",
            task: "Draft 3 strategic cross-examination questions designed to test an opponent's core premise.",
            deliverable: "Engage in a mock cross-examination period, practicing how to ask rapid, closed-loop questions designed to trap an opponent or expose logical flaws.",
            deliverable1: "Successfully draft and write down 3 highly strategic, targeted questions designed specifically to test the vulnerabilities of an opponent's core argument."
          },
          {
            title: "Dismantling Opponent Arguments (Refutation)",
            objective: "Execute rigorous point-by-point refutations using evidence matrices and impact comparison frameworks.",
            activity: "\"Flow-sheeting\" drills mapping out opponent arguments and pairing them with immediate counter-claims.",
            task: "Construct a 2-step refutation block targeting an opponent's primary evidence citation.",
            deliverable: "Participate in 'flow-sheeting' drills, practicing the rapid note-taking method used by debaters to map out an opponent's case and pair it with counter-claims.",
            deliverable1: "Successfully write out a 2-step refutation block that directly attacks an opponent's primary piece of evidence and provides an overriding counter-impact."
          },
          {
            title: "Parliamentary Debate Formatting",
            objective: "Navigate formal parliamentary structure, speaker roles (Prime Minister, Leader of Opposition), and procedural protocols.",
            activity: "Mock parliamentary briefing and procedural walkthrough for structured debate rounds.",
            task: "Outline the structural responsibilities of the second speaker in a debate team.",
            deliverable: "Attend a mock parliamentary briefing to walk through the strict procedural protocols and specific speaker roles required in a tournament setting.",
            deliverable1: "Successfully write down a clear outline detailing the specific duties and speaking order of the second speaker in a parliamentary debate."
          },
          {
            title: "Competitive Debate Assessment",
            objective: "Deliver a 3-minute debate speech featuring rigorous cross-examination responses and structured point-by-point rebuttals.",
            activity: "Formal competitive debate tournament round with cross-examination and scoring judges.",
            task: "Deliver a 3-minute debate speech featuring rigorous cross-examination responses and structured point-by-point rebuttals.",
            deliverable: "Participate in a full, formal competitive debate tournament round, taking on your assigned team role in front of scoring judges.",
            deliverable1: "Successfully deliver your 3-minute debate speech, demonstrating the ability to handle cross-examination and execute structured point-by-point rebuttals."
          },
        ],
      },
      {
        title: "Leadership & Professional Communication Capstone",
        overview: "Practices visionary crisis messaging, executive networking etiquette, capstone slide defense, and capstone presentation assessments.",
        classes: [
          {
            title: "Visionary Leadership Messaging & Crisis Comms",
            objective: "Craft communication strategies for corporate or institutional growth visions and high-pressure crisis scenarios.",
            activity: "Analyzing real-world corporate crisis announcements and drafting transparent leadership responses.",
            task: "Write a 1-page crisis communication statement addressing an institutional emergency.",
            deliverable: "Analyze real-world corporate crisis announcements to understand tone and transparency, then practice drafting crisis responses for simulated scenarios.",
            deliverable1: "Successfully write and submit a full 1-page crisis communication statement that clearly addresses a simulated institutional emergency with authority and empathy."
          },
          {
            title: "Professional Networking & Executive Presence",
            objective: "Master executive-level professional networking etiquette, elevator framing, and stakeholder relationship building.",
            activity: "Mock networking mixer simulation practicing professional introductions and high-level dialogue management.",
            task: "Deliver a 90-second executive networking pitch to a visiting professional panel.",
            deliverable: "Engage in a mock networking mixer simulation, practicing the nuances of walking up to professionals, shaking hands, and delivering high-level dialogue.",
            deliverable1: "Successfully deliver a polished, 90-second executive networking pitch to a panel of visiting professionals, maintaining excellent eye contact and posture."
          },
          {
            title: "Capstone Project Preparation & Slide Defense",
            objective: "Assemble a comprehensive leadership manifesto or community initiative project deck and prepare for rigorous defense.",
            activity: "Finalizing capstone proposal slides and running preliminary peer-review defense simulations.",
            task: "Finalize the visual presentation deck and Q&A defense talking points for the capstone project.",
            deliverable: "Work on finalizing your capstone proposal slides and participate in a preliminary peer-review simulation to practice defending your project against tough questions.",
            deliverable1: "Successfully complete and submit your final visual presentation deck, along with a prepared outline of Q&A defense talking points."
          },
          {
            title: "Capstone Defense & Demonstration Assessment",
            objective: "Deliver a 5-minute capstone presentation and successfully defend the project during a rigorous 3-minute Q&A defense session.",
            activity: "Formal capstone presentation showcase before a panel of evaluator instructors and peers.",
            task: "Deliver a 5-minute capstone presentation and successfully defend the project during a rigorous 3-minute Q&A defense session.",
            deliverable: "Participate in the ultimate capstone showcase event, presenting your comprehensive leadership project before a formal panel of evaluator instructors and peers.",
            deliverable1: "Successfully deliver the 5-minute capstone presentation and confidently survive the rigorous 3-minute Q&A defense session that follows."
          },
        ],
      },
    ],
  },
];

export function getGradeByNumber(number) {
  return grades.find((g) => g.number === Number(number));
}

export function getModule(gradeNumber, moduleIndex) {
  const grade = getGradeByNumber(gradeNumber);
  if (!grade) return { grade: null, module: null };
  const idx = Number(moduleIndex);
  const module = grade.modules[idx];
  if (!module) return { grade, module: null };
  return { grade, module, index: idx };
}