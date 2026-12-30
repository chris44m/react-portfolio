import { useEffect, useState } from 'react'
import { scenarios } from './simulations'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const ConcurrencyDemo = () => {
    const [scenarioId, setScenarioId] = useState(scenarios[0].id)
    const [safe, setSafe] = useState(false)
    const [shown, setShown] = useState(0)
    const [started, setStarted] = useState(false)

    const scenario = scenarios.find(({ id }) => id === scenarioId)
    const mode = safe ? 'safe' : 'unsafe'
    const steps = scenario.pasos[mode]
    const done = shown === steps.length
    const running = started && !done
    const value = shown === 0 ? scenario.inicial : steps[shown - 1].db[scenario.campo]
    const correct = value === scenario.esperado

    useEffect(() => {
        if (!running) return
        const timer = setTimeout(() => setShown(shown + 1), shown === 0 ? 300 : 1100)
        return () => clearTimeout(timer)
    }, [running, shown])

    const reset = () => {
        setStarted(false)
        setShown(0)
    }

    const chooseScenario = (id) => {
        setScenarioId(id)
        reset()
    }

    const chooseMode = (next) => {
        setSafe(next)
        reset()
    }

    const run = () => {
        setStarted(true)
        setShown(prefersReducedMotion() ? steps.length : 0)
    }

    return (
        <div className='demo'>
            <div className='demo-controls'>
                <div className='demo-options' role='group' aria-label='Escenario'>
                    {scenarios.map(({ id, nombre }) => (
                        <button key={id} type='button' aria-pressed={id === scenarioId} onClick={() => chooseScenario(id)}>
                            {nombre}
                        </button>
                    ))}
                </div>
                <div className='demo-options' role='group' aria-label='Protección'>
                    <button type='button' aria-pressed={!safe} onClick={() => chooseMode(false)}>Sin protección</button>
                    <button type='button' aria-pressed={safe} onClick={() => chooseMode(true)}>Con protección</button>
                </div>
            </div>

            <p className='demo-description'>{scenario.descripcion}</p>

            <div className='demo-screen'>
                <div className='demo-lanes' aria-hidden='true'>
                    <span>{scenario.carriles.a}</span>
                    <span>{scenario.carriles.b}</span>
                </div>
                <ol className='demo-steps' aria-live='polite'>
                    {steps.map((step, index) => (
                        <li
                            key={`${scenarioId}-${mode}-${index}`}
                            className={`demo-step lane-${step.who} ${step.tone ?? ''} ${index < shown ? '' : 'pending'}`}
                            style={{ gridRow: index + 1 }}
                        >
                            <small>{scenario.carriles[step.who]}</small>
                            <code>{index + 1}. {step.code}</code>
                            <span>{step.note}</span>
                        </li>
                    ))}
                </ol>
                {!started && <p className='demo-idle'>$ listo para simular</p>}
            </div>

            <div className='demo-footer'>
                <button className='btn btn-primary' type='button' onClick={run} disabled={running}>
                    {running ? 'Simulando…' : done ? 'Repetir' : 'Simular'}
                </button>
                <p className='demo-value'>
                    {scenario.etiqueta}: <strong className={done ? (correct ? 'good' : 'bad') : ''}>{scenario.formato(value)}</strong>
                    <span> · correcto: {scenario.formato(scenario.esperado)}</span>
                </p>
            </div>

            <p className={`demo-result ${correct ? 'good' : 'bad'}`} role='status'>
                {done ? scenario.resultado[mode] : ''}
            </p>
            <p className='demo-note'>Simulación en tu navegador con SQL simplificado. No se conecta al sistema real.</p>
        </div>
    )
}

export default ConcurrencyDemo
