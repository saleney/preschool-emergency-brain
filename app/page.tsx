"use client";

import { useMemo, useRef, useState } from "react";

type Activity = {
  category: string;
  title: string;
  minutes: number;
  vibe: string;
  ages: string;
  say: string;
  steps: string[];
  learning: string;
  rescue: string;
};

const categories = [
  { id: "story", icon: "📖", label: "Tell a story", note: "My mind is blank" },
  { id: "song", icon: "🎵", label: "Sing a song", note: "Give me the words" },
  { id: "transition", icon: "👣", label: "Move us along", note: "We need to go now" },
  { id: "calm", icon: "🌙", label: "Calm the room", note: "The volume is volume-ing" },
  { id: "energy", icon: "☀️", label: "Wake them up", note: "We have melted" },
  { id: "snack", icon: "🍓", label: "Start a conversation", note: "Snack is silent" },
  { id: "dropoff", icon: "🌱", label: "Welcome a child", note: "Drop off is tender" },
  { id: "pickup", icon: "🧩", label: "Survive pickup", note: "The day is not over" },
];

const activities: Activity[] = [
  { category: "story", title: "The Very Suspicious Pigeon", minutes: 3, vibe: "participatory", ages: "3 to 6", say: "Once there was a pigeon who was certain someone had stolen his favorite crumb. He looked left. He looked right. Then he looked at us.", steps: ["Ask what the children notice about this extremely suspicious pigeon.", "Wonder together where the crumb might be and follow one of their theories.", "Let the children decide what the pigeon discovers and how the mystery ends."], learning: "Prediction, expressive language, shared humor", rescue: "Collect three lightning fast theories, choose one together, and end with one enormous pigeon gasp." },
  { category: "story", title: "The Pocket Sized Dragon", minutes: 5, vibe: "gentle adventure", ages: "3 to 6", say: "This morning I found a dragon in my pocket. It was smaller than my thumb, and it had one very serious problem.", steps: ["Ask children what the problem might be.", "Choose one answer and ask how the group could help.", "Let each child offer one tiny object for the dragon’s journey."], learning: "Narrative thinking, problem solving, imagination", rescue: "The dragon yawns, curls into a cinnamon roll shape, and falls asleep in your pocket. Story complete." },
  { category: "story", title: "Three Things Make a Story", minutes: 2, vibe: "instant improv", ages: "4 to 6", say: "I need three ingredients: a character, a place, and one very strange problem.", steps: ["Take one answer for each ingredient.", "Tell a beginning in one sentence.", "Let the children solve the problem, then finish with ‘and that is exactly what they did.’"], learning: "Story structure, flexible thinking, collaboration", rescue: "Skip the middle. Ask, ‘What fixed everything?’ Use the answer and finish immediately." },
  { category: "story", title: "The Sound Effect Forest", minutes: 5, vibe: "wriggly story", ages: "2 to 6", say: "We are entering a forest where every single thing makes a sound. What might we hear there?", steps: ["Gather a few ideas, then let children choose a sound they want to add to the forest.", "Begin walking through the imagined forest and pause so their sounds can shape what happens next.", "Ask what everyone finds at the end of the path and build the ending from their answer."], learning: "Listening, group coordination, symbolic play", rescue: "Whisper, ‘Something is listening to our forest.’ Hear every sound once more, then let the forest become quiet." },
  { category: "song", title: "Hello, Everybody", minutes: 2, vibe: "warm greeting", ages: "2 to 6", say: "Tune: Goodnight, Ladies. Sing each line slowly and add a wave.", steps: ["Hello, everybody. Hello, everybody.", "Hello, everybody. It’s so good to see you.", "Repeat with ‘I’m glad that you are here’ or sing individual names."], learning: "Belonging, name recognition, group connection", rescue: "Sing one verse for the whole group instead of every individual name." },
  { category: "song", title: "Name and Motion", minutes: 5, vibe: "active greeting", ages: "3 to 6", say: "Salene, Salene, show us what to do. Salene, Salene, we will copy you.", steps: ["Use the tune of Rain, Rain, Go Away.", "Invite the named child to choose one simple motion.", "The group copies it for four beats, then move to the next child."], learning: "Identity, leadership, motor imitation", rescue: "Let three children choose together, then sing one final verse for ‘everybody.’" },
  { category: "song", title: "Open, Shut Them", minutes: 2, vibe: "settling", ages: "2 to 5", say: "Open, shut them. Open, shut them. Give a little clap, clap, clap.", steps: ["Place them in your lap, lap, lap.", "Creep them, crawl them, slowly crawl them right up to your chin.", "Open up your little mouth, but do not let them in."], learning: "Motor control, rhythm, body awareness", rescue: "Finish after the first verse and place hands quietly in laps." },
  { category: "song", title: "Our Song, Our Ideas", minutes: 3, vibe: "cheerful invention", ages: "2 to 6", say: "Tune: If You’re Happy and You Know It. What should our song ask everyone to do first?", steps: ["Use one child’s movement idea for the first verse.", "Notice how the group changes it and invite a second idea that feels different.", "Let the children choose one final movement everyone can do in their own way."], learning: "Musical invention, agency, shared attention", rescue: "Take one idea, sing it twice, and declare it today’s extremely short masterpiece." },
  { category: "transition", title: "The Secret Mission", minutes: 2, vibe: "focused", ages: "3 to 6", say: "We need to get from here to there together. What should our secret mission be?", steps: ["Name the destination and one real need, such as keeping the pathway clear.", "Invite one or two ideas for how the group could travel with that need in mind.", "Try an idea together and notice what helped everyone arrive."], learning: "Spatial awareness, collaborative planning, group care", rescue: "The mission becomes beautifully simple: notice who is near you and travel together." },
  { category: "transition", title: "Find Your Traveling Body", minutes: 3, vibe: "playful movement", ages: "2 to 6", say: "Look at the space between us and the rug. How could your body travel through it?", steps: ["Invite children to notice how much space is available and choose a movement that fits.", "Pause halfway to notice the different solutions the group invented.", "Ask how bodies might change as they arrive and find a place together."], learning: "Gross motor planning, spatial awareness, imaginative movement", rescue: "Ask everyone to choose the clearest path they can see and take it in their own way." },
  { category: "transition", title: "Notice Your Way", minutes: 2, vibe: "curious", ages: "3 to 6", say: "Before we move, look around. What is one thing you notice on the way to where we are going?", steps: ["Name the destination, then take two or three quick observations.", "Invite children to travel while looking for one more detail.", "At the destination, collect a few discoveries that surprised them."], learning: "Observation, environmental awareness, shared attention", rescue: "Choose one thing everyone can look for, then head there and see who notices it." },
  { category: "calm", title: "Smell the Flower, Cool the Cocoa", minutes: 2, vibe: "regulating", ages: "2 to 6", say: "Imagine you found a flower no one has ever seen before. What does yours smell like?", steps: ["Let children picture their own flower, then breathe in slowly to smell it.", "Imagine a warm drink of their choosing and blow slowly so it is safe to sip.", "Notice together whether anything in their bodies feels different after another breath."], learning: "Breath control, interoception, self regulation", rescue: "Take one slow smell and one long cooling breath, then ask what everyone imagined." },
  { category: "calm", title: "Listen Until It Disappears", minutes: 2, vibe: "quiet focus", ages: "3 to 6", say: "I am going to make one sound. Raise your finger when you cannot hear it anymore.", steps: ["Use a bell, soft hum, or tap a cup gently.", "Children listen with eyes open or lowered.", "Notice the quiet for one extra breath."], learning: "Auditory attention, patience, sensory awareness", rescue: "Make one short sound and ask what they heard immediately after it." },
  { category: "calm", title: "Heavy Hands", minutes: 3, vibe: "grounding", ages: "2 to 6", say: "What kind of pressure would feel good to your body right now: hands, feet, shoulders, or none at all?", steps: ["Invite children to press their palms together, push their feet into the floor, or simply watch.", "Try the group’s chosen pressure for a few seconds, then release and notice the difference.", "Ask whether anyone has another safe idea for helping their body feel grounded."], learning: "Proprioception, body awareness, self knowledge", rescue: "Choose one comfortable squeeze or push, count to three together, and release." },
  { category: "energy", title: "Five Second Dance Party", minutes: 2, vibe: "joyful burst", ages: "2 to 6", say: "For five seconds, show us how your body wants to move today. Big, tiny, wobbly, serious: you decide.", steps: ["Make room for each child to choose a movement that works for their body.", "Pause to notice the different movement ideas in the group.", "Invite everyone to borrow or combine one another’s ideas for a final five seconds."], learning: "Body agency, gross motor movement, creative expression", rescue: "Ask everyone to find a final shape they love, admire the instant sculpture garden, and finish." },
  { category: "energy", title: "Move If It’s True", minutes: 5, vibe: "connecting", ages: "3 to 6", say: "Jump once if you like strawberries. Touch your toes if you have ever seen a dog.", steps: ["Offer inclusive, low stakes statements.", "Invite children to suggest one prompt each.", "End with ‘wave if you are part of this class.’"], learning: "Community knowledge, listening, gross motor skills", rescue: "Use three rapid prompts and finish with a group wave." },
  { category: "energy", title: "Invisible Ball", minutes: 3, vibe: "group play", ages: "3 to 6", say: "I am holding an invisible ball. It is very bouncy. Watch how I pass it.", steps: ["Mime the size, weight, and texture.", "Pass it to one child who changes it before passing again.", "Let the final child place it carefully in an imaginary box."], learning: "Symbolic thinking, turn taking, motor planning", rescue: "The ball pops. Everyone catches one invisible piece and sits." },
  { category: "snack", title: "Would You Rather: Tiny Edition", minutes: 5, vibe: "silly conversation", ages: "3 to 6", say: "While we eat: would you rather have a mouse sized elephant or an elephant sized mouse?", steps: ["Let everyone keep eating while children share a choice, a reason, or simply listen.", "Follow an interesting theory with ‘What makes you think that?’ or ‘Does anyone imagine it differently?’", "Invite a child to offer the next impossible choice for the table."], learning: "Reasoning, expressive language, perspective taking", rescue: "Hear two answers, wonder aloud how both could be true, and let the conversation wander wherever snack takes it." },
  { category: "snack", title: "The Noticing Round", minutes: 3, vibe: "thoughtful", ages: "3 to 6", say: "As we sit and eat together, what is one tiny thing you noticed today that someone else might have missed?", steps: ["Offer your own brief noticing, then leave room for children to join when they want to.", "Let children pass, keep eating, or build on someone else’s observation.", "Wonder about any connection between two things the group noticed."], learning: "Observation, memory, conversational listening", rescue: "Notice one thing at the table right now and invite anyone who wants to add another detail." },
  { category: "snack", title: "Invent a Restaurant", minutes: 5, vibe: "creative", ages: "3 to 6", say: "Imagine this snack table is a restaurant for animals. Who might arrive, and what would they hope is on the menu?", steps: ["Let children eat while they imagine the customers, menu, and wildly impractical restaurant name.", "Follow their ideas with questions about where the animals would sit or how they would order.", "Connect children’s ideas into one shared restaurant instead of deciding the details for them."], learning: "Imagination, perspective taking, collaborative planning", rescue: "Choose one animal customer and collect a few menu suggestions while everyone keeps eating." },
  { category: "dropoff", title: "A Job That Matters", minutes: 3, vibe: "purposeful welcome", ages: "2 to 6", say: "I am glad you are here. I need someone I trust to help me with something important.", steps: ["Offer a real, achievable job such as placing napkins or checking the plants.", "Stay nearby while the child begins.", "Name the impact: ‘Now everyone has what they need.’"], learning: "Belonging, agency, routine participation", rescue: "Offer a choice between carrying one item or holding your hand while you do it together." },
  { category: "dropoff", title: "The Window Goodbye", minutes: 3, vibe: "predictable comfort", ages: "2 to 5", say: "Let’s do our special goodbye, then we will watch until your grown up is out of sight.", steps: ["Use the family’s chosen hug, phrase, or wave.", "Move to one consistent viewing spot.", "Name the next concrete step in the child’s day."], learning: "Separation routine, emotional security, sequence", rescue: "Say, ‘You miss them. I will stay close while your body gets ready.’ Offer a familiar object or activity." },
  { category: "dropoff", title: "Find the Morning Surprise", minutes: 5, vibe: "curious redirect", ages: "2 to 6", say: "Something in our room is different this morning. Will you help me find it?", steps: ["Change or place one small, safe object before arrival.", "Search beside the child without rushing.", "Let the discovery lead into the first activity."], learning: "Visual scanning, curiosity, classroom connection", rescue: "Give a warm clue immediately and find it together." },
  { category: "pickup", title: "Mystery Classroom Object", minutes: 5, vibe: "seated guessing", ages: "3 to 6", say: "I am thinking of something in this room. What question could help us figure it out?", steps: ["Stay seated together and choose any visible or familiar classroom object in your mind.", "Let children ask open or yes and no questions, explain their theories, and revise their guesses.", "When someone leaves, keep the same mystery going or begin a fresh one with whoever remains."], learning: "Question forming, deduction, descriptive language", rescue: "Offer one beautifully obvious clue, celebrate the guesses, and begin a new mystery if there is time." },
  { category: "pickup", title: "One Thing Museum", minutes: 5, vibe: "seated reflection", ages: "3 to 6", say: "Let’s build an imaginary museum of our day. What is one moment, idea, or discovery you would put inside?", steps: ["Remain seated and invite children to describe something they would add to the imaginary museum.", "Wonder what each exhibit might be called or what another child notices about it.", "Keep adding exhibits as children leave; there is no final tour or ending to miss."], learning: "Reflection, communication, shared memory", rescue: "Choose one shared moment from the day and let anyone add one detail to the imaginary exhibit." },
  { category: "pickup", title: "The Story That Keeps Going", minutes: 3, vibe: "seated collaboration", ages: "2 to 6", say: "Let’s make a story that can keep going for exactly as long as we are waiting. Who or what should it begin with?", steps: ["Stay seated and begin with one child’s character or setting idea.", "Invite whoever wants to add one sentence, sound, question, or possibility.", "If a child leaves, wave them into the story and continue with whoever is still there. No ending required."], learning: "Collaborative storytelling, listening, flexible thinking", rescue: "Ask, ‘And what surprising thing happened next?’ Take one answer, then pause the story until another waiting day." },
];

const timeOptions = [2, 5, 10];
const emergencyActivities = activities.filter((item) => !["snack", "dropoff", "pickup"].includes(item.category));

export default function Home() {
  const [category, setCategory] = useState<string | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [current, setCurrent] = useState<Activity | null>(null);
  const [copied, setCopied] = useState(false);
  const [generationMode, setGenerationMode] = useState<"random" | "filtered">("random");
  const timeSectionRef = useRef<HTMLDivElement>(null);

  const available = useMemo(() => activities.filter((item) => (!category || item.category === category) && (!time || item.minutes <= time)), [category, time]);

  function revealResult() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => document.getElementById("rescue")?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" }), 50);
  }

  function chooseFrom(pool: Activity[], mode: "random" | "filtered") {
    if (!pool.length) return;
    const choices = current && pool.length > 1 ? pool.filter((item) => item.title !== current.title) : pool;
    setCurrent(choices[Math.floor(Math.random() * choices.length)]);
    setGenerationMode(mode);
    setCopied(false);
    revealResult();
  }

  function generateRandom() {
    setCategory(null);
    setTime(null);
    chooseFrom(emergencyActivities, "random");
  }

  function generateFiltered() {
    chooseFrom(available, "filtered");
  }

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    setCurrent(null);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => timeSectionRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" }));
  }

  async function copyCard() {
    if (!current) return;
    const text = `${current.title}\n\nSAY THIS\n“${current.say}”\n\nDO THIS\n${current.steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\nTHEY ARE LEARNING\n${current.learning}\n\nIF THEY ARE OVER IT\n${current.rescue}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      helper.remove();
    } finally {
      setCopied(true);
    }
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Emergency Brain home"><span>✦</span> EMERGENCY BRAIN</a>
        <span className="teacher-note">Made for the moment your teacher brain leaves the building.</span>
      </header>

      <section className="hero" id="top">
        <div className="scribble scribble-one" aria-hidden="true">A</div>
        <div className="scribble scribble-two" aria-hidden="true">✿</div>
        <p className="eyebrow">A preschool teacher’s pocket rescue</p>
        <h1>Fourteen children are looking at you.</h1>
        <p className="hero-sub">You know hundreds of things to do. You can remember exactly none of them. Tap the crisis. Get the words. Save the moment.</p>
        <button type="button" className="panic-button" onClick={generateRandom}>
          <span>JUST GIVE ME SOMETHING</span>
          <small>No choices. Just rescue me.</small>
        </button>
      </section>

      <section className="chooser" aria-labelledby="need-heading">
        <div className="section-heading">
          <p>OR CHOOSE</p>
          <h2 id="need-heading">What do you need?</h2>
        </div>
        <div className="category-grid">
          {categories.map((item) => (
            <button type="button" key={item.id} className={`category ${category === item.id ? "selected" : ""}`} onClick={() => selectCategory(item.id)} aria-pressed={category === item.id}>
              <span className="category-icon" aria-hidden="true">{item.icon}</span>
              <span><strong>{item.label}</strong><small>{item.note}</small></span>
              <span className="arrow">↗</span>
            </button>
          ))}
        </div>

        <div className="time-row" ref={timeSectionRef}>
          <div>
            <p className="step-label">STEP TWO <span>optional</span></p>
            <h3>How much time do you have?</h3>
          </div>
          <div className="time-options">
            {timeOptions.map((value) => <button type="button" key={value} onClick={() => { setTime(time === value ? null : value); setCurrent(null); }} className={time === value ? "selected" : ""} aria-pressed={time === value}>Up to {value} min</button>)}
          </div>
        </div>

        <button type="button" className="generate-button" disabled={!category || available.length === 0} onClick={generateFiltered}>
          GIVE ME AN IDEA <span>→</span>
        </button>
        {category && time && available.length === 0 && <p className="no-match" role="status">Nothing in this need fits that time yet. Choose a little more time.</p>}
      </section>

      {current && (
        <section className="result-wrap" id="rescue" aria-live="polite">
          <div className="result-card">
            <div className="result-top">
              <div>
                <span className="result-category">{categories.find((item) => item.id === current.category)?.icon} {categories.find((item) => item.id === current.category)?.label}</span>
                <h2>{current.title}</h2>
              </div>
              <div className="badges"><span>⏱ {current.minutes} min</span><span>ages {current.ages}</span><span>{current.vibe}</span></div>
            </div>

            <div className="say-box">
              <p>SAY THIS</p>
              <blockquote>“{current.say}”</blockquote>
            </div>

            <div className="result-columns">
              <div className="do-this">
                <p className="card-label">DO THIS</p>
                <ol>{current.steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol>
              </div>
              <div className="side-notes">
                <div className="escape"><p>IF THEY ARE OVER IT</p><span>{current.rescue}</span></div>
                <div><p>THEY ARE LEARNING</p><span>{current.learning}</span></div>
              </div>
            </div>

            <div className="result-actions">
              <button type="button" onClick={generationMode === "random" ? generateRandom : generateFiltered}>Another idea ↻</button>
              <button type="button" onClick={copyCard}>{copied ? "Copied! ✓" : "Copy for later ⧉"}</button>
            </div>
          </div>
        </section>
      )}

      <footer>
        <p><strong>You are not unprepared.</strong> Your retrieval system is simply offline.</p>
        <span>Built with deep respect for teachers holding seventeen things in their heads.</span>
      </footer>
    </main>
  );
}
