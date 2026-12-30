export const restaurantCase = {
    titulo: 'Sistema de Gestión para Restaurantes',
    resumen: 'Mesas, cocina, caja, inventario y personal en una sola aplicación. La diseñé y desarrollé de extremo a extremo, y hoy un restaurante la usa todos los días.',
    datos: [
        { etiqueta: 'rol', valor: 'Único desarrollador' },
        { etiqueta: 'estado', valor: 'En uso diario' },
        { etiqueta: 'periodo', valor: '2025 – 2026' },
        { etiqueta: 'pruebas', valor: '84 en el backend' },
    ],
    contexto: [
        'Un restaurante necesita que varias personas trabajen sobre los mismos datos a la vez: el mozo toma el pedido desde su celular, cocina lo ve en pantalla y caja lo cobra en una tablet con impresora térmica.',
        'El sistema cubre ese recorrido completo y lo que hay detrás: turnos de caja con arqueo, inventario por recetas, costos, sueldos, asistencia y reportes.',
    ],
    roles: [
        { nombre: 'Mozo', detalle: 'Abre mesas, toma pedidos y pide la cuenta.' },
        { nombre: 'Cocina', detalle: 'Ve los platos por mesa y los marca listos.' },
        { nombre: 'Cajero', detalle: 'Cobra, registra egresos y cuadra su turno.' },
        { nombre: 'Administrador', detalle: 'Revisa ventas, costos, personal y reportes.' },
    ],
    arquitectura: [
        {
            id: 'front',
            nombre: 'Aplicación web',
            tecnologia: 'React 19 · TypeScript',
            detalle: 'Aplicación instalable (PWA) que funciona en celulares, tablets y PC. Cada rol entra directo a su pantalla de trabajo.',
            puntos: ['Mesas y cocina se actualizan solas cada 10 segundos.', 'Ninguna acción falla en silencio: todo error se muestra al usuario.'],
        },
        {
            id: 'api',
            nombre: 'API REST',
            tecnologia: 'ASP.NET Core · .NET 8',
            detalle: 'Concentra las reglas del negocio. Cada cálculo de dinero, turno o costo vive en un solo servicio, y no se repite la fórmula en otro lado.',
            puntos: ['Autenticación con JWT y permisos por rol.', 'Se despliega como contenedor Docker con verificación de salud.'],
        },
        {
            id: 'db',
            nombre: 'Base de datos',
            tecnologia: 'PostgreSQL · EF Core',
            detalle: 'Guarda la operación y resuelve la concurrencia con transacciones y bloqueos de fila.',
            puntos: ['Las ventas, pagos y cierres nunca se borran en cascada.', 'El stock usa 4 decimales: con 2, las recetas pequeñas no descontaban nada.'],
        },
        {
            id: 'print',
            nombre: 'Impresora térmica',
            tecnologia: 'Tablet de caja',
            detalle: 'La cuenta y el ticket se imprimen desde el navegador de la tablet de caja, sin instalar un programa aparte.',
            puntos: ['Una vista propia con el formato del ticket.', 'Ajustada y probada en el equipo real del local.'],
        },
        {
            id: 'sunat',
            nombre: 'Facturación SUNAT',
            tecnologia: 'Proveedor externo',
            detalle: 'Integración con un proveedor de facturación electrónica, hoy en ambiente de pruebas.',
            puntos: ['El proveedor es intercambiable: hay una interfaz con tres implementaciones, una de ellas simulada.', 'Las pruebas automatizadas nunca llaman al servicio real.'],
        },
    ],
    cobro: {
        intro: 'Cobrar parece un botón, pero toca pagos, mesa, caja, inventario y comprobante. Si algo queda a medias, la caja no cuadra. Por eso el cobro va en dos fases.',
        fases: [
            {
                titulo: 'Fase 1 · dentro de una transacción',
                nota: 'Se guarda todo o no se guarda nada.',
                pasos: [
                    'Bloquea el pedido y revisa que siga abierto.',
                    'Registra los pagos, cierra el pedido y libera la mesa.',
                    'Registra el ingreso en caja.',
                    'Descuenta el inventario, siempre en el mismo orden para evitar bloqueos cruzados.',
                    'Reserva el número del comprobante y lo deja pendiente.',
                ],
            },
            {
                titulo: 'Fase 2 · fuera de la transacción',
                nota: 'Internet puede fallar; la venta no.',
                pasos: [
                    'Envía el comprobante al proveedor de facturación.',
                    'Si responde bien, queda aceptado.',
                    'Si falla, la venta ya está guardada y se reintenta con el mismo número.',
                ],
            },
        ],
    },
    decisiones: [
        {
            titulo: 'El inventario nunca bloquea una venta',
            detalle: 'Si el sistema dice que no hay stock pero el plato está servido, el equivocado es el conteo. El stock puede quedar negativo, y ese número avisa que hay que volver a contar.',
        },
        {
            titulo: 'Mejor sin costo que con un costo falso',
            detalle: 'Si a una receta le falta el costo de un insumo, el resultado es "sin costear". Un costo parcial mostraría un margen altísimo que no existe.',
        },
        {
            titulo: 'Anular no borra',
            detalle: 'La venta anulada conserva su ingreso original y se compensa con un egreso enlazado. Solo la anula el administrador: quien cuadra la caja no debe poder ajustar sus números.',
        },
        {
            titulo: 'El cierre de caja no se recalcula',
            detalle: 'Lo contado, lo esperado y la diferencia se guardan tal como estaban al cerrar. Son la evidencia del cuadre.',
        },
    ],
    calidad: [
        'En el backend, 84 pruebas automatizadas sobre una base PostgreSQL real, no simulada.',
        'Cubren fórmulas de dinero, turnos, cobros simultáneos, sueldos y asistencia.',
        'En el frontend, pruebas con Vitest que corren en GitHub Actions.',
        'En producción, cada migración se revisa y se ejecuta a mano antes del despliegue.',
    ],
    siguiente: [
        'Juntar y dividir cuentas.',
        'Atender a varios restaurantes desde un mismo despliegue.',
    ],
}
