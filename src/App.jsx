import { useState } from 'react'
import './App.css'

function RabbitSvg() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 230"
      width="200"
      height="230"
      aria-label="토끼 일러스트"
    >
      {/* 긴 귀 왼쪽 */}
      <ellipse cx="72" cy="52" rx="18" ry="46" fill="#e0e0e0" />
      <ellipse cx="72" cy="52" rx="10" ry="38" fill="#bdbdbd" />
      {/* 긴 귀 오른쪽 */}
      <ellipse cx="128" cy="52" rx="18" ry="46" fill="#e0e0e0" />
      <ellipse cx="128" cy="52" rx="10" ry="38" fill="#bdbdbd" />

      {/* 얼굴 */}
      <circle cx="100" cy="130" r="62" fill="#f5f5f5" />
      <circle cx="100" cy="130" r="62" fill="none" stroke="#d0d0d0" strokeWidth="1.5" />

      {/* 눈 */}
      <circle cx="78" cy="116" r="10" fill="#2a2a2a" />
      <circle cx="122" cy="116" r="10" fill="#2a2a2a" />
      {/* 눈 하이라이트 */}
      <circle cx="82" cy="112" r="3.5" fill="white" />
      <circle cx="126" cy="112" r="3.5" fill="white" />

      {/* 코 */}
      <ellipse cx="100" cy="136" rx="6" ry="4" fill="#9e9e9e" />
      {/* 입 */}
      <path d="M94,140 Q100,148 106,140" fill="none" stroke="#757575" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="100" y1="140" x2="100" y2="143" stroke="#757575" strokeWidth="1.8" strokeLinecap="round" />

      {/* 수염 왼쪽 */}
      <line x1="28" y1="134" x2="90" y2="137" stroke="#bdbdbd" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="28" y1="142" x2="90" y2="142" stroke="#bdbdbd" strokeWidth="1.2" strokeLinecap="round" />
      {/* 수염 오른쪽 */}
      <line x1="172" y1="134" x2="110" y2="137" stroke="#bdbdbd" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="172" y1="142" x2="110" y2="142" stroke="#bdbdbd" strokeWidth="1.2" strokeLinecap="round" />

      {/* 볼 홍조 */}
      <ellipse cx="70" cy="130" rx="12" ry="7" fill="#9e9e9e" opacity="0.25" />
      <ellipse cx="130" cy="130" rx="12" ry="7" fill="#9e9e9e" opacity="0.25" />
    </svg>
  )
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <RabbitSvg />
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
