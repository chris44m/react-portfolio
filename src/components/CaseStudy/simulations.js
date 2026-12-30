const record = (db) => {
    const steps = []
    const step = (who, code, note, tone) => steps.push({ who, code, note, tone, db: { ...db } })
    return { steps, step }
}

const stockUnsafe = (t) => {
    const db = { stock: 10 }
    const { steps, step } = record(db)
    const readA = db.stock
    step('a', 'SELECT stock', t.lee(readA))
    const readB = db.stock
    step('b', 'SELECT stock', t.tambienLee(readB))
    db.stock = readA - 3
    step('a', `UPDATE SET stock = ${db.stock}`, t.guarda(readA))
    db.stock = readB - 2
    step('b', `UPDATE SET stock = ${db.stock}`, t.pisa(readB), 'bad')
    return steps
}

const stockSafe = (t) => {
    const db = { stock: 10 }
    const { steps, step } = record(db)
    db.stock -= 3
    step('a', 'UPDATE SET stock = stock - 3', t.resta)
    step('b', 'UPDATE SET stock = stock - 2', t.espera, 'wait')
    step('a', 'COMMIT', t.libera)
    db.stock -= 2
    step('b', 'UPDATE SET stock = stock - 2', t.continua, 'good')
    step('b', 'COMMIT', t.guardados, 'good')
    return steps
}

const chargeUnsafe = (t) => {
    const db = { caja: 0 }
    const { steps, step } = record(db)
    const total = 45
    step('a', t.select, t.abierto)
    step('b', t.select, t.tambienAbierto)
    db.caja += total
    step('a', `${t.insert} S/ ${total}`, t.cobra)
    db.caja += total
    step('b', `${t.insert} S/ ${total}`, t.cobraOtraVez, 'bad')
    return steps
}

const chargeSafe = (t) => {
    const db = { caja: 0 }
    const { steps, step } = record(db)
    const total = 45
    step('a', `${t.select} FOR UPDATE`, t.bloquea)
    step('b', `${t.select} FOR UPDATE`, t.espera, 'wait')
    db.caja += total
    step('a', `${t.insert} S/ ${total}`, t.cobra)
    step('a', 'COMMIT', t.libera)
    step('b', t.cerrado, t.rechaza, 'good')
    return steps
}

export const createScenarios = ({ stock, cobro }) => [
    {
        id: 'stock',
        nombre: stock.nombre,
        descripcion: stock.descripcion,
        carriles: stock.carriles,
        campo: 'stock',
        etiqueta: stock.etiqueta,
        inicial: 10,
        esperado: 5,
        formato: (value) => String(value),
        pasos: { unsafe: stockUnsafe(stock), safe: stockSafe(stock) },
        resultado: stock.resultado,
    },
    {
        id: 'cobro',
        nombre: cobro.nombre,
        descripcion: cobro.descripcion,
        carriles: cobro.carriles,
        campo: 'caja',
        etiqueta: cobro.etiqueta,
        inicial: 0,
        esperado: 45,
        formato: (value) => `S/ ${value}`,
        pasos: { unsafe: chargeUnsafe(cobro), safe: chargeSafe(cobro) },
        resultado: cobro.resultado,
    },
]
