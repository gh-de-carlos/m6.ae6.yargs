const MSG = {
    EXAMPLE_1: 'node app.js --temp 100 --unidad C',
    EXAMPLE_2: 'node app.js --temp 32.5 --unidad F',
    USAGE: `\nEste programa convierte temperaturas entre Celsius y Fahrenheit.
        Debes proporcionar la temperatura y la unidad de origen.
        Ambas son obligatorias.`,
    DESCRIBE_TEMP: 'Temperatura a convertir',
    DESCRIBE_UNIT: 'Unidad de temperatura (C o F)',
    DEMAND_TEMP: 'La temperatura es obligatoria. Usa --help para más información.',
    DEMAND_UNIT: 'La unidad es obligatoria. Usa --help para más información.',
    INVALID_TEMP: 'La temperatura debe ser un número.',
    INVALID_UNIT: 'La unidad debe ser C o F.',
    INVALID_UNIT_STRONG: 'Te dije porfia(o) La unidad debe ser C o F.',
    C_TO_F(origin, converted) { return `➜ ${origin}°C son ${converted.toFixed(2)}°F`; },
    F_TO_C(origin, converted) { return `➜ ${origin}°F son ${converted.toFixed(2)}°C`; }
};

export { MSG };