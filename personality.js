


const questions = [
    {
        question: "How important are complex or morally grey characters to you?",
        options: [
            { text: "Extremely important", scores: { character: 2, plot: 0, emotion: 1, world: 0, pace: 0 } },
            { text: "Somewhat important", scores: { character: 1, plot: 0, emotion: 1, world: 0, pace: 0 } },
            { text: "Not particularly important", scores: { character: 0, plot: 1, emotion: 0, world: 0, pace: 1 } },
            { text: "I prefer simple, relatable characters", scores: { character: 0, plot: 0, emotion: 2, world: 0, pace: 0 } }
        ]
    },
    {
        question: "With unpredictable endings, what would you prefer?",
        options: [
            { text: "A shocking cliffhanger", scores: { character: 0, plot: 2, emotion: 0, world: 0, pace: 1 } },
            { text: "A clever twist that changes everything", scores: { character: 0, plot: 2, emotion: 0, world: 1, pace: 0 } },
            { text: "A satisfying, complete ending", scores: { character: 1, plot: 0, emotion: 1, world: 0, pace: 0 } },
            { text: "An emotional ending that stays with me", scores: { character: 0, plot: 0, emotion: 2, world: 0, pace: 0 } }
        ]
    },
    {
        question: "What kind of pacing do you enjoy?",
        options: [
            { text: "Fast-paced, with something always happening", scores: { character: 0, plot: 1, emotion: 0, world: 0, pace: 2 } },
            { text: "Slow-burn stories that build gradually", scores: { character: 1, plot: 0, emotion: 2, world: 1, pace: 0 } },
            { text: "A balance of both", scores: { character: 1, plot: 1, emotion: 0, world: 0, pace: 1 } },
            { text: "It depends on how interesting the characters are", scores: { character: 2, plot: 0, emotion: 1, world: 0, pace: 0 } }
        ]
    },
    {
        question: "You planned to read one chapter before bed. What happens?",
        options: [
            { text: "I accidentally finish half the book", scores: { character: 0, plot: 1, emotion: 0, world: 0, pace: 2 } },
            { text: "I keep reading because I need answers", scores: { character: 0, plot: 2, emotion: 0, world: 0, pace: 1 } },
            { text: "I keep reading because I'm attached to the characters", scores: { character: 1, plot: 0, emotion: 2, world: 0, pace: 0 } },
            { text: "I stop exactly where I planned", scores: { character: 0, plot: 0, emotion: 0, world: 1, pace: 0 } }
        ]
    },
    {
        question: "What matters more to you in a story?",
        options: [
            { text: "Clever twists and unpredictable plotlines", scores: { character: 0, plot: 2, emotion: 0, world: 0, pace: 1 } },
            { text: "Getting deeply into a character's mind", scores: { character: 2, plot: 0, emotion: 1, world: 0, pace: 0 } },
            { text: "Emotional relationships and connections", scores: { character: 1, plot: 0, emotion: 2, world: 0, pace: 0 } },
            { text: "An immersive world with its own rules", scores: { character: 0, plot: 0, emotion: 0, world: 2, pace: 0 } }
        ]
    },
    {
        question: "What do you enjoy most in a fictional world?",
        options: [
            { text: "Detailed magic systems, lore and history", scores: { character: 0, plot: 0, emotion: 0, world: 2, pace: 0 } },
            { text: "Complex characters and their motivations", scores: { character: 2, plot: 0, emotion: 1, world: 0, pace: 0 } },
            { text: "Mysteries and secrets waiting to be uncovered", scores: { character: 0, plot: 2, emotion: 0, world: 1, pace: 0 } },
            { text: "A beautifully developed atmosphere", scores: { character: 0, plot: 0, emotion: 1, world: 2, pace: 0 } }
        ]
    },
    {
        question: "How do you usually choose your next book?",
        options: [
            { text: "I return to my favourite genre", scores: { character: 0, plot: 0, emotion: 0, world: 2, pace: 0 } },
            { text: "I look for something completely different", scores: { character: 0, plot: 1, emotion: 0, world: 1, pace: 1 } },
            { text: "I follow recommendations and trending books", scores: { character: 0, plot: 0, emotion: 1, world: 0, pace: 1 } },
            { text: "I choose based on the characters or storyline", scores: { character: 1, plot: 1, emotion: 0, world: 0, pace: 0 } }
        ]
    },
    {
        question: "Once you discover a writer you love, what do you do?",
        options: [
            { text: "Read their entire backlist", scores: { character: 1, plot: 0, emotion: 1, world: 1, pace: 0 } },
            { text: "Look for writers with a similar style", scores: { character: 0, plot: 0, emotion: 0, world: 2, pace: 0 } },
            { text: "Move on to a completely new voice", scores: { character: 0, plot: 1, emotion: 0, world: 0, pace: 1 } },
            { text: "Reread my favourite books by them", scores: { character: 1, plot: 0, emotion: 2, world: 0, pace: 0 } }
        ]
    }
];

const personalities = {
    world: {
        title: "THE WORLD BUILDER",
        description: "You read to escape into somewhere else. You love intricate fictional worlds, fascinating histories, magical systems and settings that feel like they could exist beyond the pages. For you, the best books don't just tell stories — they create entire universes.",
        book: "Keeper of the Lost Cities",
        author: "Shannon Messenger",
        link: "keeperofthelostcities.html"
    },

    plot: {
        title: "THE PLOT DETECTIVE",
        description: "You're always one step ahead — or at least trying to be. You love unexpected twists, hidden clues, unreliable information and stories that keep you guessing. You notice the little details, question everyone's motives and probably have a theory before the big reveal.",
        book: "Angels & Demons",
        author: "Dan Brown",
        link: "angelsanddemons.html"
    },

    emotion: {
        title: "THE EMOTIONAL READER",
        description: "You read to feel. You gravitate towards stories that stay with you long after the final page — the quiet heartbreaks, little moments of kindness, complicated relationships and characters who feel almost real. For you, a book isn't just a story; it's an experience.",
        book: "Before the Coffee Gets Cold",
        author: "Toshikazu Kawaguchi",
        link: "beforethecoffeegetscold.html"
    },

    character: {
        title: "THE CHARACTER ANALYST",
        description: "For you, the people make the story. You love complicated personalities, messy relationships, emotional depth and characters who aren't always easy to understand. You find yourself thinking about their choices, motivations and contradictions long after you've finished reading.",
        book: "Blue Sisters",
        author: "Coco Mellors",
        link: "bluesisters.html"
    },

    pace: {
        title: "THE PAGE TURNER",
        description: "You want a book that refuses to let you put it down. Fast-paced plots, high stakes, unexpected developments and chapters that end at exactly the wrong moment are your thing. You don't just enjoy reading — you love getting completely swept up in a story.",
        book: "The Naturals",
        author: "Jennifer Lynn Barnes",
        link: "thenaturals.html"
    }
};

let currentQuestion = 0;
let userAnswers = [];

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const progressElement = document.getElementById("progress");
const nextButton = document.getElementById("next-btn");

function showQuestion() {
    const current = questions[currentQuestion];

    progressElement.textContent =
        "QUESTION " + (currentQuestion + 1) + " OF " + questions.length;

    questionElement.textContent = current.question;
    answersElement.innerHTML = "";

    current.options.forEach(function(option, optionIndex) {
        const answerButton = document.createElement("button");

        answerButton.textContent = option.text;
        answerButton.classList.add("answer-option");

        answerButton.addEventListener("click", function() {
            const allAnswers = document.querySelectorAll(".answer-option");

            allAnswers.forEach(function(button) {
                button.classList.remove("selected");
            });

            answerButton.classList.add("selected");
            userAnswers[currentQuestion] = optionIndex;
        });

        answersElement.appendChild(answerButton);
    });
}

function calculateResults() {
    const scores = {
        character: 0,
        plot: 0,
        emotion: 0,
        world: 0,
        pace: 0
    };

    questions.forEach(function(question, index) {
        const selectedOption = question.options[userAnswers[index]];

        for (let category in scores) {
            scores[category] += selectedOption.scores[category];
        }
    });

    const rankedCategories = Object.keys(scores).sort(function(a, b) {
        return scores[b] - scores[a];
    });

    const primary = personalities[rankedCategories[0]];
    const secondary = personalities[rankedCategories[1]];

    progressElement.textContent = "QUIZ COMPLETED";
    questionElement.textContent = "";

    answersElement.innerHTML = `
        <h2>${primary.title}</h2>

        <p>${primary.description}</p>

        <hr class="divider">

        <p>Your secondary personality: ${secondary.title}</p>

        <h3>YOUR NEXT READ</h3>

        <p>${primary.book} by ${primary.author}</p>

        <a href="${primary.link}">DISCOVER THIS BOOK →</a>
    `;

    nextButton.style.display = "none";

    console.log("Final scores:", scores);
}

    questions.forEach(function(question, index) {
        const selectedIndex = userAnswers[index];
        const selectedOption = question.options[selectedIndex];

        for (let category in scores) {
            scores[category] += selectedOption.scores[category];
        }
    });

    const rankedCategories = Object.keys(scores).sort(function(a, b) {
        return scores[b] - scores[a];
    });

    const primary = rankedCategories[0];
    const secondary = rankedCategories[1];

    progressElement.textContent = "QUIZ COMPLETED";
    questionElement.textContent = "";

    answersElement.innerHTML =
        "<h2>" + personalities[primary] + "</h2>" +
        "<p>Your secondary personality: " +
        personalities[secondary] + "</p>";

    nextButton.style.display = "none";

    console.log("Final scores:", scores);
    console.log("Primary personality:", primary);
    console.log("Secondary personality:", secondary);
}

nextButton.addEventListener("click", function() {
    if (userAnswers[currentQuestion] === undefined) {
        alert("Please select an answer first!");
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        calculateResults();
    }
});

showQuestion();
