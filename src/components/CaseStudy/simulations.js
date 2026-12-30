const record = (db) => {
    const steps = []
    const step = (who, code, note, tone) => steps.push({ who, code, note, tone, db: { ...db } })
    return { steps, step }
}

const stockUnsafe = () => {
    const db = { stock: 10 }
    const { steps, step } = record(db)
    const readA = db.stock
    step('a', 'SELECT stock', `lee ${readA}`)
    const readB = db.stock
    step('b', 'SELECT stock', `también lee ${readB}`)
    db.stock = readA - 3
    step('a', `UPDATE SET stock = ${db.stock}`, `guarda ${readA} − 3`)
    db.stock = readB - 2
    step('b', `UPDATE SET stock = ${db.stock}`, `guarda ${readB} − 2 y pisa el cambio de A`, 'bad')
    return steps
}

const stockSafe = () => {
    const db = { stock: 10 }
    const { steps, step } = record(db)
    db.stock -= 3
    step('a', 'UPDATE SET stock = stock - 3', 'la base resta y bloquea la fila')
    step('b', 'UPDATE SET stock = stock - 2', 'espera a que A termine', 'wait')
    step('a', 'COMMIT', 'libera la fila')
    db.stock -= 2
    step('b', 'UPDATE SET stock = stock - 2', 'continúa sobre el valor actual', 'good')
    step('b', 'COMMIT', 'los dos descuentos quedaron guardados', 'good')
    return steps
}

const chargeUnsafe = () => {
    const db = { caja: 0 }
    const { steps, step } = record(db)
    const total = 45
    step('a', 'SELECT estado', 'el pedido está abierto')
    step('b', 'SELECT estado', 'también lo ve abierto')
    db.caja += total
    step('a', `INSERT pago S/ ${total}`, 'cobra y cierra el pedido')
    db.caja += total
    step('b', `INSERT pago S/ ${total}`, 'cobra otra vez el mismo pedido', 'bad')
    return steps
}

const chargeSafe = () => {
    const db = { caja: 0 }
    const { steps, step } = record(db)
    const total = 45
    step('a', 'SELECT estado FOR UPDATE', 'bloquea el pedido: está abierto')
    step('b', 'SELECT estado FOR UPDATE', 'espera a que A termine', 'wait')
    db.caja += total
    step('a', `INSERT pago S/ ${total}`, 'cobra y cierra el pedido')
    step('a', 'COMMIT', 'libera el pedido')
    step('b', 'estado = Cerrado', 'ya estaba cobrado: se rechaza', 'good')
    return steps
}

export const scenarios = [
    {
        id: 'stock',
        nombre: 'Dos mesas a la vez',
        descripcion: 'Dos mesas se cobran al mismo tiempo y usan el mismo insumo. Hay 10 unidades: la mesa A gasta 3 y la mesa B gasta 2.',
        carriles: { a: 'Mesa A', b: 'Mesa B' },
        campo: 'stock',
        etiqueta: 'Stock',
        inicial: 10,
        esperado: 5,
        formato: (value) => String(value),
        pasos: { unsafe: stockUnsafe(), safe: stockSafe() },
        resultado: {
            unsafe: 'Se vendieron 5 unidades, pero el sistema solo descontó 2. El descuento de la mesa A se perdió.',
            safe: 'Los dos descuentos se aplicaron: 10 − 3 − 2 = 5.',
        },
    },
    {
        id: 'cobro',
        nombre: 'Doble toque en Cobrar',
        descripcion: 'El cajero toca dos veces el botón y llegan dos solicitudes casi juntas para un mismo pedido de S/ 45.',
        carriles: { a: 'Toque 1', b: 'Toque 2' },
        campo: 'caja',
        etiqueta: 'Caja',
        inicial: 0,
        esperado: 45,
        formato: (value) => `S/ ${value}`,
        pasos: { unsafe: chargeUnsafe(), safe: chargeSafe() },
        resultado: {
            unsafe: 'El pedido se cobró dos veces: la caja registra S/ 90 por una venta de S/ 45.',
            safe: 'Se cobró una sola vez. El segundo toque encontró el pedido cerrado.',
        },
    },
]
