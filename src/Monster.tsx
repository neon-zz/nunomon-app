import type { Expression } from './types'

type Props = { expression: Expression; moving: boolean }

const artwork: Record<Expression, string> = {
  blink: '/monsters/sleepy.png',
  happy: '/monsters/smile.png',
  grin: '/monsters/normal.png',
  wink: '/monsters/wink.png',
  sleep: '/monsters/sleep.png',
}

export default function Monster({ expression, moving }: Props) {
  return (
    <div className={`monster-stage ${moving ? 'is-moving' : ''}`}>
      <div className="felt-halo" />
      <img
        className="monster-art"
        src={artwork[expression]}
        alt="ふわふわの水色ぬのモン"
        draggable={false}
      />
      <span className="sparkle sparkle-one">✦</span>
      <span className="sparkle sparkle-two">♡</span>
      {expression === 'sleep' && <span className="zzz">Zzz</span>}
    </div>
  )
}
