const servicios = {
  1: `
    <h2>Limpieza Profunda Profesional</h2>
    <ul>
      <li>Desarmado completo de asientos</li>
      <li>Limpieza profunda de asientos</li>
      <li>Limpieza de techo a vapor</li>
      <li>Eliminación de manchas a vapor</li>
      <li>Lavado profundo de alfombra de piso</li>
      <li>Limpieza profunda del piso del auto</li>
      <li>Limpieza de tapicería de puertas a vapor</li>
      <li>Limpieza e hidratación de plásticos</li>
      <li>Limpieza de tapasoles y cinturones</li>
      <li>Limpieza de tablero y consola a vapor</li>
      <li>Limpieza de ductos de A/C con vapor</li>
      <li>Limpieza de baúl</li>
      <li>Lavado completo de vehículo</li>
    </ul>
    <p><strong>Precios:</strong> Sedán $75 | Pick-up $85 | Camioneta 3 filas $95</p>
    <p><strong>Gratis:</strong> Lavado de motor o pulido de silvines</p>
  `,
  2: `
    <h2>Detallado Profesional</h2>
    <ul>
      <li>Asientos, techo, piso, cinturones, baúl</li>
      <li>Alfombras, tapicería de puertas, molduras</li>
      <li>Tapasoles</li>
    </ul>
    <p><strong>Precios:</strong> Sedán $50 | Pick-up $55 | Camioneta $60 | Camioneta 3 filas $70</p>
    <p>Precio puede variar según estado del vehículo</p>
    <p>Equipo profesional de inyección-succión</p>
  `,
  3: `
    <h2>Limpieza sin Desmontar</h2>
    <ul>
      <li>Limpieza de asientos, techo, alfombra</li>
      <li>Tapicería de puertas, plásticos, tapasoles</li>
      <li>Lavado completo con Snow Foam</li>
    </ul>
    <p><strong>Precios:</strong> Sedán $35 | Camioneta $45 | Camioneta 3 filas $55</p>
    <p><strong>Gratis:</strong> Lavado de motor o pulido de silvines</p>
    <p>Restricciones aplican</p>
  `,
  4: `
    <h2>Lavado Básico</h2>
    <ul>
      <li>Baño de shampoo con cera protectora</li>
      <li>Abrillantado de interiores</li>
      <li>Siliconeado de llantas</li>
      <li>Aspirado completo</li>
      <li>Descontaminado químico</li>
      <li>Limpieza de vidrios y sopleteado</li>
      <li>Aromatizado</li>
    </ul>
    <p><strong>Precios:</strong> Sedán $4 | Pick-up/Camioneta $5 | Microbus grande $7 | XL $6</p>
    <p>Extras: Cera Flamingo desde $1.50 | Meguiars desde $3.00</p>
  `,
  5: `
    <h2>Lavado Premium (Meguiars)</h2>
    <ul>
      <li>Pasteado a máquina con Meguiars Cleaner Wax</li>
      <li>Espuma Supreme Blue + shampoo con cera</li>
      <li>Protección UV de interiores</li>
      <li>Siliconeado y abrillantado de molduras</li>
      <li>Aspirado a detalle</li>
      <li>Descontaminado químico y detallado</li>
      <li>Limpieza de vidrios, sopleteado y aromatizado</li>
    </ul>
    <p><strong>Precios:</strong> Sedán $10.99 | Pick-up/Camioneta $13.99 | Microbus grande $14.99 | XL $14.99</p>
  `
};

function mostrarServicio(id) {
  document.getElementById("descripcion").innerHTML = servicios[id];
}