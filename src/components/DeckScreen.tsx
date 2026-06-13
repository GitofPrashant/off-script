import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { type Category, getShuffledQuestions, CARD_TEXTURE } from '../data/questions'

interface Props {
  category: Category
  onBack: () => void
}

// Circular deck — 8 cards arranged using Figma Rotate Copies config
// Pivot at (100, 100) from each card's top-left, 45° apart
const NUM_DECK_CARDS = 8
const DECK_CARD_W = 261
const DECK_CARD_H = 335
const PIVOT_X = 100
const PIVOT_Y = 100

function FanDeck({ category, onTap, onBack }: { category: Category; onTap: () => void; onBack: () => void }) {
  const [spinning, setSpinning] = useState(false)

  function handleCardTap() {
    if (!spinning) setSpinning(true)
  }

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col overflow-hidden">
      <div className="flex-1 relative">

        {/* Circular card arrangement */}
        {Array.from({ length: NUM_DECK_CARDS }).map((_, i) => {
          const finalAngle = i * (360 / NUM_DECK_CARDS)
          return (
            <motion.div
              key={i}
              className="absolute rounded-[31px] p-[1px] cursor-pointer"
              style={{
                width: DECK_CARD_W,
                height: DECK_CARD_H,
                left: `calc(50% - ${PIVOT_X}px)`,
                top: `calc(50% - ${PIVOT_Y}px)`,
                backgroundColor: category.borderColor,
                zIndex: i,
                transformOrigin: `${PIVOT_X}px ${PIVOT_Y}px`,
                boxShadow: '0px 3px 3px 0px rgba(120,110,179,0.45)',
              }}
              initial={{ rotate: 0, opacity: 0, scale: 0.85 }}
              animate={spinning ? {
                // Anticipation: wind back 28°, then spin 2 full rotations while fading
                rotate: [finalAngle, finalAngle - 28, finalAngle + 720],
                scale:  [1, 0.94, 0.05],
                opacity:[1, 1,    0],
              } : {
                rotate: finalAngle,
                opacity: 1,
                scale: 1,
              }}
              transition={spinning ? {
                duration: 1.35,
                times: [0, 0.12, 1],
                delay: i * 0.018,
              } : {
                rotate:  { delay: i * 0.06, type: 'spring', stiffness: 100, damping: 16 },
                opacity: { duration: 0.2,   delay: i * 0.06 },
                scale:   { duration: 0.35,  delay: i * 0.06, ease: [0.4, 0, 0.2, 1] as const },
              }}
              // Fire onTap after the last card finishes spinning
              onAnimationComplete={() => {
                if (spinning && i === NUM_DECK_CARDS - 1) onTap()
              }}
              onClick={handleCardTap}
              whileHover={spinning ? {} : { scale: 1.03 }}
              whileTap={spinning ? {} : { scale: 0.96 }}
            >
              <div
                className="relative w-full h-full overflow-hidden rounded-[30px]"
                style={{
                  backgroundColor: category.color,
                  boxShadow: 'inset -2.667px 2.667px 1.334px rgba(255,255,255,0.16), inset 1.334px 1.334px 0.667px rgba(255,255,255,0.29)',
                }}
              >
                <div className="absolute pointer-events-none" style={{ inset: '-18.43% -18.29%' }}>
                  <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
                    style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
                  <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
                    style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
                </div>
              </div>
            </motion.div>
          )
        })}

        {/* Pulse ripple + prompt — hidden once spinning starts */}
        <motion.div
          className="absolute bottom-8 left-0 right-0 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: spinning ? 0 : 1, y: spinning ? 4 : 0 }}
          transition={{ delay: spinning ? 0 : 0.7, duration: 0.3 }}
        >
          <div className="relative flex items-center justify-center" style={{ width: 48, height: 48 }}>
            {[0, 0.55, 1.1].map((ringDelay, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-[#ff7762]"
                style={{ width: 14, height: 14 }}
                animate={{ scale: [1, 3.4], opacity: [0.65, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: ringDelay, ease: 'easeOut' }}
              />
            ))}
            <motion.div
              className="rounded-full bg-[#ff7762]"
              style={{ width: 12, height: 12 }}
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <p className="font-mono-iosevka text-[#ff7762] text-center leading-snug" style={{ fontSize: 15 }}>
            Tap a card and let the conversation begin.
          </p>
        </motion.div>

        {/* Back button */}
        <button
          onClick={onBack}
          className="font-mono-iosevka absolute top-8 left-8 text-[#f9f8f8]/60 hover:text-[#f9f8f8]/90 transition-colors text-sm flex items-center gap-2"
        >
          <span className="text-lg">←</span> Back
        </button>
      </div>
    </div>
  )
}

// Single question card (screen 4)
function QuestionCard({
  category,
  question,
  index,
  total,
  onNext,
  onBack,
}: {
  category: Category
  question: string
  index: number
  total: number
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div className="min-h-screen bg-[#121212] flex flex-col">

      {/* Back button — top-left, same style as other screens */}
      <button
        onClick={onBack}
        className="font-mono-iosevka absolute top-8 left-8 text-[#f9f8f8]/40 hover:text-[#f9f8f8]/80 transition-colors text-sm"
      >
        ← Back
      </button>

      {/* Card + counter + button, all centred */}
      <div className="flex-1 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              className="relative rounded-[31px] p-[1px] overflow-hidden"
              style={{
                width: DECK_CARD_W,
                height: DECK_CARD_H,
                backgroundColor: category.borderColor,
                boxShadow: '0px 3px 3px rgba(120,110,179,0.45)',
              }}
              initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 4 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <div
                className="relative w-full h-full overflow-hidden rounded-[30px] p-7 flex flex-col"
                style={{
                  backgroundColor: category.color,
                  boxShadow: 'inset -2.667px 2.667px 1.334px rgba(255,255,255,0.16), inset 1.334px 1.334px 0.667px rgba(255,255,255,0.29)',
                }}
              >
                <div className="absolute pointer-events-none" style={{ inset: '-18.43% -18.29%' }}>
                  <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
                    style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
                  <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
                    style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
                </div>
                <img src={`${import.meta.env.BASE_URL}assets/quote.svg`} alt="" draggable={false} className="relative z-10 mb-3" style={{ width: 51, height: 46 }} />
                <p className="relative z-10 font-mono-iosevka text-[#f2f2f2] leading-relaxed" style={{ fontSize: 16 }}>
                  {question}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Counter — directly below the card */}
          <p className="font-mono-iosevka text-[#f9f8f8]/30 text-sm">
            {index + 1} / {total}
          </p>

          {/* Next Question button — centred to the card */}
          <motion.button
            onClick={onNext}
            disabled={index >= total - 1}
            className="font-mono-iosevka text-[#f2f2f2] rounded-xl px-5 py-3 disabled:opacity-30 transition-opacity border border-[#f2f2f2]/40 hover:border-[#f2f2f2]/70"
            style={{ fontSize: 15, background: 'transparent', width: DECK_CARD_W }}
            whileTap={{ scale: 0.96 }}
          >
            Next Question
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default function DeckScreen({ category, onBack }: Props) {
  const [questions] = useState(() => getShuffledQuestions(category.questions))
  const [view, setView] = useState<'deck' | 'question'>('deck')
  const [currentIndex, setCurrentIndex] = useState(0)

  function handleTapDeck() {
    setCurrentIndex(0)
    setView('question')
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1)
    }
  }

  if (view === 'deck') {
    return <FanDeck category={category} onTap={handleTapDeck} onBack={onBack} />
  }

  return (
    <QuestionCard
      category={category}
      question={questions[currentIndex]}
      index={currentIndex}
      total={questions.length}
      onNext={handleNext}
      onBack={onBack}
    />
  )
}
