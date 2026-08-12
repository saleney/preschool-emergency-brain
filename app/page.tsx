"use client";

import { useMemo, useState } from "react";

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
  { category: "story", title: "The Very Suspicious Pigeon", minutes: 3, vibe: "participatory", ages: "3 to 6", say: "Once there was a pigeon who was certain someone had stolen his favorite crumb. He looked left. He looked right. Then he looked at us.", steps: ["Invite children to make their most suspicious pigeon face.", "Ask where the pigeon should search next and use the first answer.", "Reveal that the crumb was balanced on his head the entire time."], learning: "Prediction, expressive language, shared humor", rescue: "Ask everyone to point to the crumb and shout, ‘It is on your head!’ Then end with one enormous pigeon gasp." },
  { category: "story", title: "The Pocket Sized Dragon", minutes: 5, vibe: "gentle adventure", ages: "3 to 6", say: "This morning I found a dragon in my pocket. It was smaller than my thumb, and it had one very serious problem.", steps: ["Ask children what the problem might be.", "Choose one answer and ask how the group could help.", "Let each child offer one tiny object for the dragon’s journey."], learning: "Narrative thinking, problem solving, imagination", rescue: "The dragon yawns, curls into a cinnamon roll shape, and falls asleep in your pocket. Story complete." },
  { category: "story", title: "Three Things Make a Story", minutes: 2, vibe: "instant improv", ages: "4 to 6", say: "I need three ingredients: a character, a place, and one very strange problem.", steps: ["Take one answer for each ingredient.", "Tell a beginning in one sentence.", "Let the children solve the problem, then finish with ‘and that is exactly what they did.’"], learning: "Story structure, flexible thinking, collaboration", rescue: "Skip the middle. Ask, ‘What fixed everything?’ Use the answer and finish immediately." },
  { category: "story", title: "The Sound Effect Forest", minutes: 5, vibe: "wriggly story", ages: "2 to 6", say: "We are entering a forest where every single thing makes a sound. Can you be my forest?", steps: ["Assign wind, rain, footsteps, birds, and one mysterious sound.", "Tell a simple walk through the forest and cue each sound group.", "Find a sleepy bear, tiptoe home, and let every sound fade."], learning: "Listening, group coordination, symbolic play", rescue: "Whisper, ‘The bear is waking up.’ Everyone freezes. Tiptoe out and end." },
  { category: "song", title: "Hello, Everybody", minutes: 2, vibe: "warm greeting", ages: "2 to 6", say: "Tune: Goodnight, Ladies. Sing each line slowly and add a wave.", steps: ["Hello, everybody. Hello, everybody.", "Hello, everybody. It’s so good to see you.", "Repeat with ‘I’m glad that you are here’ or sing individual names."], learning: "Belonging, name recognition, group connection", rescue: "Sing one verse for the whole group instead of every individual name." },
  { category: "song", title: "Name and Motion", minutes: 5, vibe: "active greeting", ages: "3 to 6", say: "Salene, Salene, show us what to do. Salene, Salene, we will copy you.", steps: ["Use the tune of Rain, Rain, Go Away.", "Invite the named child to choose one simple motion.", "The group copies it for four beats, then move to the next child."], learning: "Identity, leadership, motor imitation", rescue: "Let three children choose together, then sing one final verse for ‘everybody.’" },
  { category: "song", title: "Open, Shut Them", minutes: 2, vibe: "settling", ages: "2 to 5", say: "Open, shut them. Open, shut them. Give a little clap, clap, clap.", steps: ["Place them in your lap, lap, lap.", "Creep them, crawl them, slowly crawl them right up to your chin.", "Open up your little mouth, but do not let them in."], learning: "Motor control, rhythm, body awareness", rescue: "Finish after the first verse and place hands quietly in laps." },
  { category: "song", title: "If You’re Ready for Our Day", minutes: 3, vibe: "cheerful routine", ages: "2 to 6", say: "Tune: If You’re Happy and You Know It. If you’re ready for our day, clap your hands.", steps: ["Repeat with tap your knees, wiggle gently, and take a breath.", "End with ‘If you’re ready for our day, show me quiet.’", "Pause and smile when the room settles."], learning: "Following directions, rhythm, shared attention", rescue: "Use only clap, breathe, quiet. Three verses and done." },
  { category: "transition", title: "The Secret Mission", minutes: 2, vibe: "focused", ages: "3 to 6", say: "I have a secret mission. Can we get all the way to the door without waking the imaginary baby dragon?", steps: ["Show the destination clearly.", "Invite silent feet and one finger over lips.", "Celebrate with a silent cheer when everyone arrives."], learning: "Impulse control, spatial awareness, group cooperation", rescue: "The dragon wakes up but loves children. Walk normally to the destination." },
  { category: "transition", title: "Find Your Traveling Body", minutes: 3, vibe: "playful movement", ages: "2 to 6", say: "Show me how a very tired turtle would travel to the rug.", steps: ["Name one movement and one destination.", "Halfway there, switch to a new creature.", "End as tiny mice finding a cozy spot."], learning: "Gross motor planning, listening, imaginative movement", rescue: "Say, ‘The animals caught the bus!’ Everyone walks normally for the final few feet." },
  { category: "transition", title: "Color Call", minutes: 2, vibe: "orderly", ages: "3 to 6", say: "If you are wearing something blue, you may wash your hands.", steps: ["Call colors, patterns, shoe types, or first letter sounds.", "Keep each group small enough for the destination.", "Name remaining children together at the end."], learning: "Attribute recognition, patience, receptive language", rescue: "Call ‘anyone with a belly button’ to include everyone left." },
  { category: "calm", title: "Smell the Flower, Cool the Cocoa", minutes: 2, vibe: "regulating", ages: "2 to 6", say: "Hold an imaginary flower. Smell it slowly. Now hold warm cocoa and blow so it is safe to sip.", steps: ["Breathe in through the nose for the flower.", "Breathe out slowly through the mouth for the cocoa.", "Repeat three times, making the flower stranger each round."], learning: "Breath control, interoception, self regulation", rescue: "Do one giant flower breath together and move on." },
  { category: "calm", title: "Listen Until It Disappears", minutes: 2, vibe: "quiet focus", ages: "3 to 6", say: "I am going to make one sound. Raise your finger when you cannot hear it anymore.", steps: ["Use a bell, soft hum, or tap a cup gently.", "Children listen with eyes open or lowered.", "Notice the quiet for one extra breath."], learning: "Auditory attention, patience, sensory awareness", rescue: "Make one short sound and ask what they heard immediately after it." },
  { category: "calm", title: "Heavy Hands", minutes: 3, vibe: "grounding", ages: "2 to 6", say: "Press your hands together like you are squishing the world’s biggest sandwich.", steps: ["Press palms for five seconds, then release.", "Push feet into the floor, then relax.", "Squeeze shoulders up to ears, then let them drop."], learning: "Proprioception, body awareness, tension release", rescue: "Do one full body squeeze, count to three, and melt." },
  { category: "energy", title: "Five Second Dance Party", minutes: 2, vibe: "joyful burst", ages: "2 to 6", say: "When I count down, dance like the floor is made of jelly. When I say freeze, become a statue.", steps: ["Count down from five while everyone dances.", "Freeze and name the funniest statue shapes.", "Repeat with underwater, robot, and slow motion dancing."], learning: "Inhibition, gross motor movement, creative expression", rescue: "Announce the museum is closing. Statues quietly sit down." },
  { category: "energy", title: "Move If It’s True", minutes: 5, vibe: "connecting", ages: "3 to 6", say: "Jump once if you like strawberries. Touch your toes if you have ever seen a dog.", steps: ["Offer inclusive, low stakes statements.", "Invite children to suggest one prompt each.", "End with ‘wave if you are part of this class.’"], learning: "Community knowledge, listening, gross motor skills", rescue: "Use three rapid prompts and finish with a group wave." },
  { category: "energy", title: "Invisible Ball", minutes: 3, vibe: "group play", ages: "3 to 6", say: "I am holding an invisible ball. It is very bouncy. Watch how I pass it.", steps: ["Mime the size, weight, and texture.", "Pass it to one child who changes it before passing again.", "Let the final child place it carefully in an imaginary box."], learning: "Symbolic thinking, turn taking, motor planning", rescue: "The ball pops. Everyone catches one invisible piece and sits." },
  { category: "snack", title: "Would You Rather: Tiny Edition", minutes: 5, vibe: "silly conversation", ages: "3 to 6", say: "Would you rather have a mouse sized elephant or an elephant sized mouse?", steps: ["Give two playful choices.", "Ask one or two children why they chose theirs.", "Invite a child to invent the next choice."], learning: "Reasoning, expressive language, perspective taking", rescue: "Take a quick show of hands and reveal your own answer." },
  { category: "snack", title: "The Noticing Round", minutes: 3, vibe: "thoughtful", ages: "3 to 6", say: "What is one tiny thing you noticed today that someone else might have missed?", steps: ["Model with something concrete and brief.", "Let children pass if nothing comes to mind.", "Connect two observations that relate."], learning: "Observation, memory, conversational listening", rescue: "Ask everyone to silently point to one thing they notice right now." },
  { category: "snack", title: "Invent a Restaurant", minutes: 5, vibe: "creative", ages: "3 to 6", say: "If you opened a restaurant for animals, what would it be called and what would you serve?", steps: ["Choose the animal customers together.", "Invite menu ideas and a restaurant name.", "Decide what the tables and chairs would look like."], learning: "Imagination, category knowledge, collaborative planning", rescue: "Pick one food, one animal, and one funny restaurant name. Done." },
  { category: "dropoff", title: "A Job That Matters", minutes: 3, vibe: "purposeful welcome", ages: "2 to 6", say: "I am glad you are here. I need someone I trust to help me with something important.", steps: ["Offer a real, achievable job such as placing napkins or checking the plants.", "Stay nearby while the child begins.", "Name the impact: ‘Now everyone has what they need.’"], learning: "Belonging, agency, routine participation", rescue: "Offer a choice between carrying one item or holding your hand while you do it together." },
  { category: "dropoff", title: "The Window Goodbye", minutes: 3, vibe: "predictable comfort", ages: "2 to 5", say: "Let’s do our special goodbye, then we will watch until your grown up is out of sight.", steps: ["Use the family’s chosen hug, phrase, or wave.", "Move to one consistent viewing spot.", "Name the next concrete step in the child’s day."], learning: "Separation routine, emotional security, sequence", rescue: "Say, ‘You miss them. I will stay close while your body gets ready.’ Offer a familiar object or activity." },
  { category: "dropoff", title: "Find the Morning Surprise", minutes: 5, vibe: "curious redirect", ages: "2 to 6", say: "Something in our room is different this morning. Will you help me find it?", steps: ["Change or place one small, safe object before arrival.", "Search beside the child without rushing.", "Let the discovery lead into the first activity."], learning: "Visual scanning, curiosity, classroom connection", rescue: "Give a warm clue immediately and find it together." },
  { category: "pickup", title: "Mystery Bag Guessing", minutes: 5, vibe: "low prep focus", ages: "3 to 6", say: "There is something from our classroom hiding in this bag. You may ask questions, but no peeking.", steps: ["Place one familiar safe object in an opaque bag.", "Answer yes or no questions and offer clues.", "Let the guesser choose the next object."], learning: "Question forming, deduction, descriptive language", rescue: "Allow three careful touches through the bag, then reveal it." },
  { category: "pickup", title: "One Thing Museum", minutes: 5, vibe: "reflective", ages: "3 to 6", say: "Choose one thing you made, used, or noticed today. We are creating a tiny museum before we go home.", steps: ["Give each child a small display spot.", "Invite a one sentence label or story.", "Walk through the museum together, then return items."], learning: "Reflection, communication, care for materials", rescue: "Choose one shared classroom object and let everyone add one noticing." },
  { category: "pickup", title: "Copy My Pattern", minutes: 3, vibe: "contained play", ages: "2 to 6", say: "Watch closely: clap, tap, clap. Can you copy my pattern?", steps: ["Start with two or three body sounds.", "Invite children to lead a pattern.", "Make the final pattern whisper quiet."], learning: "Working memory, rhythm, leadership", rescue: "Do one final pattern together and end with hands in laps." },
];

const timeOptions = [2, 5, 10];
const emergencyActivities = activities.filter((item) => !["snack", "dropoff", "pickup"].includes(item.category));

export default function Home() {
  const [category, setCategory] = useState<string | null>(null);
  const [time, setTime] = useState<number | null>(null);
  const [current, setCurrent] = useState<Activity | null>(null);
  const [copied, setCopied] = useState(false);
  const [generationMode, setGenerationMode] = useState<"random" | "filtered">("random");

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
        <p className="permission">No laminating. No Pinterest. No twelve step setup.</p>
      </section>

      <section className="chooser" aria-labelledby="need-heading">
        <div className="section-heading">
          <p>OR CHOOSE</p>
          <h2 id="need-heading">What do you need?</h2>
        </div>
        <div className="category-grid">
          {categories.map((item) => (
            <button type="button" key={item.id} className={`category ${category === item.id ? "selected" : ""}`} onClick={() => { setCategory(item.id); setCurrent(null); }} aria-pressed={category === item.id}>
              <span className="category-icon" aria-hidden="true">{item.icon}</span>
              <span><strong>{item.label}</strong><small>{item.note}</small></span>
              <span className="arrow">↗</span>
            </button>
          ))}
        </div>

        <div className="time-row">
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
