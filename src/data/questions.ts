export type CategoryId = "straight-up" | "for-real" | "deep-end" | "vibes-only"

export const CARD_TEXTURE = `${import.meta.env.BASE_URL}assets/card-texture.svg`

export interface Category {
  id: CategoryId
  name: string
  subtitle: string
  color: string
  borderColor: string
  questions: string[]
}

export const categories: Category[] = [
  {
    id: "straight-up",
    name: "Straight Up",
    subtitle: "No sugarcoating.\nJust honest takes.",
    color: "#7531b4",
    borderColor: "#594ea1",
    questions: [
      "What is one opinion you hold that most people would disagree with?",
      "What is the most overrated thing in life that everyone pretends is great?",
      "If you could change one law, what would it be and why?",
      "What is a hill you are willing to die on, no matter how trivial?",
      "Who in your life gives the worst advice? What do they always get wrong?",
      "What is something society normalizes that you think is actually harmful?",
      "What is one thing you will never apologize for?",
      "What is the most useless subject you were forced to learn in school?",
      "If you had to rank everyone here by who would survive a zombie apocalypse, what is the order?",
      "What is a belief you used to have that you are now embarrassed about?",
      "What is the biggest lie people tell themselves?",
      "If you could make one thing instantly uncool, what would it be?",
      "What is completely overhyped that everyone keeps raving about?",
      "If you ran for president, what would your most controversial policy be?",
      "What is one double standard you are sick of seeing?",
      "What is a genre of music, film, or food that you simply cannot stand even if everyone loves it?",
      "What is the rudest thing someone has ever said to you that turned out to be true?",
      "What is something you think is actually fine that most people consider immoral?",
      "If you had to roast one person at this table, what would you say?",
      "What is a social rule you think is completely pointless?",
    ],
  },
  {
    id: "for-real",
    name: "For Real",
    subtitle: "Life, experiences, and\nmeaningful conversations.",
    color: "#008570",
    borderColor: "#594ea1",
    questions: [
      "What is the best piece of advice you have ever received, and do you actually follow it?",
      "What is a moment in your life that changed the direction you were heading?",
      "What is something you wish you had started earlier in life?",
      "Who has had the biggest positive impact on your life, and have you told them?",
      "What is a lesson you had to learn the hard way?",
      "If you could live any year of your life over again, which would it be and why?",
      "What does success actually look like to you — not what you think it should be?",
      "What is a fear you have overcome, and what helped you do it?",
      "What is something you gave up on that you sometimes wish you had not?",
      "What habit has made the biggest difference in your life, good or bad?",
      "What is a regret you carry that taught you something important?",
      "What part of your upbringing do you think shaped you the most?",
      "What is a dream you have quietly let go of, and are you at peace with it?",
      "What is something you are working on within yourself right now?",
      "When did you last feel truly proud of yourself, and why?",
      "What is an experience that completely changed how you see the world?",
      "What is one thing you wish you knew before your current relationship or job?",
      "What does home mean to you, and does where you live match that feeling?",
      "What is a chapter of your life you rarely talk about but think about often?",
      "If you could send a letter back to your 16-year-old self, what is the one thing you would want them to know?",
    ],
  },
  {
    id: "deep-end",
    name: "Deep End",
    subtitle: "Questions that go beneath\nthe surface.",
    color: "#0c789d",
    borderColor: "#594ea1",
    questions: [
      "What is something you have never told anyone in this room?",
      "When do you feel most like yourself?",
      "What is the thing you most want people to understand about you?",
      "What is a version of yourself you have had to let go of?",
      "What part of your personality do you hide most from the world?",
      "What is a relationship in your life that you would handle completely differently if you could redo it?",
      "What do you think your biggest blind spot is?",
      "What is something you deeply want but are afraid to admit out loud?",
      "When have you felt the most alone, even when surrounded by people?",
      "What is a truth about yourself that you are still coming to terms with?",
      "What does love mean to you — and do you think you give or receive it well?",
      "What is the thing you are most afraid people would think if they really knew you?",
      "What wound from your past still quietly affects how you behave today?",
      "When did you last feel truly seen by another person?",
      "What is something you have forgiven someone for, but still feel the weight of?",
      "What would you be doing with your life if fear was not a factor?",
      "What does your inner critic sound like, and where do you think it came from?",
      "What is something you need from others that you find hard to ask for?",
      "When in your life did you feel most lost, and what pulled you through?",
      "What is the conversation you have been putting off that you know you need to have?",
    ],
  },
  {
    id: "vibes-only",
    name: "Vibes Only",
    subtitle: "Fun, playful, and\nunexpectedly random.",
    color: "#926c0d",
    borderColor: "#594ea1",
    questions: [
      "If your life were a movie, what genre would it be right now?",
      "What is a random skill you have that nobody would ever guess?",
      "If you could only eat one meal for the rest of your life, what is it?",
      "What is the most embarrassing thing in your internet search history?",
      "If you had to describe yourself using only three emojis, which would you pick?",
      "What is a song that lives in your head rent-free right now?",
      "If animals could talk, which one do you think would be the rudest?",
      "What is a childhood toy or game you would bring back for adults?",
      "What is your most irrational fear?",
      "What is the weirdest thing you do when you are home alone?",
      "If you could have any fictional character as your best friend, who would it be?",
      "What is a fad you secretly loved but would never admit to at the time?",
      "What is something you are surprisingly competitive about?",
      "If your pet could give a TED Talk, what would it be about?",
      "What would the title of your autobiography be?",
      "What is the most useless talent you are low-key proud of?",
      "If you could swap lives with anyone for 24 hours, who and why?",
      "What is a weird combination of food you eat that other people find disgusting?",
      "What fictional world would you actually want to live in?",
      "If you could only communicate using GIFs for a week, would you survive?",
    ],
  },
]

export function getCategoryById(id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id)
}

export function getShuffledQuestions(questions: string[]): string[] {
  return [...questions].sort(() => Math.random() - 0.5)
}
