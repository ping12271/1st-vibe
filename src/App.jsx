import { useState } from 'react'
import './App.css'

function CatSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width="200"
      height="200"
      aria-label="고양이 일러스트"
    >
      {/* 귀 (얼굴 뒤) */}
      <polygon points="38,80 58,30 78,80" fill="#f4a261" />
      <polygon points="122,80 142,30 162,80" fill="#f4a261" />
      {/* 귀 안쪽 */}
      <polygon points="45,75 58,42 71,75" fill="#ffcba4" />
      <polygon points="129,75 142,42 155,75" fill="#ffcba4" />

      {/* 얼굴 */}
      <circle cx="100" cy="115" r="70" fill="#fde8cf" />

      {/* 눈 흰자 */}
      <ellipse cx="76" cy="100" rx="14" ry="16" fill="white" />
      <ellipse cx="124" cy="100" rx="14" ry="16" fill="white" />
      {/* 눈동자 */}
      <ellipse cx="78" cy="102" rx="8" ry="12" fill="#2d2d2d" />
      <ellipse cx="126" cy="102" rx="8" ry="12" fill="#2d2d2d" />
      {/* 눈 하이라이트 */}
      <circle cx="82" cy="97" r="3" fill="white" />
      <circle cx="130" cy="97" r="3" fill="white" />

      {/* 코 */}
      <polygon points="100,122 94,130 106,130" fill="#e07b8a" />
      {/* 입 */}
      <path d="M94,130 Q100,138 106,130" fill="none" stroke="#c05a6a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="100" y1="130" x2="100" y2="134" stroke="#c05a6a" strokeWidth="1.5" strokeLinecap="round" />

      {/* 수염 왼쪽 */}
      <line x1="30" y1="125" x2="88" y2="128" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="30" y1="133" x2="88" y2="132" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="35" y1="141" x2="88" y2="136" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />
      {/* 수염 오른쪽 */}
      <line x1="170" y1="125" x2="112" y2="128" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="170" y1="133" x2="112" y2="132" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="165" y1="141" x2="112" y2="136" stroke="#bbb" strokeWidth="1.2" strokeLinecap="round" />

      {/* 볼 홍조 */}
      <ellipse cx="68" cy="118" rx="12" ry="7" fill="#f9b8c2" opacity="0.5" />
      <ellipse cx="132" cy="118" rx="12" ry="7" fill="#f9b8c2" opacity="0.5" />
    </svg>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <CatSvg />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
