'use client'

import { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'

export default function Home() {
  const [selectedCard, setSelectedCard] = useState<string | null>(null)
  const [noClickCount, setNoClickCount] = useState(0)
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 })
  const [headingText, setHeadingText] = useState("Will you stay with me forever?")
  const [proposalState, setProposalState] = useState<'initial' | 'yes' | 'no-dramatic'>('initial')
  const [yesMessage, setYesMessage] = useState('')
  const [noMessage, setNoMessage] = useState('')
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; left: number; delay: number }>>([])
  const [showLovePopup, setShowLovePopup] = useState(true)
  const [musicStarted, setMusicStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Create floating hearts in background
    const hearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5
    }))
    setFloatingHearts(hearts)

    // Hide love popup after 3 seconds
    const timer = setTimeout(() => {
      setShowLovePopup(false)
    }, 3000)

    // Try to start music immediately
    const startMusic = () => {
      if (audioRef.current && !musicStarted) {
        audioRef.current.play().then(() => {
          setMusicStarted(true)
        }).catch(() => {
          // If autoplay fails, music will start on first user interaction
        })
      }
    }

    startMusic()

    // Also try on any user interaction
    const handleInteraction = () => {
      startMusic()
      document.removeEventListener('click', handleInteraction)
      document.removeEventListener('touchstart', handleInteraction)
    }

    document.addEventListener('click', handleInteraction)
    document.addEventListener('touchstart', handleInteraction)

    return () => {
      clearTimeout(timer)
      document.removeEventListener('click', handleInteraction)
      document.removeEventListener('touchstart', handleInteraction)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const openWhenMessages = {
    tired: "When you&apos;re tired, you don&apos;t have to be strong — just rest, breathe, and let me be the one who holds you for a while and come to me and hug me. 🤍",
    fight: "Even when we fight and everything feels heavy, just remember I&apos;m on your side — I don&apos;t want to win against you, I just want us to understand each other, fix what hurts, and keep choosing each other because losing you is not what I can afford to do. 🤍.",
    doubt: "When you start doubting us, just remember how many times we&apos;ve still chosen each other — this may not be perfect, but it&apos;s real, and real love isn&apos;t about never struggling, it&apos;s about not walking away, and I&apos;m not going anywhere… I&apos;m staying. 🤍.",
    miss: "When you miss me, just close your eyes and feel me there, because distance is only temporary, but what we have is forever, and until I&apos;m beside you again, just know you&apos;re always in my heart. 🤍."
  }

  const handleYesClick = () => {
    setProposalState('yes')
    
    // Trigger confetti
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff69b4', '#ffb6c1', '#ffc0cb', '#ff1493']
      })
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff69b4', '#ffb6c1', '#ffc0cb', '#ff1493']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()

    // Show messages in sequence
    setYesMessage("You just made my forever easier.")
    
    setTimeout(() => {
      setYesMessage("One day, I&apos;ll ask you this again… But with a ring. 💍")
    }, 5000)

    setTimeout(() => {
      setYesMessage("And that time… it won&apos;t be a website.")
    }, 10000)
  }

  const handleNoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const newCount = noClickCount + 1
    setNoClickCount(newCount)

    if (newCount === 1) {
      setHeadingText("Are you sure? Think properly 😌")
      moveButton()
    } else if (newCount === 2) {
      setHeadingText("That didn&apos;t feel right 👀")
      moveButton()
    } else if (newCount === 3) {
      setHeadingText("Wrong option madam 😤")
      moveButton()
    } else if (newCount >= 4) {
      setProposalState('no-dramatic')
      setNoMessage("Hate youuu 😭")
      
      setTimeout(() => {
        setNoMessage("Just kidding. I could never.")
      }, 5000)

      setTimeout(() => {
        setNoMessage("Even if you press no 100 times… I&apos;ll still choose you.")
      }, 10000)
    }
  }

  const moveButton = () => {
    const buttonWidth = window.innerWidth < 768 ? 150 : 200
    const buttonHeight = 60
    const maxX = window.innerWidth - buttonWidth - 20
    const maxY = window.innerHeight - buttonHeight - 20
    const newTop = Math.max(20, Math.random() * maxY)
    const newLeft = Math.max(20, Math.random() * maxX)
    setButtonPosition({ top: newTop, left: newLeft })
  }

  return (
    <main className="relative overflow-x-hidden">
      {/* Background Music */}
      <audio ref={audioRef} loop autoPlay onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)}>
        <source src="/tum-hi-ho.mp3" type="audio/mpeg" />
      </audio>

      {/* Music Control Button */}
      <button
        onClick={toggleMusic}
        className="fixed bottom-8 right-8 z-50 bg-pink-500 hover:bg-pink-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 active:scale-95"
        aria-label="Toggle music"
      >
        {isPlaying ? (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
          </svg>
        )}
      </button>

      {/* I Love You Popup */}
      {showLovePopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="animate-[pop-out_0.8s_ease-out] text-center px-4">
            <div className="text-[10rem] sm:text-[15rem] md:text-[20rem] leading-none mb-4 sm:mb-8 animate-pulse">❤️</div>
            <h2 className="font-serif text-5xl sm:text-7xl md:text-9xl text-pink-600 font-bold drop-shadow-2xl">
              I Love You
            </h2>
          </div>
        </div>
      )}

      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {floatingHearts.map(heart => (
          <div
            key={heart.id}
            className="absolute text-pink-200/30 text-2xl float-heart"
            style={{
              left: `${heart.left}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${heart.delay}s`
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 md:px-6 text-center z-10">
        <div className="fade-in-up max-w-4xl">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-800 leading-tight mb-6">
            In a world where everything tried to pull us apart… I still choose you.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-light">
            Not because it&apos;s easy. But because you&apos;re worth every difficult day.
          </p>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 animate-bounce">
          <svg className="w-6 h-6 text-pink-400" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* What These Days Taught Me Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-4 md:px-6 py-12 md:py-16 z-10">
        <div className="max-w-3xl fade-in-up">
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light text-center">
            These past few days weren&apos;t easy. We argued. We misunderstood. We got hurt. But even in the middle of anger, I never imagined my life without you. That&apos;s when I understood something — love isn&apos;t about never fighting. It&apos;s about never giving up.
          </p>
        </div>
      </section>

      {/* When We Fight Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center px-4 md:px-6 py-12 md:py-16 z-10">
        <div className="max-w-3xl fade-in-up">
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light text-center">
            When we fight, I don&apos;t want to win. I want to understand you. I want us — not my ego — to win. I don&apos;t want perfect love. I want real love. The kind that survives bad days.
          </p>
        </div>
      </section>

      {/* Open When Section */}
      <section className="relative py-12 md:py-16 px-4 md:px-6 z-10">
        <div className="min-h-[70vh] flex flex-col items-center justify-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-800 mb-8 md:mb-10 text-center fade-in-up">
            Open When...
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl w-full">
            {[
              { id: 'tired', label: 'Open when you feel tired', emoji: '😴' },
              { id: 'fight', label: 'Open when we fight', emoji: '💔' },
              { id: 'doubt', label: 'Open when you doubt us', emoji: '🤔' },
              { id: 'miss', label: 'Open when you miss me', emoji: '💭' }
            ].map(card => (
              <button
                key={card.id}
                onClick={() => setSelectedCard(card.id)}
                className="bg-white/70 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl active:scale-95 md:hover:scale-105 transition-all duration-300 border border-pink-100 fade-in-up min-h-[140px] flex flex-col items-center justify-center"
              >
                <span className="text-4xl md:text-5xl mb-3 block">{card.emoji}</span>
                <span className="text-base sm:text-lg md:text-xl text-gray-700 font-light text-center">{card.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedCard && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4 md:px-6 z-50 animate-fade-in"
          onClick={() => setSelectedCard(null)}
        >
          <div 
            className="bg-white rounded-3xl p-6 md:p-12 max-w-2xl w-full shadow-2xl transform scale-100 transition-transform"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed font-light mb-6">
              {openWhenMessages[selectedCard as keyof typeof openWhenMessages]}
            </p>
            <button
              onClick={() => setSelectedCard(null)}
              className="bg-pink-400 hover:bg-pink-500 text-white px-6 md:px-8 py-2 md:py-3 rounded-full transition-colors duration-300 font-light"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Final Proposal Section */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center px-4 md:px-6 py-12 md:py-16 z-10">
        {proposalState === 'initial' && (
          <div className="text-center fade-in-up">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-800 mb-10 transition-all duration-500 px-2">
              {headingText}
            </h2>
            
            <div className="flex gap-4 md:gap-6 justify-center items-center relative flex-wrap">
              <button
                onClick={handleYesClick}
                className="bg-pink-500 hover:bg-pink-600 text-white px-8 md:px-12 py-3 md:py-4 rounded-full text-lg md:text-xl transition-all duration-300 transform hover:scale-110 shadow-lg"
              >
                Yes 💖
              </button>
              
              <button
                onClick={handleNoClick}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-8 md:px-12 py-3 md:py-4 rounded-full text-lg md:text-xl transition-all duration-300 shadow-lg"
                style={
                  noClickCount > 0 && noClickCount < 4
                    ? {
                        position: 'fixed',
                        top: `${buttonPosition.top}px`,
                        left: `${buttonPosition.left}px`,
                        transition: 'all 0.3s ease'
                      }
                    : {}
                }
              >
                No 🙈
              </button>
            </div>
          </div>
        )}

        {proposalState === 'yes' && (
          <div className="text-center fade-in-up">
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800 leading-relaxed px-4">
              {yesMessage}
            </p>
          </div>
        )}

        {proposalState === 'no-dramatic' && (
          <div className="text-center fade-in-up">
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800 leading-relaxed px-4">
              {noMessage}
            </p>
          </div>
        )}
      </section>
    </main>
  )
}
