import { useCounter } from './context/CounterContext'
import './App.css'

function App() {
  const { count, increment, decrement, reset } = useCounter()

  return (
    <main className="page">
      <section className="card">
        <p className="label">Context API Counter</p>
        <h1>{count}</h1>
        <p className="helper">Shared state is managed in a context provider.</p>

        <div className="buttons">
          <button type="button" onClick={decrement}>
            -
          </button>
          <button type="button" onClick={reset}>
            Reset
          </button>
          <button type="button" onClick={increment}>
            +
          </button>
        </div>
      </section>
    </main>
  )
}

export default App
