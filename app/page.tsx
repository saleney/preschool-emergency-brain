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
  { id: "story", icon: "story", label: "Tell a Story" },
  { id: "song", icon: "song", label: "Sing a Song" },
  { id: "transition", icon: "transition", label: "Transition Time" },
  { id: "snack", icon: "snack", label: "Snack Conversation" },
  { id: "pickup", icon: "pickup", label: "Pickup" },
  { id: "dropoff", icon: "dropoff", label: "Drop-Off" },
  { id: "calm", icon: "calm", label: "Bring the Energy Down" },
  { id: "energy", icon: "energy", label: "Bring the Energy Up" },
] as const;

type CategoryIconName = (typeof categories)[number]["icon"];

function CategoryIcon({ name }: { name: CategoryIconName }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {name === "story" && <><path {...common} d="M8 12.5c6-1.8 11.4-.8 16 3v23c-4.6-3.8-10-4.8-16-3V12.5Z" /><path {...common} d="M40 12.5c-6-1.8-11.4-.8-16 3v23c4.6-3.8 10-4.8 16-3V12.5Z" /><path {...common} d="M13 20.5c2.5-.3 4.6.1 6.5 1.2M13 26.5c2.5-.3 4.6.1 6.5 1.2" /></>}
      {name === "song" && <><path {...common} d="M20 35.5V12l18-3.5V32M20 18.5 38 15" /><ellipse {...common} cx="14.5" cy="35.5" rx="5.5" ry="4" /><ellipse {...common} cx="32.5" cy="32" rx="5.5" ry="4" /></>}
      {name === "transition" && <><path {...common} d="M8 25h27m-6-7 7 7-7 7" /><path {...common} d="M13 13c2.5-3 5.5-2.2 6.3.5.7 2.4-1.1 4.5-4.1 5.1-3.5.7-5.8-2.7-2.2-5.6ZM27 34c2.6-2.8 5.6-1.8 6.1.9.5 2.4-1.5 4.3-4.5 4.6-3.5.3-5.4-3.2-1.6-5.5Z" /></>}
      {name === "snack" && <><path {...common} d="M8 33h32M12 33c1.2 5 5 7 12 7s10.8-2 12-7" /><path {...common} d="M18 27c-3-4.5-1.7-9.7 2.5-11.5 1.6-.7 2.5-2.6 2.5-5.5M30 27c3-4.5 1.7-9.7-2.5-11.5-1.6-.7-2.5-2.6-2.5-5.5M24 16c-2.5-3.4-5.8-3.6-8-1.8" /></>}
      {name === "pickup" && <><path {...common} d="M9 39V10h23v29M15 39V16h11v23M32 21h7v18M32 39h10" /><path {...common} d="M35.5 8a4.5 4.5 0 1 0 0 .1M35.5 5.5v2.8l2 1.2" /></>}
      {name === "dropoff" && <><path {...common} d="M10 39V9h23v30M17 39V16h9v23M37 17v18m-4-4 4 4 4-4" /><path {...common} d="M20 25.5h.1" /></>}
      {name === "calm" && <><path {...common} d="M11 14c5-3.5 21-3.5 26 0M14 22c5-3 15-3 20 0M18 30c3.5-2 8.5-2 12 0m-5 7 5 4 5-4" /></>}
      {name === "energy" && <><circle {...common} cx="24" cy="25" r="7" /><path {...common} d="M24 7v6M24 37v4M6 25h6M36 25h6M11.5 12.5l4.3 4.3M32.2 33.2l4.3 4.3M36.5 12.5l-4.3 4.3M15.8 33.2l-4.3 4.3m3.2-24.2 5-4 5 4" /></>}
    </svg>
  );
}

const activities: Activity[] = [
  { category: "story", title: "The Very Suspicious Pigeon", minutes: 3, vibe: "participatory", ages: "3 to 6", say: "Once there was a pigeon who was certain someone had stolen his favorite crumb. He looked left. He looked right. Then he looked at us.", steps: ["Ask what the children notice about this extremely suspicious pigeon.", "Wonder together where the crumb might be and follow one of their theories.", "Let the children decide what the pigeon discovers and how the mystery ends."], learning: "Prediction, expressive language, shared humor", rescue: "Collect three lightning fast theories, choose one together, and end with one enormous pigeon gasp." },
  { category: "story", title: "The Pocket Sized Dragon", minutes: 5, vibe: "gentle adventure", ages: "3 to 6", say: "This morning I found a dragon in my pocket. It was smaller than my thumb, and it had one very serious problem.", steps: ["Ask children what the problem might be.", "Choose one answer and ask how the group could help.", "Let each child offer one tiny object for the dragon’s journey."], learning: "Narrative thinking, problem solving, imagination", rescue: "The dragon yawns, curls into a cinnamon roll shape, and falls asleep in your pocket. Story complete." },
  { category: "story", title: "Three Things Make a Story", minutes: 2, vibe: "instant improv", ages: "4 to 6", say: "I need three ingredients: a character, a place, and one very strange problem.", steps: ["Take one answer for each ingredient.", "Tell a beginning in one sentence.", "Let the children solve the problem, then finish with ‘and that is exactly what they did.’"], learning: "Story structure, flexible thinking, collaboration", rescue: "Skip the middle. Ask, ‘What fixed everything?’ Use the answer and finish immediately." },
  { category: "story", title: "The Sound Effect Forest", minutes: 5, vibe: "wriggly story", ages: "2 to 6", say: "We are entering a forest where every single thing makes a sound. What might we hear there?", steps: ["Gather a few ideas, then let children choose a sound they want to add to the forest.", "Begin walking through the imagined forest and pause so their sounds can shape what happens next.", "Ask what everyone finds at the end of the path and build the ending from their answer."], learning: "Listening, group coordination, symbolic play", rescue: "Whisper, ‘Something is listening to our forest.’ Hear every sound once more, then let the forest become quiet." },
  { category: "song", title: "Hello, Everybody", minutes: 2, vibe: "warm greeting", ages: "2 to 6", say: "Tune: Goodnight, Ladies. Hello, everybody. It’s so good to see you.", steps: ["Sing one verse for the whole group.", "Invite children to add a name, wave, sound, or gesture for the next verse.", "Follow one or two of their ideas, then sing a final hello together."], learning: "Belonging, name recognition, musical invention", rescue: "Sing one hello for everybody and invite a group wave." },
  { category: "song", title: "Name and Motion", minutes: 5, vibe: "active greeting", ages: "3 to 6", say: "Salene, Salene, show us what to do. Salene, Salene, we will copy you.", steps: ["Use the tune of Rain, Rain, Go Away.", "Invite the named child to choose one simple motion.", "The group copies it for four beats, then move to the next child."], learning: "Identity, leadership, motor imitation", rescue: "Let three children choose together, then sing one final verse for ‘everybody.’" },
  { category: "song", title: "Open, Shut Them", minutes: 2, vibe: "settling", ages: "2 to 5", say: "Open, shut them. Open, shut them. What could our hands do next?", steps: ["Sing the familiar first line with slow hand movements.", "Use a child’s idea for the next movement and fit simple words to the same tune.", "Let the song gradually become smaller or quieter."], learning: "Motor control, rhythm, body awareness", rescue: "Sing the first line once, then ask hands to choose a resting place." },
  { category: "song", title: "Our Song, Our Ideas", minutes: 3, vibe: "cheerful invention", ages: "2 to 6", say: "Tune: If You’re Happy and You Know It. What should our song ask everyone to do first?", steps: ["Use one child’s movement idea for the first verse.", "Notice how the group changes it and invite a second idea that feels different.", "Let the children choose one final movement everyone can do in their own way."], learning: "Musical invention, agency, shared attention", rescue: "Take one idea, sing it twice, and declare it today’s extremely short masterpiece." },
  { category: "transition", title: "The Secret Mission", minutes: 2, vibe: "focused", ages: "3 to 6", say: "We need to get from here to there together. What should our secret mission be?", steps: ["Name the destination and one real need, such as keeping the pathway clear.", "Invite one or two ideas for how the group could travel with that need in mind.", "Try an idea together and notice what helped everyone arrive."], learning: "Spatial awareness, collaborative planning, group care", rescue: "The mission becomes beautifully simple: notice who is near you and travel together." },
  { category: "transition", title: "Find Your Traveling Body", minutes: 3, vibe: "playful movement", ages: "2 to 6", say: "Look at the space between us and the rug. How could your body travel through it?", steps: ["Invite children to notice how much space is available and choose a movement that fits.", "Pause halfway to notice the different solutions the group invented.", "Ask how bodies might change as they arrive and find a place together."], learning: "Gross motor planning, spatial awareness, imaginative movement", rescue: "Ask everyone to choose the clearest path they can see and take it in their own way." },
  { category: "transition", title: "Notice Your Way", minutes: 2, vibe: "curious", ages: "3 to 6", say: "Before we move, look around. What is one thing you notice on the way to where we are going?", steps: ["Name the destination, then take two or three quick observations.", "Invite children to travel while looking for one more detail.", "At the destination, collect a few discoveries that surprised them."], learning: "Observation, environmental awareness, shared attention", rescue: "Choose one thing everyone can look for, then head there and see who notices it." },
  { category: "calm", title: "Smell the Flower, Cool the Cocoa", minutes: 2, vibe: "regulating", ages: "2 to 6", say: "Imagine you found a flower no one has ever seen before. What does yours smell like?", steps: ["Let children picture their own flower, then breathe in slowly to smell it.", "Imagine a warm drink of their choosing and blow slowly so it is safe to sip.", "Notice together whether anything in their bodies feels different after another breath."], learning: "Breath control, interoception, self regulation", rescue: "Take one slow smell and one long cooling breath, then ask what everyone imagined." },
  { category: "calm", title: "Listen Until It Disappears", minutes: 2, vibe: "quiet focus", ages: "3 to 6", say: "Let’s follow one sound until it disappears. How could your body show when it is gone?", steps: ["Choose a nearby sound, soft hum, or gentle tap.", "Listen with eyes open or lowered, using the children’s signal when the sound fades.", "Notice what can be heard in the quiet that follows."], learning: "Auditory attention, patience, sensory awareness", rescue: "Follow one short sound, then ask what everyone heard after it." },
  { category: "calm", title: "Heavy Hands", minutes: 3, vibe: "grounding", ages: "2 to 6", say: "What kind of pressure would feel good to your body right now: hands, feet, shoulders, or none at all?", steps: ["Invite children to press their palms together, push their feet into the floor, or simply watch.", "Try the group’s chosen pressure for a few seconds, then release and notice the difference.", "Ask whether anyone has another safe idea for helping their body feel grounded."], learning: "Proprioception, body awareness, self knowledge", rescue: "Choose one comfortable squeeze or push, count to three together, and release." },
  { category: "energy", title: "Five Second Dance Party", minutes: 2, vibe: "joyful burst", ages: "2 to 6", say: "For five seconds, show us how your body wants to move today. Big, tiny, wobbly, serious: you decide.", steps: ["Make room for each child to choose a movement that works for their body.", "Pause to notice the different movement ideas in the group.", "Invite everyone to borrow or combine one another’s ideas for a final five seconds."], learning: "Body agency, gross motor movement, creative expression", rescue: "Ask everyone to find a final shape they love, admire the instant sculpture garden, and finish." },
  { category: "energy", title: "Move If It’s True", minutes: 5, vibe: "connecting", ages: "3 to 6", say: "Think of something true about you. What movement could show it?", steps: ["Offer one low stakes example, such as a strawberry lover making a tiny jump.", "Invite children to pair their own true idea with a movement.", "Let the group join each idea in whatever way works for their bodies."], learning: "Community knowledge, body agency, creative movement", rescue: "Take two ideas, notice what the group learned about one another, and finish with a shared wave." },
  { category: "energy", title: "Invisible Ball", minutes: 3, vibe: "group play", ages: "3 to 6", say: "I am holding an invisible ball. It is very bouncy. Watch how I pass it.", steps: ["Mime the size, weight, and texture.", "Pass it to one child who changes it before passing again.", "Let the final child place it carefully in an imaginary box."], learning: "Symbolic thinking, turn taking, motor planning", rescue: "The ball pops. Everyone catches one invisible piece and sits." },
  { category: "snack", title: "Would You Rather: Tiny Edition", minutes: 5, vibe: "silly conversation", ages: "3 to 6", say: "While we eat: would you rather have a mouse sized elephant or an elephant sized mouse?", steps: ["Let everyone keep eating while children share a choice, a reason, or simply listen.", "Follow an interesting theory with ‘What makes you think that?’ or ‘Does anyone imagine it differently?’", "Invite a child to offer the next impossible choice for the table."], learning: "Reasoning, expressive language, perspective taking", rescue: "Hear two answers, wonder aloud how both could be true, and let the conversation wander wherever snack takes it." },
  { category: "snack", title: "The Noticing Round", minutes: 2, vibe: "thoughtful", ages: "3 to 6", say: "What is one tiny thing you noticed today that someone else might have missed?", steps: ["Offer one brief noticing, then leave room for children to join while they eat.", "Let children pass, listen, or build on someone else’s observation.", "Wonder about a connection between two things the group noticed."], learning: "Observation, memory, conversational listening", rescue: "Notice one thing at the table and invite anyone to add a detail." },
  { category: "snack", title: "Invent a Restaurant", minutes: 5, vibe: "creative", ages: "3 to 6", say: "Imagine this snack table is a restaurant for animals. Who might arrive, and what would they hope is on the menu?", steps: ["Let children eat while they imagine the customers, menu, and wildly impractical restaurant name.", "Follow their ideas with questions about where the animals would sit or how they would order.", "Connect children’s ideas into one shared restaurant instead of deciding the details for them."], learning: "Imagination, perspective taking, collaborative planning", rescue: "Choose one animal customer and collect a few menu suggestions while everyone keeps eating." },
  { category: "dropoff", title: "A Job That Matters", minutes: 3, vibe: "purposeful welcome", ages: "2 to 6", say: "I’m glad you’re here. Would you like a small job, or would you rather watch for a while?", steps: ["Offer one real job, such as placing napkins or checking the plants.", "Stay nearby without rushing the child to begin.", "Notice how their contribution helps the group."], learning: "Belonging, agency, routine participation", rescue: "Offer to do one part together, or simply stay close while the child observes." },
  { category: "dropoff", title: "The Window Goodbye", minutes: 2, vibe: "predictable comfort", ages: "2 to 5", say: "We can do your goodbye, then watch together for as long as you need.", steps: ["Use the family’s familiar hug, phrase, or wave.", "Move to a consistent viewing spot and acknowledge what the child feels.", "Name one gentle possibility for what comes next."], learning: "Separation routine, emotional security, sequence", rescue: "Say, ‘You miss them. I’ll stay close while your body gets ready.’" },
  { category: "dropoff", title: "Notice the Room", minutes: 5, vibe: "gentle curiosity", ages: "2 to 6", say: "We can look together. What do you notice happening in the room?", steps: ["Stand or sit beside the child and observe without requiring participation.", "Follow what catches their attention with one genuine question.", "Offer a choice to watch longer, move closer, or join in."], learning: "Observation, agency, classroom connection", rescue: "Name one thing you notice and stay beside the child without asking them to act." },
  { category: "pickup", title: "Mystery Classroom Object", minutes: 5, vibe: "seated guessing", ages: "3 to 6", say: "I am thinking of something in this room. What question could help us figure it out?", steps: ["Stay seated together and choose any visible or familiar classroom object in your mind.", "Let children ask open or yes and no questions, explain their theories, and revise their guesses.", "When someone leaves, keep the same mystery going or begin a fresh one with whoever remains."], learning: "Question forming, deduction, descriptive language", rescue: "Offer one beautifully obvious clue, celebrate the guesses, and begin a new mystery if there is time." },
  { category: "pickup", title: "One Thing Museum", minutes: 5, vibe: "seated reflection", ages: "3 to 6", say: "Let’s build an imaginary museum of our day. What is one moment, idea, or discovery you would put inside?", steps: ["Remain seated and invite children to describe something they would add to the imaginary museum.", "Wonder what each exhibit might be called or what another child notices about it.", "Keep adding exhibits as children leave; there is no final tour or ending to miss."], learning: "Reflection, communication, shared memory", rescue: "Choose one shared moment from the day and let anyone add one detail to the imaginary exhibit." },
  { category: "pickup", title: "The Story That Keeps Going", minutes: 2, vibe: "seated collaboration", ages: "2 to 6", say: "Let’s make a story that can keep going while we wait. Who or what should it begin with?", steps: ["Begin with one child’s character or setting.", "Invite a sentence, sound, question, or possibility from anyone who wants to add one.", "When someone leaves, wave them into the story and keep going. No ending needed."], learning: "Collaborative storytelling, listening, flexible thinking", rescue: "Take one surprising next idea, then pause the story until another waiting day." },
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
    const randomValue = crypto.getRandomValues(new Uint32Array(1))[0];
    setCurrent(choices[randomValue % choices.length]);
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
    setTime(null);
    setCurrent(null);
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => timeSectionRef.current?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" }));
  }

  function selectTime(nextTime: number) {
    if (!category) return;
    setTime(nextTime);
    const matching = activities.filter((item) => item.category === category && item.minutes <= nextTime);
    if (!matching.length) {
      setCurrent(null);
      setGenerationMode("filtered");
      setCopied(false);
      return;
    }
    chooseFrom(matching, "filtered");
  }

  async function copyCard() {
    if (!current) return;
    const text = `${current.title} · ${current.minutes} MIN\n\nSAY THIS\n“${current.say}”\n\nDO THIS\n${current.steps.map((step, index) => `${index + 1}. ${step}`).join("\n")}\n\nIF THEY ARE OVER IT\n${current.rescue}\n\nTHEY ARE LEARNING\n${current.learning}`;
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
              <span className="category-icon"><CategoryIcon name={item.icon} /></span>
              <strong>{item.label}</strong>
            </button>
          ))}
        </div>

        <div className="time-row" ref={timeSectionRef}>
          <div>
            <p className="step-label">THEN</p>
            <h3>How much time do you have?</h3>
          </div>
          <div className="time-options">
            {timeOptions.map((value) => <button type="button" key={value} onClick={() => selectTime(value)} className={time === value ? "selected" : ""} aria-pressed={time === value} disabled={!category} aria-label={`${value} minutes maximum`}>{value} MIN</button>)}
          </div>
        </div>

        {category && time && available.length === 0 && <p className="no-match" role="status">Nothing here fits that time. Try a little more time.</p>}
      </section>

      {current && (
        <section className="result-wrap" id="rescue" aria-live="polite">
          <div className="result-card">
            <div className="result-top">
              <div>
                <span className="result-category">{categories.find((item) => item.id === current.category)?.label}</span>
                <h2>{current.title}</h2>
              </div>
              <div className="duration">{current.minutes} MIN</div>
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
              <button type="button" onClick={generationMode === "random" ? generateRandom : generateFiltered}>ANOTHER IDEA ↻</button>
              <button type="button" onClick={copyCard}>{copied ? "COPIED! ✓" : "COPY FOR LATER ⧉"}</button>
            </div>
          </div>
        </section>
      )}

      <footer>
        <a className="playground-link" href="https://saleney.github.io/">← Back to Salene’s Playground</a>
        <p><strong>You are not unprepared.</strong> Your retrieval system is simply offline.</p>
        <span>Built with deep respect for teachers holding seventeen things in their heads.</span>
      </footer>
    </main>
  );
}
