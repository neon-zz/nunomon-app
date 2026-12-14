import { useState } from 'react'
import Monster from './Monster'
import { expressionLabels, type Expression } from './types'

const expressions = Object.keys(expressionLabels) as Expression[]

export default function App() {
  const [expression, setExpression] = useState<Expression>('blink')
  const [moving, setMoving] = useState(true)

  return (
    <main className="app-shell">
      <header className="brand">
        <div className="brand-title"><span>🧵</span> ぬのモン</div>
        <p>フェルトのモンスターがスマホの中で動き出す！</p>
      </header>

      <section className="main-card">
        <div className="stitched-title"><span>✿</span> デジタルモンスター <span>✿</span></div>
        <Monster expression={expression} moving={moving} />
        <div className="monster-name">新しいモンスター</div>
        <div className="main-actions">
          <button className="button button-soft" onClick={() => setExpression('blink')}>↶ 元の表情に戻す</button>
          <button className="button button-pink" onClick={() => setMoving(v => !v)}>{moving ? 'Ⅱ 動きを止める' : '▶ 動かす'}</button>
        </div>
      </section>

      <section className="expression-card">
        <h2>☺ 表情を変えてみよう！</h2>
        <div className="expression-grid">
          {expressions.map((item) => (
            <button
              key={item}
              className={`expression-option ${expression === item ? 'selected' : ''}`}
              onClick={() => setExpression(item)}
            >
              <span className="expression-preview"><Monster expression={item} moving={false} /></span>
              <span>{expressionLabels[item]}</span>
            </button>
          ))}
        </div>
      </section>
      <footer>つくって、撮って、動き出す。ぬのモン！</footer>
    </main>
  )
}
