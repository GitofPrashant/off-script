import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingScreen from './components/LandingScreen'
import CategoryScreen from './components/CategoryScreen'
import DeckScreen from './components/DeckScreen'
import { getCategoryById, type CategoryId, type Category } from './data/questions'

type Screen = 'landing' | 'categories' | 'deck'

const pageVariants = {
  initial: (dir: number) => ({ opacity: 0, x: dir * 40 }),
  animate: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: -dir * 40 }),
}

const pageTransition = { duration: 0.35, ease: [0.4, 0, 0.2, 1] as const }

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [navDirection, setNavDirection] = useState(1)

  function navigate(to: Screen, dir: 1 | -1 = 1) {
    setNavDirection(dir)
    setScreen(to)
  }

  function handleStart() {
    navigate('categories', 1)
  }

  function handleSelectCategory(id: CategoryId) {
    const cat = getCategoryById(id)
    if (cat) {
      setSelectedCategory(cat)
      navigate('deck', 1)
    }
  }

  function handleBackToLanding() {
    navigate('landing', -1)
  }

  function handleBackToCategories() {
    navigate('categories', -1)
  }

  return (
    <div className="w-full min-h-screen overflow-hidden">
      <AnimatePresence mode="wait" custom={navDirection}>
        {screen === 'landing' && (
          <motion.div
            key="landing"
            custom={navDirection}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <LandingScreen onStart={handleStart} />
          </motion.div>
        )}

        {screen === 'categories' && (
          <motion.div
            key="categories"
            custom={navDirection}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <CategoryScreen
              onSelect={handleSelectCategory}
              onBack={handleBackToLanding}
            />
          </motion.div>
        )}

        {screen === 'deck' && selectedCategory && (
          <motion.div
            key="deck"
            custom={navDirection}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            <DeckScreen
              category={selectedCategory}
              onBack={handleBackToCategories}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
