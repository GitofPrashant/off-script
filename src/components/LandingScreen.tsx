import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { CARD_TEXTURE } from '../data/questions'

interface Props {
  onStart: () => void
}

// Generates 4 card-snap sounds staggered to match the deal animation (130ms apart)
function playShuffleSound() {
  try {
    const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()

    for (let i = 0; i < 4; i++) {
      const t = ctx.currentTime + 0.05 + i * 0.13

      // ~70ms white-noise burst per card
      const frames = Math.floor(ctx.sampleRate * 0.07)
      const buf = ctx.createBuffer(1, frames, ctx.sampleRate)
      const ch = buf.getChannelData(0)
      for (let j = 0; j < frames; j++) ch[j] = Math.random() * 2 - 1

      const src = ctx.createBufferSource()
      src.buffer = buf

      // Bandpass shapes noise into papery card-snap timbre
      const bp = ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1400 + i * 80
      bp.Q.value = 0.8

      // Fast attack, quick exponential decay
      const gain = ctx.createGain()
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.28, t + 0.004)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07)

      src.connect(bp)
      bp.connect(gain)
      gain.connect(ctx.destination)
      src.start(t)
      src.stop(t + 0.07)
    }

    setTimeout(() => ctx.close(), 1200)
  } catch {
    // Audio blocked or unavailable — fail silently
  }
}

// Exact positions and rotations from Figma node 15:583
// All cards nearly centred — stacked tight like a real deck
const stackedCards = [
  { color: '#008570', rotate:  6,    x: -1.85, y: -1.23, z: 0 }, // For Real   (bottom)
  { color: '#7531b4', rotate: -3.76, x: -8,    y: -5.85, z: 1 }, // Straight Up
  { color: '#0c789d', rotate:  6,    x: -1.85, y: -1.24, z: 2 }, // Deep End
  { color: '#926c0d', rotate: -6.91, x:  0.49, y:  0.16, z: 3 }, // Vibes Only (top)
]

const CARD_W = 261
const CARD_H = 335

// 4 cards × 0.13s stagger + ~0.65s spring settle → logo at 1.1s
const LOGO_DELAY = 1.1

function CardTexture() {
  return (
    <div className="absolute pointer-events-none" style={{ inset: '-18.43% -18.29%' }}>
      <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
      <img src={CARD_TEXTURE} alt="" className="absolute inset-0 w-full h-full"
        style={{ mixBlendMode: 'overlay', opacity: 1 }} draggable={false} />
    </div>
  )
}

export default function LandingScreen({ onStart }: Props) {
  useEffect(() => { playShuffleSound() }, [])

  return (
    <div
      className="min-h-screen relative bg-[#121212] cursor-pointer select-none"
      onClick={onStart}
    >
      {/* Stacked card deck — each card deals in individually */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: CARD_W, height: CARD_H }}
      >
        {stackedCards.map((card, i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-[31px] p-[1px]"
            style={{
              backgroundColor: '#594ea1',
              zIndex: card.z,
              boxShadow: '0px 3px 3px 0px rgba(120,110,179,0.45)',
            }}
            initial={{ x: 0, y: -240, rotate: 0, opacity: 0 }}
            animate={{ x: card.x, y: card.y, rotate: card.rotate, opacity: 1 }}
            transition={{
              delay: i * 0.13,
              type: 'spring',
              stiffness: 160,
              damping: 20,
              opacity: { duration: 0.15, delay: i * 0.13 },
            }}
          >
            <div
              className="relative w-full h-full overflow-hidden rounded-[30px]"
              style={{
                backgroundColor: card.color,
                boxShadow: 'inset -2.667px 2.667px 1.334px rgba(255,255,255,0.16), inset 1.334px 1.334px 0.667px rgba(255,255,255,0.29)',
              }}
            >
              <CardTexture />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Logo + tagline — fades up after shuffle completes */}
      <motion.div
        className="absolute bottom-[100px] left-0 right-0 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: LOGO_DELAY, duration: 0.7, ease: [0.4, 0, 0.2, 1] as const }}
      >
        <img src={`${import.meta.env.BASE_URL}assets/logo.svg`} alt="Off·Script" draggable={false} style={{ width: 240, height: 'auto' }} />
        <p className="font-mono-iosevka text-[#ff7762] text-center" style={{ fontSize: 16, letterSpacing: '0.02em' }}>
          Conversations you didn't see coming.
        </p>
      </motion.div>
    </div>
  )
}
