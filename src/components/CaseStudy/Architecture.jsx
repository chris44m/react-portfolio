import { useState } from 'react'

const buildLinks = (t) => [
    { id: 'front-api', label: 'HTTPS' },
    { id: 'api-db', label: 'EF Core' },
    { id: 'front-print', label: t.print },
    { id: 'api-sunat', label: t.sunat },
]

const Architecture = ({ nodes, linkLabels }) => {
    const [selected, setSelected] = useState('api')
    const node = nodes.find(({ id }) => id === selected)

    return (
        <div className='arch'>
            <div className='arch-map'>
                {nodes.map(({ id, nombre, tecnologia }) => (
                    <button
                        key={id}
                        type='button'
                        className={`arch-node node-${id}`}
                        aria-pressed={selected === id}
                        onClick={() => setSelected(id)}
                    >
                        <strong>{nombre}</strong>
                        <span>{tecnologia}</span>
                    </button>
                ))}
                {buildLinks(linkLabels).map(({ id, label }) => (
                    <span key={id} className={`arch-link link-${id}`} aria-hidden='true'>
                        <em>{label}</em>
                    </span>
                ))}
            </div>
            <div className='arch-detail' aria-live='polite'>
                <h3>{node.nombre}</h3>
                <p>{node.detalle}</p>
                <ul>
                    {node.puntos.map((punto) => <li key={punto}>{punto}</li>)}
                </ul>
            </div>
        </div>
    )
}

export default Architecture
