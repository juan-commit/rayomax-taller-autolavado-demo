const combos = [
  {id: 'mantenimiento', name: 'Combo de mantenimiento', price: 'Sedán C$2,200 · Camioneta C$4,300', includes: 'Aceite y filtro, limpieza de frenos, revisión de líquidos y batería, alineación 3D e inspección. Incluye lavado con espuma de cortesía.', conditions: 'Precios de afiche. Confirmá vigencia y aplicación.'},
  {id: 'lavado', name: 'Combo de lavado', price: 'Carro C$850 · Camioneta C$900', includes: 'Lavado, aspirado, limpieza interior, espuma, motor, chasis y esprayado con grafito.', conditions: 'Precios de afiche. Confirmá vigencia y aplicación.'},
  {id: 'motos', name: 'Combo para motos y caponeras', price: 'C$150', includes: 'Desengrasante, enjuague a presión, lavado con espuma y silicona protectora.', conditions: 'Precio de afiche. Confirmá vigencia y aplicación.'},
];
const options = Object.fromEntries(combos.map(({id, name}) => [id, name]));
