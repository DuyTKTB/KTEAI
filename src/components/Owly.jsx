import { motion } from 'framer-motion'
import heroImg from '../assets/mascot/hero.webp'
import readingImg from '../assets/mascot/reading.webp'
import searchImg from '../assets/mascot/search.webp'
import celebratingImg from '../assets/mascot/celebrating.webp'
import thinkingImg from '../assets/mascot/thinking.webp'
import loveImg from '../assets/mascot/love.webp'
import checklistImg from '../assets/mascot/checklist.webp'
import laptopImg from '../assets/mascot/laptop.webp'
import cheeringImg from '../assets/mascot/cheering.webp'
import sleepingImg from '../assets/mascot/sleeping.webp'

export const MASCOT_SPRITES = {
  welcome: heroImg,
  hero: heroImg,
  reading: readingImg,
  studying: laptopImg,
  search: searchImg,
  teaching: checklistImg,
  checklist: checklistImg,
  celebrating: celebratingImg,
  success: celebratingImg,
  thinking: thinkingImg,
  love: loveImg,
  laptop: laptopImg,
  cheering: cheeringImg,
  encouraging: cheeringImg,
  sleeping: sleepingImg,
}

export default function Owly({ mood = 'welcome', size = 200, float = true, title, className = '' }) {
  const src = MASCOT_SPRITES[mood] || heroImg
  return (
    <motion.img
      src={src}
      alt={title || `Linh vật KTEA (${mood})`}
      className={className}
      style={{
        width: size,
        maxWidth: '100%',
        height: 'auto',
        display: 'block',
        userSelect: 'none',
        filter: 'drop-shadow(0 16px 22px rgba(30, 64, 175, 0.2))',
      }}
      draggable={false}
      animate={float ? { y: [0, -8, 0] } : undefined}
      transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut' }}
    />
  )
}
