// Articles that the dashboard links to but the database does not hold.
// Each section is [heading, text]; a list is written as an array of lines.
const TIP_MEDICAL =
    "If you have a medical condition, are pregnant or feel pain or dizziness, stop and speak to a doctor before you continue.";

const article = (image, category, time, intro, ...sections) => ({
    image: `src/assets/${image}.png`,
    category,
    time,
    content:
        `<p>${intro}</p>` +
        sections
            .map(([heading, body]) =>
                `<h3>${heading}</h3>` +
                (Array.isArray(body)
                    ? `<ul>${body.map((line) => `<li>${line}</li>`).join("")}</ul>`
                    : `<p>${body}</p>`)
            )
            .join("")
});

export const moreArticles = {

    // ================= FITNESS =================

    "Strength Training Basics": article(
        "fitness", "Fitness", "8 min read",
        "Strength training means working your muscles against resistance. It helps you keep muscle and bone strength, and everyday tasks like climbing stairs or lifting bags get easier.",
        ["Start with five movements", ["Squat: sit back and stand up", "Hinge: glute bridge or light deadlift", "Push: wall or knee push-ups", "Pull: band or dumbbell rows", "Carry: walk while holding a weight"]],
        ["How much to do", "Train two days a week with a rest day in between. Do 2 sets of 8 to 12 slow repetitions for each movement and rest about a minute between sets."],
        ["When to add weight", "Add a little more only when you can finish every repetition with good form. Small, steady steps are safer than big jumps."],
        ["Stay safe", TIP_MEDICAL]
    ),

    "Beginner Strength Training": article(
        "fitness", "Fitness", "8 min read",
        "You do not need a gym to begin getting stronger. Your body weight and a clear plan are enough for the first few weeks.",
        ["A simple home session", ["10 chair squats", "8 wall or knee push-ups", "10 glute bridges", "20 second plank", "10 step-ups on each leg"]],
        ["How to use it", "Go through the list twice with a minute of rest between rounds. Repeat it two or three times a week, never on back-to-back days."],
        ["What to expect", "Mild muscle soreness for a day or two is normal. Sharp or joint pain is not, so stop if you feel it."],
        ["Next step", "After about four weeks, add a third round or hold a light weight."]
    ),

    "Simple Daily Fitness Routine": article(
        "fitness", "Fitness", "6 min read",
        "A short routine you repeat every day usually does more for you than a hard workout you do once a month.",
        ["Morning: 5 minutes", ["Arm circles and shoulder rolls", "10 squats", "Gentle side bends"]],
        ["Afternoon: 10 minutes", "Take a brisk walk, or climb stairs. You should be able to talk, but not sing."],
        ["Evening: 5 minutes", "Stretch your calves, hips and back. Hold each stretch for 20 to 30 seconds without bouncing."],
        ["Make it stick", "Attach it to something you already do, such as brushing your teeth or finishing lunch."]
    ),

    "5 Morning Exercises for Energy": article(
        "fitness", "Fitness", "5 min read",
        "These five moves take about five minutes and help wake up stiff muscles after a night of sleep.",
        ["1. Cat-cow", "On hands and knees, slowly round and arch your back 8 times."],
        ["2. Squats", "Do 10 slow squats, holding a chair if you need support."],
        ["3. Marching in place", "Lift your knees for 45 seconds to raise your heart rate gently."],
        ["4. Wall push-ups", "Do 10 with your body in a straight line."],
        ["5. Standing reach", "Reach both arms up, breathe in, then lower them as you breathe out. Repeat 5 times."],
        ["Stay safe", TIP_MEDICAL]
    ),

    // ================= NUTRITION =================

    "High Protein Foods": article(
        "nutrition", "Nutrition", "6 min read",
        "Protein helps your body build and repair muscle, and it keeps you full for longer after a meal.",
        ["Vegetarian sources", ["Dal, rajma, chana and other pulses", "Paneer, curd and milk", "Tofu and soya chunks", "Peanuts, almonds and seeds"]],
        ["Non-vegetarian sources", ["Eggs", "Chicken and turkey", "Fish"]],
        ["Spread it through the day", "Add one protein source to each meal instead of having it all at dinner."],
        ["Good to know", "Needs depend on your age, activity and health. People with kidney disease should follow their doctor's advice on protein."]
    ),

    "Healthy Foods You Should Try": article(
        "nutrition", "Nutrition", "6 min read",
        "Adding variety to your plate is an easy way to get more vitamins, minerals and fibre.",
        ["Foods worth adding", ["Millets such as ragi, jowar and bajra", "Leafy greens like spinach and methi", "Seasonal fruit", "Curd or other plain fermented foods", "Unsalted nuts and seeds"]],
        ["Try one swap at a time", "Replace one refined food each week, for example white bread with whole-grain roti."],
        ["Keep it simple", "Fresh, local and seasonal food is often cheaper than packaged health food and just as good."]
    ),

    // ================= MENTAL HEALTH =================

    "The Benefits of Meditation": article(
        "meditation", "Mental Health", "6 min read",
        "Meditation is the practice of resting your attention on one thing, such as your breath, and bringing it back whenever it wanders.",
        ["What people notice", ["Feeling calmer after stressful moments", "Finding it easier to focus", "Winding down more easily at night"]],
        ["Try it now", "Sit comfortably, breathe normally and count each breath out from 1 to 10. When you lose count, start again at 1."],
        ["How long", "Begin with three to five minutes a day. Doing it often matters more than doing it for long."],
        ["When to get help", "Meditation supports well-being but does not replace treatment. If low mood or worry lasts more than two weeks, talk to a professional."]
    ),

    "A Beginner's Guide to Meditation": article(
        "meditation", "Mental Health", "7 min read",
        "You do not have to empty your mind to meditate. Noticing that your mind has wandered is the practice.",
        ["Set up", "Pick a quiet spot, sit with your back upright and set a timer for five minutes."],
        ["Follow these steps", ["Close your eyes or look softly at the floor", "Notice the air moving in and out", "When a thought comes, label it 'thinking'", "Return to the next breath"]],
        ["Common worries", "Feeling restless or sleepy is normal at first. Try a different time of day or meditate while walking slowly."],
        ["Build the habit", "Practise at the same time each day for two weeks before you judge whether it helps."]
    ),

    "Mindfulness for Beginners": article(
        "meditation", "Mental Health", "7 min read",
        "Mindfulness means paying attention to what is happening right now without judging it. You can practise it during ordinary tasks.",
        ["The 5-4-3-2-1 exercise", ["5 things you can see", "4 things you can touch", "3 things you can hear", "2 things you can smell", "1 thing you can taste"]],
        ["Mindful eating", "For one meal, put your phone away, chew slowly and notice taste and texture."],
        ["One-minute pause", "Before opening a new app or starting a task, take three slow breaths."],
        ["Be patient", "A few mindful minutes on most days is a good start."]
    ),

    "Simple Ways to Reduce Stress": article(
        "meditation", "Mental Health", "5 min read",
        "Some stress is part of life. Small actions can stop it from building up.",
        ["Quick relief", ["Breathe in for 4 counts and out for 6, five times", "Walk outside for ten minutes", "Write down what is worrying you", "Talk to someone you trust"]],
        ["Protect your basics", "Regular sleep, meals and movement make stressful days easier to handle."],
        ["Shrink the problem", "Choose the one next step you can do today and leave the rest on paper."],
        ["When to get help", "If stress affects your sleep, work or relationships for weeks, speak to a doctor or counsellor."]
    ),

    // ================= YOGA =================

    "Beginner Yoga Routine": article(
        "Yoga", "Yoga", "10 min read",
        "This gentle sequence takes about ten minutes. Move slowly and keep breathing through your nose.",
        ["The sequence", ["Easy seated pose: 1 minute", "Cat-cow: 8 rounds", "Child's pose: 1 minute", "Downward dog with bent knees: 5 breaths", "Low lunge: 5 breaths each side", "Cobra: 3 rounds", "Rest on your back: 2 minutes"]],
        ["Listen to your body", "A stretch should feel mild. Come out of any pose that hurts."],
        ["Stay safe", TIP_MEDICAL]
    ),

    "Beginner's Guide to Yoga": article(
        "Yoga", "Yoga", "8 min read",
        "Yoga combines movement, breathing and rest. It is for every body type, and you do not need to be flexible to start.",
        ["What you need", ["A mat or a non-slip surface", "Comfortable clothes", "A cushion or folded blanket for support"]],
        ["First poses to learn", ["Mountain pose", "Child's pose", "Cat-cow", "Warrior II", "Corpse pose for rest"]],
        ["Breathing", "Breathe steadily through your nose. If you are holding your breath, ease off."],
        ["How often", "Two or three short sessions a week are enough to begin with."]
    ),

    "Yoga for Flexibility": article(
        "Yoga", "Yoga", "8 min read",
        "Flexibility improves slowly with regular, gentle stretching. Always warm up for a few minutes first.",
        ["Poses to practise", ["Seated forward fold for the back of the legs", "Low lunge for the hips", "Butterfly pose for the inner thighs", "Thread the needle for the shoulders", "Lying twist for the back"]],
        ["Hold and breathe", "Stay in each pose for 20 to 30 seconds and relax a little more as you breathe out."],
        ["Avoid forcing", "Do not bounce or push into pain. Bend your knees or use a strap if you cannot reach."],
        ["Track progress", "Practise three times a week and compare how you feel after a month."]
    ),

    "Morning Yoga for Beginners": article(
        "Yoga", "Yoga", "6 min read",
        "A few minutes of yoga after waking can ease stiffness and give you a calm start.",
        ["Start in bed", "Hug your knees to your chest and roll gently from side to side."],
        ["On the mat", ["Cat-cow: 6 rounds", "Child's pose: 5 breaths", "Half sun salutation: 3 rounds", "Mountain pose: 5 breaths"]],
        ["Finish", "Sit quietly for a minute and choose one intention for the day."],
        ["Tip", "Your body is stiffer in the morning, so keep the movements small at first."]
    ),

    "Simple Yoga for Every Morning": article(
        "Yoga", "Yoga", "6 min read",
        "Repeat this short routine each morning. It needs little space and no equipment apart from a mat.",
        ["Five-minute flow", ["Neck and shoulder rolls: 1 minute", "Standing forward fold with soft knees: 5 breaths", "Downward dog: 5 breaths", "Cobra: 3 rounds", "Mountain pose: 5 breaths"]],
        ["Keep it easy", "On tired days do only the first two moves. Showing up is what builds the habit."],
        ["Stay safe", TIP_MEDICAL]
    ),

    "Morning Yoga Routine": article(
        "Yoga", "Yoga", "10 min read",
        "This ten-minute routine warms up your whole body before the day begins.",
        ["Warm up", "Do cat-cow for one minute, then rest in child's pose for five breaths."],
        ["Main flow", ["Sun salutation: 3 slow rounds", "Warrior II: 5 breaths each side", "Triangle pose: 5 breaths each side"]],
        ["Cool down", "Finish with a lying twist on each side and one minute of quiet breathing."],
        ["Tip", "Practise before breakfast or at least two hours after a meal."]
    ),

    // ================= WELLNESS =================

    "Daily Wellness Habits": article(
        "wellness", "Lifestyle", "6 min read",
        "Feeling well usually comes from ordinary habits repeated on most days.",
        ["A daily checklist", ["Drink water through the day", "Move for at least 30 minutes in total", "Eat fruit or vegetables with every meal", "Spend some time in daylight", "Keep a regular bedtime"]],
        ["Start with one", "Pick the easiest habit and do it for two weeks before adding another."],
        ["Missed a day?", "Just continue the next day. One missed day does not undo your progress."]
    ),

    "Small Habits for Better Health": article(
        "wellness", "Lifestyle", "7 min read",
        "Small changes are easier to keep than big ones, and they add up.",
        ["Easy swaps", ["Stairs instead of the lift", "Water instead of a sugary drink", "A short walk after dinner", "Phone out of the bedroom", "Fruit as an afternoon snack"]],
        ["Use a trigger", "Link the new habit to an old one, such as drinking a glass of water when you wake up."],
        ["Review weekly", "Ask what worked and what got in the way, then change only one thing."]
    ),

    "Building a Healthy Lifestyle": article(
        "wellness", "Lifestyle", "8 min read",
        "A healthy lifestyle rests on food, movement, sleep and people. You can improve each one a little at a time.",
        ["Food", "Fill half your plate with vegetables and fruit, and share the rest between whole grains and protein."],
        ["Movement", "Health bodies such as the WHO suggest 150 minutes of moderate activity a week for adults. Split it into short sessions."],
        ["Sleep", "Most adults do best with seven or more hours a night."],
        ["People", "Make time for friends and family. Support makes healthy habits easier to keep."],
        ["Check-ups", "See a doctor for routine check-ups, even when you feel fine."]
    ),

    "Build a Stronger Morning Routine": article(
        "wellness", "Lifestyle", "6 min read",
        "A good morning routine removes small decisions and gives you a steady start.",
        ["Prepare the night before", "Lay out your clothes, fill a water bottle and choose your most important task."],
        ["A 20-minute example", ["Drink a glass of water", "Open the curtains or step outside", "Stretch for five minutes", "Eat a simple breakfast", "Look at your plan before your phone"]],
        ["Keep the time steady", "Wake up at about the same time every day, including weekends."]
    ),

    "Better Sleep, Better You": article(
        "wellness", "Lifestyle", "6 min read",
        "Sleep affects your mood, focus and energy. A calm evening makes it easier to fall asleep.",
        ["In the evening", ["Avoid caffeine from the afternoon onwards", "Dim the lights an hour before bed", "Put screens away 30 minutes before bed", "Keep the room cool, dark and quiet"]],
        ["Fixed times", "Go to bed and wake up at the same time every day."],
        ["Can't sleep?", "After about 20 minutes, get up and do something quiet until you feel sleepy."],
        ["When to get help", "See a doctor if you snore loudly, stop breathing in sleep, or sleep badly for more than a few weeks."]
    )

};
