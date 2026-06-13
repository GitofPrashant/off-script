import { motion } from 'framer-motion'
import { categories, type CategoryId, CARD_TEXTURE } from '../data/questions'

interface Props {
  onSelect: (id: CategoryId) => void
  onBack: () => void
}

const cardLayout = [
  { id: 'straight-up', x: -152,    y: -75.76, rotate: -3.76 },
  { id: 'for-real',    x:  155.82, y: -71.14, rotate:  6    },
  { id: 'vibes-only',  x: -150.51, y:  136.53, rotate: -6.91 },
  { id: 'deep-end',    x:  152.92, y:  135.13, rotate:  6    },
] as const

const CARD_W = 260
const CARD_H = 334

// Each card floats at a different phase so they feel independent
const floatConfig = [
  { duration: 3.0, delay: 0.55, amplitude: -9  },
  { duration: 2.6, delay: 0.75, amplitude: -7  },
  { duration: 3.4, delay: 0.45, amplitude: -10 },
  { duration: 2.9, delay: 0.90, amplitude: -8  },
]

function TapHint() {
  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Expanding ripple rings */}
      <div className="relative flex items-center justify-center" style={{ width: 40, height: 40 }}>
        {[0, 0.55, 1.1].map((ringDelay, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-[#ff7762]"
            style={{ width: 14, height: 14 }}
            animate={{ scale: [1, 3.2], opacity: [0.65, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: ringDelay,
              ease: 'easeOut',
            }}
          />
        ))}
        {/* Solid centre dot */}
        <motion.div
          className="rounded-full bg-[#ff7762]"
          style={{ width: 10, height: 10 }}
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <p className="font-mono-iosevka text-[#f9f8f8]/50 text-sm text-center tracking-wide">
        Tap on any card to select topic
      </p>
    </motion.div>
  )
}

export default function CategoryScreen({ onSelect, onBack }: Props) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]))

  return (
    <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center relative overflow-hidden">

      {/* Scattered card grid */}
      <div className="relative" style={{ width: 700, height: 580 }}>
        {cardLayout.map(({ id, x, y, rotate }, i) => {
          const cat = categoryMap[id]
          if (!cat) return null
          const entranceDelay = i * 0.08
          const { duration, delay: floatDelay, amplitude } = floatConfig[i]

          return (
            <motion.button
              key={id}
              onClick={() => onSelect(cat.id)}
              className="absolute cursor-pointer focus:outline-none"
              style={{
                width: CARD_W,
                height: CARD_H,
                left: `calc(50% + ${x}px - ${CARD_W / 2}px)`,
                top:  `calc(50% + ${y}px - ${CARD_H / 2}px)`,
                rotate: `${rotate}deg`,
                borderRadius: 31,
                backgroundColor: cat.borderColor,
                boxShadow: '0px 3px 3px 0px rgba(120,110,179,0.45)',
                padding: 1,
              }}
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, amplitude, 0],
              }}
              transition={{
                opacity: { duration: 0.45, delay: entranceDelay },
                scale:   { duration: 0.45, delay: entranceDelay, ease: [0.4, 0, 0.2, 1] as const },
                y: {
                  delay: entranceDelay + floatDelay,
                  duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Inner coloured face */}
              <div
                className="relative w-full h-full overflow-hidden"
                style={{
                  borderRadius: 30,
                  backgroundColor: cat.color,
                  boxShadow: 'inset -2.667px 2.667px 1.334px rgba(255,255,255,0.16), inset 1.334px 1.334px 0.667px rgba(255,255,255,0.29)',
                }}
              >
                <div className="absolute pointer-events-none" style={{ inset: '-18.43% -18.29%' }}>
                  <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
                    style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
                  <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
                    style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
                </div>

                <div className="absolute inset-0 flex flex-col justify-start pt-12 px-8 text-center">
                  <p className="font-savero text-[#f2f2f2] leading-tight mb-3" style={{ fontSize: 38 }}>
                    {cat.name}
                  </p>
                  <p className="font-mono-iosevka text-[#f9f8f8] leading-snug whitespace-pre-line" style={{ fontSize: 15 }}>
                    {cat.subtitle}
                  </p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Tap hint — ripple + label */}
      <div className="absolute bottom-12">
        <TapHint />
      </div>

      <button
        onClick={onBack}
        className="font-mono-iosevka absolute top-8 left-8 text-[#f9f8f8]/60 hover:text-[#f9f8f8]/90 transition-colors text-sm flex items-center gap-2"
      >
        <span className="text-lg">←</span> Back
      </button>
    </div>
  )
}
