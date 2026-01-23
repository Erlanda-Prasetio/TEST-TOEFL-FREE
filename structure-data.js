// Structure Test Data - 40 Questions
const structureData = [
    // Questions 1-24: From actual TOEFL test
    {
        id: 1,
        text: "Lionel Hampton _____ was born on April 12, 1913.",
        options: [
            "was an orchestra leader and vibraphone improvisor",
            "an orchestra leader and vibraphone improvisor who",
            "for whom an orchestra leader and vibraphone improvisor",
            "orchestra leader and vibraphone improvisor"
        ],
        correctAnswer: 0
    },
    {
        id: 2,
        text: "Not only _____, but he also won the hearts of many as a lawman hero.",
        options: [
            "was an outlaw Jesse James",
            "Jesse James was an outlaw",
            "Jesse James being an outlaw",
            "was Jesse James an outlaw"
        ],
        correctAnswer: 1
    },
    {
        id: 3,
        text: "_____ in 1849, Manuel Antonio Castro was the first governor of California.",
        options: [
            "Appointed",
            "He was appointed",
            "Was appointed",
            "His appointment"
        ],
        correctAnswer: 0
    },
    {
        id: 4,
        text: "The Brooklyn Bridge _____ took 13 years to complete.",
        options: [
            "which designed by John Roebling",
            "designed by John Roebling",
            "John Roebling designed it",
            "was designed by John Roebling"
        ],
        correctAnswer: 1
    },
    {
        id: 5,
        text: "Rarely _____ located near city lights or at lower elevations.",
        options: [
            "observatories are",
            "are",
            "in the observatories",
            "are observatories"
        ],
        correctAnswer: 3
    },
    {
        id: 6,
        text: "There are many beautifully preserved historic buildings _____.",
        options: [
            "in Beacon Street in Boston",
            "in Beacon Street at Boston",
            "on Beacon Street in Boston",
            "at Beacon Street on Boston"
        ],
        correctAnswer: 2
    },
    {
        id: 7,
        text: "The first American novelist to have a major impact on world literature _____.",
        options: [
            "who was James Fenimore Cooper",
            "James Fenimore Cooper was",
            "it was James Fenimore Cooper",
            "was James Fenimore Cooper"
        ],
        correctAnswer: 3
    },
    {
        id: 8,
        text: "_____ range in color from pale yellow to bright orange.",
        options: [
            "Canaries",
            "Canaries which",
            "That canaries",
            "Canaries that are"
        ],
        correctAnswer: 0
    },
    {
        id: 9,
        text: "_____ 1900 there were over 3,000 automobiles in the United States.",
        options: [
            "In the year of",
            "In year",
            "By the year",
            "By year"
        ],
        correctAnswer: 2
    },
    {
        id: 10,
        text: "The sapphire is _____ to all gems except the diamond.",
        options: [
            "harder",
            "the hardest",
            "hard as",
            "in hardness"
        ],
        correctAnswer: 0
    },
    {
        id: 11,
        text: "Most young geese leave their nests at an early age, and young snow geese are _____.",
        options: [
            "not the exception",
            "not exception",
            "no exception",
            "not exceptional"
        ],
        correctAnswer: 2
    },
    {
        id: 12,
        text: "The growth of hair _____ cyclical process.",
        options: [
            "it is",
            "is a",
            "which is",
            "is"
        ],
        correctAnswer: 1
    },
    {
        id: 13,
        text: "During the late 1880's, urban streetcars were electrified through _____ a device for drawing electric current from an overhead wire.",
        options: [
            "the invention",
            "an invention called",
            "inventing",
            "the invention of"
        ],
        correctAnswer: 3
    },
    {
        id: 14,
        text: "Comets are relatively small celestial bodies _____ up chiefly of dirt and icy materials.",
        options: [
            "make",
            "made",
            "they make",
            "make them"
        ],
        correctAnswer: 1
    },
    {
        id: 15,
        text: "_____ the evidence is inconclusive, it is thought that at least some seals have an echolocation system akin to that of bats, porpoises, and shrews.",
        options: [
            "Rather",
            "Despite",
            "Although",
            "Why"
        ],
        correctAnswer: 2
    },
    {
        id: 16,
        text: "The total mass of all asteroids in the solar system is much less _____ mass of Earth's Moon.",
        options: [
            "than that is the",
            "than the",
            "the",
            "is the"
        ],
        correctAnswer: 1
    },
    {
        id: 17,
        text: "Like other women _____ in the field of medicine, Sara Mayo found the beginning years difficult.",
        options: [
            "who they pioneered",
            "they pioneered",
            "pioneering",
            "who pioneering"
        ],
        correctAnswer: 2
    },
    {
        id: 18,
        text: "In the United States, the participation of females in the labor force _____ from 37 percent in 1965 to 51 percent in 1980.",
        options: [
            "it jumped",
            "jump",
            "jumping",
            "jumped"
        ],
        correctAnswer: 3
    },
    {
        id: 19,
        text: "When _____ impulses from many of the neurons in one part of the brain, an epileptic seizure occurs.",
        options: [
            "the simultaneous bursts",
            "simultaneously burst",
            "there are simultaneous bursts of",
            "simultaneously bursting"
        ],
        correctAnswer: 2
    },
    {
        id: 20,
        text: "The Jamestown settlement in Virginia in 1607 was the first permanent English colony in North America _____ many years.",
        options: [
            "survived",
            "that survived",
            "surviving",
            "was survived"
        ],
        correctAnswer: 1
    },
    {
        id: 21,
        text: "Algae are plants _____ no true roots, stems, or leaves.",
        options: [
            "that have",
            "have",
            "they have",
            "having that"
        ],
        correctAnswer: 0
    },
    {
        id: 22,
        text: "A sponge feeds itself by drawing water through tiny pores on its surface, _____ microscopic organisms.",
        options: [
            "filters out",
            "and filtering out",
            "filtering out",
            "and to filter"
        ],
        correctAnswer: 2
    },
    {
        id: 23,
        text: "_____ in the United States declined from 20 million in 1910 to 9 million in 1970.",
        options: [
            "For a number of horses",
            "The number of horses",
            "When the number of horses",
            "That the number of horses"
        ],
        correctAnswer: 1
    },
    {
        id: 24,
        text: "_____ 200 bones forming the framework, or skeleton, of the human body.",
        options: [
            "Being over",
            "There are over",
            "Where over",
            "Over"
        ],
        correctAnswer: 1
    },

    // Questions 25-40: Generated TOEFL-style structure questions
    {
        id: 25,
        text: "The planet Venus is almost the same size as Earth, and _____ atmosphere is much denser.",
        options: [
            "its",
            "it has",
            "it is",
            "has"
        ],
        correctAnswer: 0
    },

    // Questions 26-40: Error Identification Questions
    {
        id: 26,
        type: "error",
        text: "Modern American women, whom lives have become more and more stressful and career-oriented, still have longer life expectations than do men.",
        parts: [
            { label: "A", text: "whom" },
            { label: "B", text: "more and more" },
            { label: "C", text: "still have" },
            { label: "D", text: "longer life" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 0,
        explanation: "Should be 'whose' not 'whom'"
    },
    {
        id: 27,
        type: "error",
        text: "The professor was considering postponing the examination until the following week because the students' confusion.",
        parts: [
            { label: "A", text: "was considering" },
            { label: "B", text: "postponing the examination" },
            { label: "C", text: "until" },
            { label: "D", text: "because" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 3,
        explanation: "Should be 'because of' not 'because'"
    },
    {
        id: 28,
        type: "error",
        text: "Having been beaten by the police for striking an officer, the man will cry out in pain.",
        parts: [
            { label: "A", text: "Having been beaten" },
            { label: "B", text: "for striking" },
            { label: "C", text: "will cry" },
            { label: "D", text: "in pain" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 2,
        explanation: "Should be 'cried' not 'will cry'"
    },
    {
        id: 29,
        type: "error",
        text: "The bridge was hitting by a large ship during a sudden storm last week.",
        parts: [
            { label: "A", text: "hitting" },
            { label: "B", text: "during" },
            { label: "C", text: "sudden" },
            { label: "D", text: "last week" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 0,
        explanation: "Should be 'hit' not 'hitting'"
    },
    {
        id: 30,
        type: "error",
        text: "The company has so little money that it can't hardly operate anymore.",
        parts: [
            { label: "A", text: "has" },
            { label: "B", text: "so little" },
            { label: "C", text: "can't hardly" },
            { label: "D", text: "anymore" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 2,
        explanation: "Double negative - should be 'can hardly' not 'can't hardly'"
    },
    {
        id: 31,
        type: "error",
        text: "Despite of the pills which are available, many people still have trouble sleeping.",
        parts: [
            { label: "A", text: "Despite of" },
            { label: "B", text: "which" },
            { label: "C", text: "still have" },
            { label: "D", text: "sleeping" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 0,
        explanation: "Should be 'Despite' or 'In spite of' not 'Despite of'"
    },
    {
        id: 32,
        type: "error",
        text: "The number of students attending universities to study economics have increased steadily in the last few years.",
        parts: [
            { label: "A", text: "attending" },
            { label: "B", text: "have increased" },
            { label: "C", text: "steadily" },
            { label: "D", text: "in the last few years" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 1,
        explanation: "Should be 'has increased' not 'have increased' (subject is 'number')"
    },
    {
        id: 33,
        type: "error",
        text: "She is not only famous in the USA but also abroad.",
        parts: [
            { label: "A", text: "not only" },
            { label: "B", text: "famous in" },
            { label: "C", text: "but also" },
            { label: "D", text: "abroad" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 1,
        explanation: "Should be 'famous not only in' for parallel structure"
    },
    {
        id: 34,
        type: "error",
        text: "If you had told me about the problem, I had helped you.",
        parts: [
            { label: "A", text: "had told" },
            { label: "B", text: "about" },
            { label: "C", text: "had helped" },
            { label: "D", text: "you" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 2,
        explanation: "Should be 'would have helped' not 'had helped'"
    },
    {
        id: 35,
        type: "error",
        text: "The teacher told the students to don't discuss the questions with each other.",
        parts: [
            { label: "A", text: "told" },
            { label: "B", text: "to don't" },
            { label: "C", text: "discuss" },
            { label: "D", text: "with each other" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 1,
        explanation: "Should be 'not to discuss' not 'to don't'"
    },
    {
        id: 36,
        type: "error",
        text: "Each of the students in the class has to type their own research paper this semester.",
        parts: [
            { label: "A", text: "Each of" },
            { label: "B", text: "has to type" },
            { label: "C", text: "their own" },
            { label: "D", text: "this semester" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 2,
        explanation: "Should be 'his or her own' not 'their own' (Each is singular)"
    },
    {
        id: 37,
        type: "error",
        text: "The film was so bored that we decided to leave early.",
        parts: [
            { label: "A", text: "was" },
            { label: "B", text: "so bored" },
            { label: "C", text: "decided" },
            { label: "D", text: "to leave early" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 1,
        explanation: "Should be 'so boring' not 'so bored'"
    },
    {
        id: 38,
        type: "error",
        text: "Neither the director nor the actors was present at the rehearsal yesterday.",
        parts: [
            { label: "A", text: "Neither" },
            { label: "B", text: "nor" },
            { label: "C", text: "was" },
            { label: "D", text: "at the rehearsal" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 2,
        explanation: "Should be 'were' not 'was' (verb agrees with 'actors')"
    },
    {
        id: 39,
        type: "error",
        text: "The amount of books in the library has increased significantly this year.",
        parts: [
            { label: "A", text: "amount of" },
            { label: "B", text: "in the library" },
            { label: "C", text: "has increased" },
            { label: "D", text: "significantly" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 0,
        explanation: "Should be 'number of' not 'amount of' (books are countable)"
    },
    {
        id: 40,
        type: "error",
        text: "She has been working here since five years and is very experienced.",
        parts: [
            { label: "A", text: "has been working" },
            { label: "B", text: "since" },
            { label: "C", text: "is" },
            { label: "D", text: "very experienced" }
        ],
        options: ["A", "B", "C", "D"],
        correctAnswer: 1,
        explanation: "Should be 'for' not 'since' (five years is a duration)"
    }
];
