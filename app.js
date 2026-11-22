const app = {
    currentSection: 'home',
    selectedChapters: new Set(),
    currentQuestions: [],
    currentQuestionIndex: 0,
    answers: {},
    sessionType: null,
    sessionMode: null,
    timerInterval: null,
    timeRemaining: 0,
    startTime: null,
    activeModal: null,

    teoria: {
        '1.1': '<h3>Cadena cinemática y conducción racional</h3><p>La cadena cinemática es el conjunto de elementos que transmiten la potencia del motor a las ruedas: embrague, caja de cambios, árbol de transmisión, diferencial y palieres.</p><ul><li><strong>Embrague:</strong> Permite acoplar y desacoplar el giro del motor de la transmisión. Tipos: monodisco en seco, bidisco, multidisco en baño de aceite.</li><li><strong>Caja de cambios:</strong> Multiplica o reduce el par motor. Las relaciones de transmisión determinan la velocidad para cada régimen del motor.</li><li><strong>Diferencial:</strong> Permite que las ruedas motrices giren a distinta velocidad en las curvas, transmitiendo el mismo par.</li><li><strong>Reductora:</strong> Caja adicional que multiplica el par para condiciones de alta carga o pendientes pronunciadas.</li></ul><p><strong>Conducción racional:</strong> Basada en anticipar, observar y planificar. Incluye el manejo eficiente de las relaciones de cambio, el uso del freno motor y la gestión de la velocidad para minimizar el consumo y la contaminación.</p><p><strong>Clutch brake:</strong> Sistema que impide el acoplamiento del embrague a altas revoluciones para proteger la caja de cambios durante inserciones bruscas.</p>',

        '1.2': '<h3>Frenos, ralentizadores y seguridad activa</h3><p>El sistema de frenos es el principal elemento de seguridad activa del vehículo. En vehículos pesados se utilizan sistemas neumáticos o electro-neumáticos.</p><ul><li><strong>Freno de servicio:</strong> Accionado por el pedal. Puede ser de aire comprimido, hidráulico o electro-neumático (EBS).</li><li><strong>Freno de estacionamiento:</strong> Mecánico o neumático, actúa sobre las ruedas traseras mediante un sistema de muelle acumulador.</li><li><strong>Ralentizador (retarder):</strong> Dispositivo auxiliar que reduce la velocidad sin usar los frenos principales. Tipos: hidrodinámico, electromagnético y de escape.</li><li><strong>Freno motor:</strong> Utiliza la compresión del motor para decelerar el vehículo. Efectivo en descensos prolongados.</li></ul><p><strong>Sistemas de seguridad:</strong></p><ul><li><strong>ABS:</strong> Evita el bloqueo de las ruedas durante el frenado, manteniendo la direccionalidad.</li><li><strong>EBS:</strong> Sistema de frenado electrónico que coordina la presión en cada rueda de forma independiente.</li><li><strong>EBD:</strong> Distribuye la fuerza de frenado entre el eje delantero y trasero según la carga.</li><li><strong>ASR:</strong> Control de tracción, evita el patinamiento de las ruedas motrices.</li><li><strong>ESP:</strong> Control de estabilidad, corrige trayectorias anómalas frenando ruedas individuales.</li></ul><p><strong>Temperatura de los frenos:</strong> El sobrecalentamiento (fading) reduce la eficacia. Los discos ventilados disipan mejor el calor que los tambores.</p>',

        '1.3': '<h3>Conducción eficiente y consumo de carburante</h3><p>La conducción eficiente busca minimizar el consumo de combustible y las emisiones mediante técnicas de conducción específicas.</p><ul><li><strong>Marchas largas:</strong> Circular en la marcha más alta posible dentro del rango de par óptimo del motor (zona verde del cuentarrevoluciones).</li><li><strong>Anticipación:</strong> Prever obstáculos para evitar frenadas y aceleraciones bruscas.</li><li><strong>Velocidad constante:</strong> Usar el control de crucero en llano para mantener velocidad uniforme.</li><li><strong>Freno motor:</strong> Dejar que el vehículo decelere por sí mismo en pendientes antes de frenar.</li><li><strong>Presión de neumáticos:</strong> Una presión correcta reduce la resistencia a la rodadura y el consumo.</li></ul><p><strong>Factores que aumentan el consumo:</strong></p><ul><li>Aceleraciones y frenadas bruscas</li><li>Baja presión de neumáticos</li><li>Carga innecesaria en el techo o baca</li><li>Uso excesivo del aire acondicionado</li><li>Conducción en marchas cortas con revoluciones altas</li></ul><p><strong>Filtro de partículas (DPF):</strong> Reduce emisiones de partículas. Requiere regeneración periódica (conducción a velocidad sostenida).</p>',

        '1.3BIS': '<h3>Anticipación y riesgos del tráfico</h3><p>La anticipación es la capacidad del conductor de prever situaciones de riesgo antes de que ocurran, permitiendo reaccionar con tiempo suficiente.</p><ul><li><strong>Distancia de seguridad:</strong> Mantener al menos 2 segundos de distancia con el vehículo precedente. En condiciones adversas (lluvia, nieve, niebla), aumentar a 4 segundos.</li><li><strong>Campo de visión:</strong> Mirar lejos en la carretera, no solo al vehículo de delante. Escanear constantemente los retrovisores y ángulos muertos.</li><li><strong>Puntos ciegos:</strong> Zonas no cubiertas por los retrovisores. Usar retrovisores adicionales (gran angular) y mirar por las ventanas antes de cambiar de carril.</li><li><strong>Conducción preventiva:</strong> Anticipar posibles maniobras de otros conductores, peatones o ciclistas. Reducir velocidad al acercarse a zonas de riesgo (cruces, rotondas, paradas de autobús).</li></ul><p><strong>Factores de riesgo:</strong></p><ul><li>Fatiga y somnolencia (reducir velocidad y descansar)</li><li>Distracciones (móvil, GPS, comer)</li><li>Alcohol y drogas (tolerancia cero)</li><li>Medicamentos que afectan a la conducción</li><li>Condiciones meteorológicas adversas</li></ul><p><strong>Técnica de frenada de emergencia:</strong> Presionar el freno con fuerza, mantener la presión, y si el vehículo derrapa, soltar ligeramente y volver a frenar. Con ABS, mantener presión constante.</p>',

        '1.4': '<h3>Normativa del transporte de mercancías y carta de porte</h3><p>El transporte de mercancías por carretera está regulado por diversas normas nacionales e internacionales.</p><p><strong>Reglación aplicable:</strong></p><ul><li><strong>Ley 15/2009:</strong> Contrato de transporte terrestre de mercancías. Establece derechos y obligaciones del cargador, porteador y destinatario.</li><li><strong>RD 1211/1990:</strong> Reglamento de la Ley de Ordenación de los Transportes Terrestres (LOTT). Desarrolla procedimientos y autorizaciones.</li><li><strong>Orden FOM/1882/2012:</strong> Condiciones generales de contratación de transportes de mercancías por carretera.</li></ul><p><strong>Carta de porte:</strong> Documento que acredita el contrato de transporte. Debe incluir:</p><ul><li>Identificación de las partes (cargador, porteador, destinatario)</li><li>Descripción de la mercancía (tipo, cantidad, peso)</li><li>Lugares de carga y entrega</li><li>Fecha del transporte</li><li>Instrucciones especiales (temperatura, precauciones)</li><li>Coste del transporte y forma de pago</li></ul><p><strong>Responsabilidades:</strong></p><ul><li><strong>Cargador:</strong> Asegurar que la mercancía está correctamente embalada y etiquetada. Proporcionar información veraz sobre la carga.</li><li><strong>Porteador:</strong> Transportar la mercancía con diligencia, custodiarla y entregarla en destino. Responder de pérdidas o daños durante el transporte.</li><li><strong>Destinatario:</strong> Recibir la mercancía y verificar su estado. Pagar el precio si es el obligado.</li></ul>',

        '1.5': '<h3>Prevención de riesgos y protección ambiental</h3><p>El transporte de mercancías debe realizarse minimizando el impacto ambiental y protegiendo la salud de los trabajadores y la población.</p><p><strong>Normativa ambiental:</strong></p><ul><li><strong>Reglamento (CE) 1013/2006:</strong> Transporte de residuos. Prohíbe la exportación de residuos peligrosos a países no pertenecientes a la OCDE.</li><li><strong>Convenio de Basilea:</strong> Control de movimientos transfronterizos de residuos peligrosos.</li><li><strong>RD 833/1988:</strong> Regulación de residuos peligrosos en España.</li><li><strong>Ley 26/2007:</strong> Responsabilidad Medioambiental. Obliga a reparar daños ambientales causados por actividades profesionales.</li></ul><p><strong>Buenas prácticas ambientales:</strong></p><ul><li>Uso de vehículos con bajas emisiones (Euro VI)</li><li>Conducción eficiente para reducir consumo de combustible</li><li>Mantenimiento adecuado del vehículo (presión de neumáticos, filtros)</li><li>Planificación de rutas para minimizar kilómetros</li><li>Uso de embalajes reutilizables o reciclables</li><li>Recogida selectiva de residuos generados en el transporte</li></ul><p><strong>Transporte de mercancías peligrosas y medio ambiente:</strong></p><ul><li>Prevenir fugas y derrames con mantenimiento preventivo</li><li>Llevar kit de emergencia para contención de derrames</li><li>Conocer las medidas de actuación en caso de accidente</li><li>Reportar inmediatamente cualquier incidente ambiental</li></ul>',

        '1.6': '<h3>Tráfico y seguridad vial</h3><p>La seguridad vial es fundamental para prevenir accidentes y proteger la vida de conductores, pasajeros y otros usuarios de la vía.</p><p><strong>Normativa de tráfico:</strong></p><ul><li><strong>Reglamento General de Circulación:</strong> Establece las normas de circulación, señales, velocidades y comportamiento en vía.</li><li><strong>Ley sobre Tráfico, Circulación de Vehículos a Motor y Seguridad Vial:</strong> Marco legal básico para la seguridad vial en España.</li><li><strong>Reglamento General de Conductores:</strong> Requisitos para la obtención y renovación del permiso de conducción.</li></ul><p><strong>Señalización:</strong></p><ul><li><strong>Señales de peligro:</strong> Advierten de riesgos en la vía (curvas, cruces, obras).</li><li><strong>Señales de prohibición:</strong> Restringen o prohíben determinadas conductas (velocidad máxima, adelantamiento prohibido).</li><li><strong>Señales de obligación:</strong> Imponen comportamientos específicos (dirección obligatoria, uso de cadenas).</li><li><strong>Señales de indicación:</strong> Informan sobre servicios, destinos y características de la vía.</li></ul><p><strong>Velocidades máximas (España):</strong></p><ul><li>Vías urbanas: 50 km/h (vías de doble sentido), 30 km/h (vías de un solo carril por sentido)</li><li>Carreteras convencionales: 90 km/h</li><li>Autovías y autopistas: 120 km/h (turismos), 90 km/h (camiones y autobuses)</li></ul><p><strong>Alcoholemia y drogas:</strong> Tolerancia cero para conductores profesionales. Tasa máxima: 0,3 g/l en sangre o 0,15 mg/l en aire espirado.</p>',

        '2.2': '<h3>Normativa del transporte de mercancías y carta de porte</h3><p>La carta de porte es el documento fundamental que acredita el contrato de transporte de mercancías.</p><p><strong>Contenido mínimo de la carta de porte:</strong></p><ul><li>Lugar y fecha de emisión</li><li>Nombre y dirección del cargador, porteador y destinatario</li><li>Lugar de carga y lugar de entrega</li><li>Nombre y dirección del consignatario (si es distinto del destinatario)</li><li>Naturaleza, cantidad, peso y número de bultos de la mercancía</li><li>Marca de identificación de los bultos</li><li>Estado aparente de la mercancía y de su embalaje</li><li>Gastos ocasionados (transporte, aduanas, etc.)</li><li>Instrucciones para el transporte y entrega</li><li>Fecha límite de entrega (si aplica)</li></ul><p><strong>Efectos jurídicos:</strong></p><ul><li>La carta de porte es prueba del contrato de transporte y de las condiciones pactadas</li><li>Facilita el seguimiento y trazabilidad de la mercancía</li><li>Documento necesario para reclamaciones en caso de pérdida o daño</li><li>Obligatoria para el transporte internacional (convenio CMR)</li></ul><p><strong>Plazos y prescripción:</strong></p><ul><li>Prescripción de acciones derivadas del contrato: 1 año desde la entrega (2 años si hubo dolo)</li><li>Reclamaciones por daños: deben formularse en el momento de la entrega o en los 7 días siguientes (domingos y festivos no cuentan)</li></ul>',

        '2.3': '<h3>Mercancías: normativa técnica y seguridad</h3><p>El transporte de mercancías requiere cumplir con normativas técnicas específicas según el tipo de carga.</p><p><strong>Transporte de mercancías generales:</strong></p><ul><li><strong>Estiba y sujeción:</strong> La carga debe estar correctamente distribuida, sujeta y protegida para evitar desplazamientos durante el transporte.</li><li><strong>Peso y dimensiones:</strong> Cumplir con los límites de peso (40 toneladas para articulados, 44 para determinados casos) y dimensiones máximas (18,75 m longitud, 2,55 m anchura, 4 m altura).</li><li><strong>Señalización de carga:</strong> Paneles naranja para cargas que sobresalen, banderolas rojas y blancas.</li></ul><p><strong>Mercancías refrigeradas:</strong></p><ul><li>Reglamento (CE) 852/2004: Higiene de los productos alimenticios</li><li>Temperatura de transporte según tipo de alimento (congelados -18°C, refrigerados 0-4°C)</li><li>Registro de temperaturas durante todo el trayecto</li><li>Limpieza y desinfección del vehículo antes de cargar</li></ul><p><strong>Mercancías peligrosas:</strong></p><ul><li>Aplicable el ADR: clasificación, embalaje, etiquetado, documentación</li><li>Formación específica del conductor (certificado ADR)</li><li>Vehículo con equipamiento de seguridad (extintores, kit de derrames, señales)</li><li>Plan de emergencia y actuación en caso de incidente</li></ul><p><strong>Transporte de animales vivos:</strong></p><ul><li>Reglamento (CE) 1/2005: Protección de los animales durante el transporte</li><li>Espacio suficiente, ventilación, agua y comida</li><li>Tiempos máximos de viaje y descansos obligatorios</li></ul>',

        '3.2': '<h3>Prevención de delitos en el transporte</h3><p>La seguridad en el transporte de mercancías es esencial para prevenir robos, hurtos y otros delitos.</p><ul><li><strong>Robos en ruta:</strong> Puntos calientes incluyen áreas de descanso, estacionamientos no vigilados y zonas urbanas. Medidas: planificar rutas evitando zonas de riesgo, estacionar en áreas vigiladas, mantener comunicación con la base.</li><li><strong>Robos de identidad:</strong> No compartir documentación personal, verificar identidades antes de entregar mercancías.</li><li><strong>Suplantación de conductores:</strong> Verificar siempre la identidad del conductor mediante documentación oficial antes de cargar.</li><li><strong>Manipulación de carga:</strong> Inspeccionar precintos y embalajes. Cualquier anomalía debe reportarse inmediatamente.</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>No revelar detalles de la ruta o carga a terceros</li><li>Usar candados de alta seguridad y precintos numerados</li><li>Mantener el depósito de combustible por encima de 1/4 en zonas rurales</li><li>Reportar cualquier seguimiento o vigilancia sospechosa</li></ul>',

        '3.3': '<h3>Ergonomía y prevención de lesiones</h3><p>La ergonomía en el transporte de mercancías busca adaptar el puesto de trabajo al conductor para prevenir lesiones musculoesqueléticas.</p><p><strong>Riesgos ergonómicos:</strong></p><ul><li><strong>Posturas forzadas:</strong> Permanecer sentado durante largos periodos, torsiones del tronco al cargar/descargar.</li><li><strong>Movimientos repetitivos:</strong> Carga y descarga manual de mercancías.</li><li><strong>Manipulación manual de cargas:</strong> Levantar, transportar, empujar o tirar de objetos pesados.</li><li><strong>Vibraciones:</strong> Exposición a vibraciones de cuerpo entero durante la conducción.</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>Ajustar el asiento correctamente (altura, distancia a pedales, inclinación del respaldo)</li><li>Usar ayudas mecánicas (carretillas, transpaletas, grúas)</li><li>Técnicas de levantamiento: flexionar rodillas, mantener espalda recta, acercar carga al cuerpo</li><li>Pausas activas y estiramientos durante descansos</li><li>Mantenimiento del vehículo (suspensión, asientos ergonómicos)</li></ul><p><strong>Lesiones comunes:</strong> Lumbalgias, tendinitis, síndrome del túnel carpiano, lesiones de hombros y cuello.</p>',

        '3.4': '<h3>Fatiga, sueño y aptitud para conducir</h3><p>La fatiga es uno de los principales factores de riesgo en la conducción profesional. Reduce los reflejos, la atención y la capacidad de decisión.</p><p><strong>Causas de la fatiga:</strong></p><ul><li>Falta de sueño o sueño de mala calidad</li><li>Jornadas laborales prolongadas</li><li>Conducción nocturna</li><li>Monotonía de la ruta</li><li>Trastornos del sueño (apnea, insomnio)</li><li>Consumo de alcohol, drogas o medicamentos sedantes</li><li>Deshidratación y mala alimentación</li></ul><p><strong>Síntomas de alerta:</strong></p><ul><li>Bostezos frecuentes</li><li>Picor de ojos, visión borrosa</li><li>Dificultad para mantener la cabeza erguida</li><li>Lapsos de memoria (no recordar últimos kilómetros)</li><li>Irritabilidad y falta de concentración</li><li>Inclinación involuntaria del vehículo</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>Respetar tiempos de descanso (11 horas diarias, 45 semanales)</li><li>Dormir 7-9 horas antes de un viaje largo</li><li>Evitar comidas copiosas antes de conducir</li><li>Hacer pausas cada 2 horas (técnica 2+2: 2 horas de conducción + 2 minutos de descanso activo)</li><li>No consumir alcohol ni drogas</li><li>Consultar al médico si se sospecha de apnea del sueño</li></ul><p><strong>Consecuencias legales:</strong> La fatiga se considera imprudencia en caso de accidente. Las empresas tienen obligación de garantizar descansos adecuados.</p>',

        '3.5': '<h3>Emergencias y primeros auxilios</h3><p>En caso de accidente o emergencia, la actuación rápida y correcta puede salvar vidas.</p><p><strong>Protocolo PAS (Proteger, Avisar, Socorrer):</strong></p><ul><li><strong>P - Proteger:</strong> Señalizar el lugar del accidente (triángulos de emergencia, luces de emergencia). Evitar riesgos adicionales (tráfico, fuego, cables eléctricos).</li><li><strong>A - Avisar:</strong> Llamar al 112 (número europeo de emergencias). Indicar: lugar exacto, número de heridos, tipo de lesiones, riesgos presentes.</li><li><strong>S - Socorrer:</strong> No mover heridos salvo peligro inminente. Priorizar: vía aérea, respiración, circulación (RCP si es necesario).</li></ul><p><strong>Primeros auxilios básicos:</strong></p><ul><li><strong>RCP:</strong> 30 compresiones torácicas + 2 ventilaciones. Ritmo: 100-120 compresiones/minuto. Profundidad: 5-6 cm.</li><li><strong>Hemorragias:</strong> Presión directa sobre la herida. No retirar objetos clavados.</li><li><strong>Quemaduras:</strong> Enfriar con agua fría 10-20 minutos. No aplicar cremas.</li><li><strong>Fracturas:</strong> Inmovilizar sin intentar recolocar. No mover a la víctima.</li><li><strong>Desmayo:</strong> Tumbar a la persona, elevar piernas, aflojar ropa ajustada.</li></ul><p><strong>Cinturón de seguridad:</strong> Reduce un 50% el riesgo de muerte en accidente. Uso obligatorio en todos los ocupantes.</p><p><strong>Triángulos de emergencia:</strong> Colocar a 50 metros del vehículo (100 m en autovía), visibles desde lejos.</p>',

        '3.6': '<h3>Atención al cliente e imagen de la empresa</h3><p>El conductor es la cara visible de la empresa de transporte. Su comportamiento afecta directamente a la imagen corporativa.</p><p><strong>Habilidades de atención al cliente:</strong></p><ul><li><strong>Comunicación efectiva:</strong> Escuchar activamente, responder con claridad y cortesía.</li><li><strong>Puntualidad:</strong> Llegar a tiempo es fundamental en el transporte de mercancías.</li><li><strong>Profesionalismo:</strong> Vestimenta adecuada, trato respetuoso, conocimiento del servicio.</li><li><strong>Gestión de quejas:</strong> Mantener la calma, ofrecer soluciones, no tomar personal las críticas.</li><li><strong>Trato con destinatarios:</strong> Verificar identidad, entregar documentación, ser amable.</li></ul><p><strong>Imagen de la empresa:</strong></p><ul><li>El conductor representa a la empresa en cada entrega</li><li>Vehículo limpio y en buen estado</li><li>Cumplimiento de normas de tráfico y seguridad</li><li>Puntualidad en entregas y recogidas</li><li>Trato cordial con clientes y otros conductores</li></ul><p><strong>Comunicación con la base:</strong></p><ul><li>Reportar incidencias (retrasos, averías, accidentes)</li><li>Confirmar entregas y recogidas</li><li>Informar cambios de ruta o disponibilidad</li><li>Mantener teléfono operativo y disponible</li></ul><p><strong>Manejo de conflictos:</strong></p><ul><li>Evitar confrontaciones directas</li><li>Buscar mediación si es necesario</li><li>Documentar incidentes para la empresa</li></ul>',

        '3.7': '<h3>Mercado del transporte de mercancías</h3><p>El mercado del transporte de mercancías por carretera es un sector estratégico de la economía española y europea.</p><p><strong>Características del sector:</strong></p><ul><li>Mercado atomizado: gran número de pequeñas empresas y autónomos</li><li>Alta competencia en precios</li><li>Demanda estacional (campaña navideña, verano)</li><li>Influencia del precio del combustible en los costes</li></ul><p><strong>Tipos de transporte:</strong></p><ul><li><strong>Transporte nacional:</strong> Dentro del territorio español. Requiere autorización de transporte público de mercancías.</li><li><strong>Transporte internacional:</strong> Entre países. Requiere autorización comunitaria o bilateral según destino.</li><li><strong>Transporte combinado:</strong> Carretera + ferrocarril, carretera + marítimo. Promovido por la UE por sostenibilidad.</li><li><strong>Transporte urgente:</strong> Entregas en 24-48 horas. Mayor coste pero creciente demanda.</li></ul><p><strong>Contratación:</strong></p><ul><li>Contrato de transporte: puede ser de carga completa (FCL) o carga fraccionada (LCL)</li><li>Transitarios: intermediarios que organizan el transporte</li><li>Operadores logísticos: gestionan toda la cadena de suministro</li><li>Plataformas digitales: conectan cargadores y transportistas directamente</li></ul><p><strong>Tendencias del sector:</strong></p><ul><li>Digitalización (TMS, GPS, telemetría)</li><li>Sostenibilidad (vehículos eléctricos, combustibles alternativos)</li><li>Automatización (conducción autónoma, drones de reparto)</li><li>E-commerce: crecimiento del transporte de última milla</li></ul>',

        '3.8': '<h3>Prevención de riesgos laborales y protección ambiental</h3><p>El transporte de mercancías conlleva riesgos laborales específicos que deben prevenirse mediante formación y medidas de seguridad.</p><p><strong>Riesgos laborales principales:</strong></p><ul><li><strong>Accidentes de tráfico:</strong> Principal causa de muerte laboral en el sector. Prevención: conducción eficiente, descansos, mantenimiento del vehículo.</li><li><strong>Caídas:</strong> Al subir/bajar del vehículo, durante carga/descarga. Prevención: escaleras antideslizantes, calzado adecuado, sujeción.</li><li><strong>Golpes y atrapamientos:</strong> Durante maniobras de carga. Prevención: señalización, coordinación con operarios, formación.</li><li><strong>Lesiones musculoesqueléticas:</strong> Por manipulación manual de cargas. Prevención: ayudas mecánicas, técnicas correctas, pausas.</li><li><strong>Exposición a sustancias peligrosas:</strong> Mercancías ADR. Prevención: formación ADR, EPIs, plan de emergencia.</li><li><strong>Estrés laboral:</strong> Presión por plazos, tráfico, clientes. Prevención: gestión del tiempo, apoyo psicológico.</li></ul><p><strong>Equipo de protección individual (EPIs):</strong></p><ul><li>Calzado de seguridad (puntera reforzada)</li><li>Chaleco reflectante (obligatorio en carretera)</li><li>Guantes de protección (carga, frío, sustancias)</li><li>Gafas de seguridad (manipulación de productos químicos)</li><li>Arnés y líneas de vida (trabajo en altura)</li></ul><p><strong>Protección ambiental:</strong></p><ul><li>Reduce emisiones: conduce eficiente, mantenimiento del vehículo</li><li>Gestión de residuos: reciclaje, recogida selectiva</li><li>Prevención de derrames: kit de emergencia, formación</li><li>Uso racional de recursos: agua, energía, materiales</li></ul><p><strong>Marco legal:</strong></p><ul><li>Ley 31/1995: Prevención de Riesgos Laborales</li><li>RD 1215/1997: Equipos de trabajo y EPIs</li><li>Reglamento ADR: Seguridad en transporte de mercancías peligrosas</li></ul>',

        'M2': '<h3>ADR: Disposiciones generales (continuación)</h3><p>El ADR establece obligaciones específicas para todos los intervinientes en el transporte de mercancías peligrosas.</p><p><strong>Obligaciones de los intervinientes:</strong></p><ul><li><strong>Cargador:</strong> Clasificar, embalar, etiquetar y documentar correctamente la mercancía. Proveer información de seguridad.</li><li><strong>Porteador:</strong> Verificar documentación, equipamiento del vehículo y formación del conductor. No aceptar mercancías mal declaradas.</li><li><strong>Destinatario:</strong> Recibir sin demora injustificada, verificar estado de la mercancía.</li><li><strong>Operador de embalajes:</strong> Fabricar y probar embalajes según normas ADR.</li><li><strong>Expedidor:</strong> Preparar la mercancía para el transporte.</li></ul><p><strong>Vehículos ADR:</strong></p><ul><li><strong>Tipo EX/II:</strong> Transporte de explosivos (clase 1)</li><li><strong>Tipo EX/III:</strong> Transporte de explosivos con mayor riesgo</li><li><strong>Tipo FL:</strong> Cisternas para líquidos inflamables (clase 3) y gases inflamables (clase 2)</li><li><strong>Tipo AT:</strong> Cisternas para mercancías peligrosas generales</li><li><strong>Tipo MEMU:</strong> Unidad móvil de emergencia</li></ul><p><strong>Equipamiento del vehículo:</strong></p><ul><li>Extintores (según tipo de mercancía)</li><li>Calzos de rueda</li><li>Chaleco reflectante</li><li>Lámpara de mano (exenta de chispa)</li><li>Par de guantes de protección</li><li>Protección ocular</li><li>Kit de derrames (para cisternas)</li></ul>',

        'M3': '<h3>ADR: Documentación y operaciones</h3><p>La documentación es esencial en el transporte de mercancías peligrosas para garantizar la seguridad y trazabilidad.</p><p><strong>Documentos obligatorios:</strong></p><ul><li><strong>Documento de transporte:</strong> Incluye: ONU, clase ADR, grupo de embalaje, cantidad, tipo de embalaje, puntos de carga y entrega, nombre del expedidor y destinatario.</li><li><strong>Instrucciones escritas:</strong> Proporcionadas por el cargador al conductor. Incluyen medidas de emergencia, EPIs y acciones a seguir en caso de incidente.</li><li><strong>Certificado de aprobación del vehículo:</strong> Para vehículos ADR (cisternas, vehículos que transportan explosivos o materias radiactivas).</li><li><strong>Certificado de formación del conductor:</strong> Obligatorio para transporte de mercancías peligrosas (básico, cisternas, explosivos, radiactivos).</li></ul><p><strong>Operaciones de carga y descarga:</strong></p><ul><li>Verificar documentación antes de cargar</li><li>Comprobar estado de embalajes y etiquetas</li><li>Respetar incompatibilidades de carga (no mezclar clases incompatibles)</li><li>Sujetar adecuadamente la mercancía</li><li>Verificar precintos y cerrar correctamente el vehículo</li></ul><p><strong>Emergencias ADR:</strong></p><ul><li>Notificar a servicios de emergencia (112)</li><li>Usar instrucciones escritas como guía</li><li>Contener derrames si es seguro hacerlo</li><li>Alejar personas del área de riesgo</li><li>No fumar ni usar llamas abiertas</li></ul>',

        'M4': '<h3>ADR: Equipos y protección</h3><p>El ADR exige equipamiento específico para la protección del conductor, del vehículo y del medio ambiente.</p><p><strong>Equipo de protección individual (EPIs):</strong></p><ul><li><strong>Chaleco reflectante:</strong> Visibilidad en caso de avería o emergencia.</li><li><strong>Guantes de protección:</strong> Resistentes a productos químicos según tipo de mercancía.</li><li><strong>Gafas de seguridad:</strong> Protección ocular contra salpicaduras.</li><li><strong>Calzado de seguridad:</strong> Puntera reforzada, suela antideslizante.</li><li><strong>Protección respiratoria:</strong> Mascarillas con filtros específicos para gases tóxicos.</li><li><strong>Traje de protección:</strong> Para incidentes con mercancías corrosivas o tóxicas.</li></ul><p><strong>Equipamiento del vehículo:</strong></p><ul><li><strong>Extintores:</strong> Capacidad según tipo de mercancía (mínimo 2 kg para vehículos pequeños, hasta 12 kg para grandes). Polvo ABC o CO2 según riesgo.</li><li><strong>Calzos de rueda:</strong> Para inmovilizar el vehículo durante carga/descarga.</li><li><strong>Lámpara de mano:</strong> Exenta de chispas (antideflagrante) para uso en zonas con atmósferas explosivas.</li><li><strong>Señales de advertencia:</strong> Paneles naranja, etiquetas de peligro, banderolas.</li><li><strong>Kit de derrames:</strong> Absorbentes, palas anti chispas, contenedores herméticos.</li><li><strong>Arnés de seguridad:</strong> Para trabajos en altura en cisternas.</li></ul><p><strong>Mantenimiento:</strong> Revisar periódicamente todos los equipos. Sustituir los caducados o deteriorados. Documentar revisiones.</p>',

        'M5': '<h3>ADR: Cisternas y contenedores</h3><p>Las cisternas son vehículos especializados para el transporte de líquidos, gases y sólidos pulverulentos a granel.</p><p><strong>Tipos de cisternas:</strong></p><ul><li><strong>Cisternas fijas:</strong> Depósito integrado en el chasis del vehículo. Para líquidos (clase 3), gases (clase 2), ácidos (clase 8).</li><li><strong>Cisternas desmontables:</strong> Depósito que se puede desmontar del vehículo. Para transporte multimodal.</li><li><strong>Contenedores cisterna:</strong> Para transporte combinado (carretera, tren, barco). Norma ISO.</li><li><strong>Vehículos batería:</strong> Varios depósitos en un mismo vehículo para diferentes mercancías.</li></ul><p><strong>Características técnicas:</strong></p><ul><li><strong>Paredes:</strong> Deben resistir la presión y corrosión del producto. Materiales: acero inoxidable, aluminio, plásticos reforzados.</li><li><strong>Válvulas:</strong> De sobrepresión, de fondo, de respiración. Deben operar correctamente.</li><li><strong>Compuertas:</strong> Cierre hermético, fácil acceso para limpieza e inspección.</li><li><strong>Protección térmica:</strong> Para líquidos inflamables (clase 3) que requieren aislamiento.</li></ul><p><strong>Operaciones:</strong></p><ul><li><strong>Conectar a tierra:</strong> Evitar electricidad estática antes de cargar/descargar líquidos inflamables.</li><li><strong>Verificar limpieza:</strong> Entre cargas de diferentes productos, especialmente alimentarios.</li><li><strong>Control de sobrellenado:</strong> No exceder el 95-97% de capacidad para permitir expansión térmica.</li><li><strong>Señalización:</strong> Paneles naranja con número ONU y Kemler.</li></ul>',

        'M6': '<h3>ADR: Etiquetado y señalización</h3><p>El etiquetado y la señalización son fundamentales para identificar peligros y permitir una respuesta adecuada en emergencias.</p><p><strong>Etiquetas de peligro (9 clases ADR):</strong></p><ul><li><strong>1.1-1.6:</strong> Explosivos (fondo naranja, explosión negra)</li><li><strong>2.1:</strong> Gas inflamable (fondo rojo, llama negra)</li><li><strong>2.2:</strong> Gas no inflamable no tóxico (fondo verde, botella negra)</li><li><strong>2.3:</strong> Gas tóxico (fondo blanco, calavera negra)</li><li><strong>3:</strong> Líquido inflamable (fondo rojo, llama negra)</li><li><strong>4.1:</strong> Sólido inflamable (fondo rojo y blanco, llama negra)</li><li><strong>4.2:</strong> Combustión espontánea (fondo blanco y rojo, llama negra)</li><li><strong>4.3:</strong> Emite gases inflamables (fondo azul, llama negra)</li><li><strong>5.1:</strong> Comburente (fondo amarillo, círculo y llama)</li><li><strong>5.2:</strong> Peróxido orgánico (fondo amarillo y rojo)</li><li><strong>6.1:</strong> Tóxico (fondo blanco, calavera)</li><li><strong>6.2:</strong> Infeccioso (fondo blanco, símbolo biológico)</li><li><strong>7:</strong> Radiactivo (fondo amarillo, trébol)</li><li><strong>8:</strong> Corrosivo (fondo blanco y negro, corrosión)</li><li><strong>9:</strong> Peligros varios (fondo blanco y negro, rayas verticales)</li></ul><p><strong>Panel naranja:</strong></p><ul><li>Parte superior: número Kemler (peligro)</li><li>Parte inferior: número ONU (materia)</li><li>Obligatorio en todos los vehículos ADR</li><li>Fondo naranja reflectante, caracteres negros</li></ul><p><strong>Banderolas:</strong> Rojas y blancas en la parte trasera para señalar peligro. Paneles frontales para líquidos inflamables.</p>',

        'M9': '<h3>ADR: Formación y seguridad</h3><p>La formación específica es requisito indispensable para el transporte de mercancías peligrosas.</p><p><strong>Tipos de formación ADR:</strong></p><ul><li><strong>Formación básica:</strong> Conocimientos generales sobre mercancías peligrosas, clasificación, embalajes, etiquetado, documentación y medidas de emergencia.</li><li><strong>Formación en cisternas:</strong> Adicional a la básica. Específica para transporte en cisternas (fijas, desmontables, baterías).</li><li><strong>Formación en explosivos (clase 1):</strong> Para transporte de explosivos y objetos explosivos.</li><li><strong>Formación en radiactivos (clase 7):</strong> Para transporte de materiales radiactivos.</li></ul><p><strong>Validez y renovación:</strong></p><ul><li>Certificado ADR: 5 años de validez</li><li>Renovación: curso de reciclaje (mínimo 2 días) + examen</li><li>Debe llevarse siempre durante el transporte</li></ul><p><strong>Contenido de la formación básica:</strong></p><ul><li>Clasificación de mercancías peligrosas (9 clases)</li><li>Uso de EPIs y equipamiento de seguridad</li><li>Lectura de etiquetas y paneles</li><li>Documentación ADR</li><li>Actuación en emergencias</li><li>Medidas de protección ambiental</li></ul><p><strong>Seguridad en el transporte ADR:</strong></p><ul><li>Planificar rutas evitando zonas pobladas cuando sea posible</li><li>No transportar con público cerca durante carga/descarga</li><li>Estacionar en lugares seguros, vigilados</li><li>No dejar vehículo desatendido con mercancías peligrosas</li><li>Reportar inmediatamente cualquier incidente</li></ul>',

        'V2': '<h3>Accesibilidad: Normativa de accesibilidad</h3><p>La normativa de accesibilidad garantiza el derecho de todas las personas a utilizar servicios de transporte en igualdad de condiciones.</p><p><strong>Marco legal español:</strong></p><ul><li><strong>Ley 51/2003:</strong> Igualdad de oportunidades, no discriminación y accesibilidad universal de las personas con discapacidad.</li><li><strong>Real Decreto Legislativo 1/2013:</strong> Ley General de derechos de las personas con discapacidad y de su inclusión social.</li><li><strong>Real Decreto 173/2010:</strong> Modifica normas de accesibilidad para transportes.</li><li><strong>Orden VIV/561/2010:</strong> Documento técnico de condiciones básicas de accesibilidad en espacios públicos urbanizados.</li><li><strong>CTE DB-SUA:</strong> Documento Básico Seguridad de Utilización y Accesibilidad del Código Técnico de la Edificación.</li></ul><p><strong>Accesibilidad en el transporte:</strong></p><ul><li><strong>Reglamento (UE) 1300/2014:</strong> Requisitos técnicos de accesibilidad para personas de movilidad reducida en el transporte ferroviario.</li><li><strong>Reglamento (UE) 181/2011:</strong> Derechos de los viajeros de autobús y autocar. Incluye accesibilidad para personas con discapacidad.</li><li><strong>Reglamento (CE) 1107/2006:</strong> Derechos de personas con discapacidad y movilidad reducida en transporte aéreo.</li><li><strong>Reglamento (UE) 1177/2010:</strong> Derechos de pasajeros al viajar por mar o vías navegables.</li></ul><p><strong>Adaptaciones razonables:</strong></p><ul><li>Plataformas elevadoras en autobuses</li><li>Espacios reservados para sillas de ruedas</li><li>Información sonora y visual</li><li>Personal de asistencia en estaciones</li><li>Señalización táctil y braille</li></ul>',

        'V3': '<h3>Accesibilidad: Transporte adaptado</h3><p>El transporte adaptado permite a personas con movilidad reducida acceder al transporte público y privado en igualdad de condiciones.</p><p><strong>Tipos de adaptaciones:</strong></p><ul><li><strong>Vehículos accesibles:</strong> Rampas o plataformas elevadoras, espacios para sillas de ruedas, puertas amplias, asientos preferentes.</li><li><strong>Estaciones y paradas:</strong> Andenes a nivel, rampas, ascensores, información sonora y visual, suelo podotáctil.</li><li><strong>Información accesible:</strong> Paneles con letras grandes y contrastadas, megafonía, apps con lectores de pantalla, información en braille.</li></ul><p><strong>Transporte a demanda:</strong></p><ul><li>Servicio de transporte puerta a puerta para personas con movilidad reducida severa</li><li>Reserva previa obligatoria</li><li>Vehículos adaptados (ambulancias, minivans con rampa)</li><li>Personal formado en atención a personas con discapacidad</li></ul><p><strong>Turismo accesible:</strong></p><ul><li>Alojamiento accesible (habitaciones adaptadas, baños accesibles)</li><li>Rutas y actividades adaptadas</li><li>Información sobre accesibilidad en destinos</li><li>Asistencia en aeropuertos y estaciones</li></ul><p><strong>Tecnologías de apoyo:</strong></p><ul><li>Aplicaciones móviles para planificar rutas accesibles</li><li>GPS con información de accesibilidad</li><li>Señalización digital con información en tiempo real</li><li>Sistemas de ayuda a la audición (bucles magnéticos)</li></ul><p><strong>Normativa aplicable:</strong></p><ul><li>Reglamento (UE) 181/2011: Derechos de viajeros de autobús</li><li>RD 1544/2007: Condiciones de accesibilidad en transportes</li><li>Ley 8/2013: Rehabilitación, regeneración y renovación urbanas</li></ul>',

        'V6': '<h3>Accesibilidad: Atención a personas con movilidad reducida</h3><p>La atención adecuada a personas con movilidad reducida requiere formación específica y sensibilidad.</p><p><strong>Tipos de discapacidades que afectan la movilidad:</strong></p><ul><li><strong>Física:</strong> Lesiones medulares, amputaciones, parálisis cerebral, artritis severa.</li><li><strong>Sensorial:</strong> Discapacidad visual (ceguera, baja visión), auditiva (sordera, hipoacusia).</li><li><strong>Intelectual:</strong> Síndrome de Down, trastornos del espectro autista, deterioro cognitivo.</li><li><strong>Orgánica:</strong> Enfermedades cardíacas, respiratorias, que limitan la movilidad.</li></ul><p><strong>Atención en el transporte:</strong></p><ul><li><strong>Comunicación:</strong> Hablar directamente a la persona, no al acompañante. Usar lenguaje sencillo. Preguntar antes de ayudar.</li><li><strong>Ayuda física:</strong> Preguntar siempre antes de tocar o ayudar. No mover sillas de ruedas sin permiso. Usar técnicas seguras de transferencia.</li><li><strong>Información:</strong> Proporcionar información clara y concisa. Usar apoyos visuales si es necesario. Confirmar comprensión.</li><li><strong>Tiempo:</strong> No apresurar. Dar tiempo para responder y moverse. Ser paciente y empático.</li></ul><p><strong>Asistencia en estaciones:</strong></p><ul><li>Punto de encuentro accesible y señalizado</li><li>Personal formado y disponible</li><li>Ayuda con equipaje</li><li>Acceso prioritario cuando sea necesario</li><li>Información en formatos accesibles</li></ul><p><strong>Protocolo de emergencia:</strong></p><ul><li>Plan de evacuación específico para personas con movilidad reducida</li><li>Personal asignado para asistencia en emergencias</li><li>Equipos de rescate accesibles</li><li>Prácticas y simulacros periódicos</li></ul>',

        'V7': '<h3>Accesibilidad: Seguridad en el transporte</h3><p>La seguridad de las personas con discapacidad en el transporte requiere medidas específicas de prevención y protección.</p><p><strong>Riesgos específicos:</strong></p><ul><li><strong>Caídas:</strong> Desniveles, escaleras, rampas mal diseñadas, superficies resbaladizas.</li><li><strong>Golpes:</strong> Elementos sobresalientes, puertas, mobiliario mal colocado.</li><li><strong>Atrapamientos:</strong> Puertas de vehículos, escaleras mecánicas, torniquetes.</li><li><strong>Falta de información:</strong> Señalización inadecuada para personas con discapacidad visual o auditiva.</li><li><strong>Evacuación:</strong> Dificultad para evacuar en emergencias.</li></ul><p><strong>Medidas de seguridad:</strong></p><ul><li><strong>Diseño universal:</strong> Rampas con pendiente máxima 6-8%, pasamanos a doble altura, superficies antideslizantes.</li><li><strong>Señalización accesible:</strong> Contraste de colores, braille, señales acústicas, pictogramas claros.</li><li><strong>Iluminación:</strong> Uniforme, sin deslumbramientos, suficiente para leer señales.</li><li><strong>Espacios libres:</strong> Pasillos anchos, zonas de giro amplias para sillas de ruedas.</li></ul><p><strong>Seguridad en vehículos:</strong></p><ul><li><strong>Acceso:</strong> Rampas o plataformas con sistema antideslizante.</li><li><strong>Cinturones de seguridad:</strong> Adaptados para personas en silla de ruedas.</li><li><strong>Sujeción de sillas de ruedas:</strong> Sistemas de anclaje homologados.</li><li><strong>Salida de emergencia:</strong> Alternativas accesibles.</li><li><strong>Comunicación:</strong> Sistema de llamada de emergencia accesible.</li></ul><p><strong>Personal de seguridad:</strong></p><ul><li>Formación en atención a personas con discapacidad</li><li>Protocolos de evacuación específicos</li><li>Conocimiento de EPIs para asistencia</li><li>Prácticas y simulacros periódicos</li></ul>',

        'V8': '<h3>Accesibilidad: Casos prácticos</h3><p>Aplicación práctica de los principios de accesibilidad en situaciones reales del transporte.</p><p><strong>Caso 1: Viajero con silla de ruedas en autobús urbano</strong></p><ul><li><strong>Situación:</strong> Usuario en silla de ruedas necesita tomar el autobús urbano.</li><li><strong>Acciones:</strong> El conductor debe activar la rampa, asegurar la silla de ruedas en el espacio reservado, verificar que el cinturón esté abrochado.</li><li><strong>Error común:</strong> No esperar a que el usuario esté asegurado antes de arrancar.</li><li><strong>Buenas prácticas:</strong> Anunciar la parada con antelación, dar tiempo para la maniobra.</li></ul><p><strong>Caso 2: Persona con discapacidad visual en estación de tren</strong></p><ul><li><strong>Situación:</strong> Usuario con bastón blanco necesita información sobre su tren.</li><li><strong>Acciones:</strong> Información sonora en andén, suelo podotáctil, personal de asistencia.</li><li><strong>Error común:</strong> Información solo visual, sin alternativa sonora.</li><li><strong>Buenas prácticas:</strong> Anuncio de llegadas/salidas por megafonía, app con información accesible.</li></ul><p><strong>Caso 3: Persona mayor con movilidad reducida en aeropuerto</strong></p><ul><li><strong>Situación:</strong> Pasajero mayor necesita asistencia para facturar y embarcar.</li><li><strong>Acciones:</strong> Servicio de asistencia previamente solicitado, silla de ruedas, acompañamiento hasta puerta de embarque.</li><li><strong>Error común:</strong> No coordinar la asistencia entre aerolínea y aeropuerto.</li><li><strong>Buenas prácticas:</strong> Punto de encuentro accesible, personal formado, información clara sobre el proceso.</li></ul><p><strong>Caso 4: Sordera en transporte público</strong></p><ul><li><strong>Situación:</strong> Usuario sordo necesita información de seguridad.</li><li><strong>Acciones:</strong> Información visual (pantallas), señales luminosas de emergencia, texto en lugar de solo audio.</li><li><strong>Error común:</strong> Información solo auditiva sin alternativa visual.</li><li><strong>Buenas prácticas:</strong> Subtítulos en videos de seguridad, señales visuales de emergencia.</li></ul><p><strong>Caso 5: Movilidad reducida temporal (escayola, lesión)</strong></p><ul><li><strong>Situación:</strong> Pasajero con pierna escayolada no puede subir escaleras del autobús.</li><li><strong>Acciones:</strong> Uso de rampa o plataforma, ayuda del conductor si es necesario.</li><li><strong>Error común:</strong> No tener rampa operativa.</li><li><strong>Buenas prácticas:</strong> Verificar rampa antes del servicio, mantener buena comunicación.</li></ul>',

        '2.1': '<h3>Tacógrafo y tiempos de conducción y descanso</h3><p>El tacógrafo es el dispositivo que registra la actividad del conductor, la velocidad y los tiempos de conducción y descanso.</p><ul><li><strong>Tacógrafo digital (1ª generación):</strong> Registra datos en tarjeta de conductor y tarjeta de empresa. Tarjetas de 3 años de validez.</li><li><strong>Tacógrafo inteligente (2ª generación):</strong> Incluye GNSS, comunicación DSRC, carga remota y certificado de calibración anual.</li><li><strong>Tarjetas:</strong> Conductor (azul), empresa (amarilla), taller (roja), control (verde). Validez: 5 años (conductor), 1 año (taller).</li></ul><p><strong>Tiempos de conducción y descanso (Reglamento 561/2006):</strong></p><ul><li><strong>Conducción diaria:</strong> Máximo 9 horas (10 horas dos veces por semana).</li><li><strong>Conducción semanal:</strong> Máximo 56 horas.</li><li><strong>Conducción quincenal:</strong> Máximo 90 horas.</li><li><strong>Descanso diario:</strong> Mínimo 11 horas consecutivas (puede reducirse a 9 horas, compensando antes del final de la semana siguiente).</li><li><strong>Descanso semanal:</strong> Mínimo 45 horas consecutivas (puede reducirse a 24 horas, compensando antes del final de la tercera semana).</li><li><strong>Pausa:</strong> Después de 4,5 horas de conducción, mínimo 45 minutos. Puede dividirse en 15 + 30 minutos.</li><li><strong>Descanso fraccionado:</strong> 9 + 3 horas, o 4,5 horas + 6 horas.</li></ul><p><strong>Derecho a retiro en vehículo:</strong> El conductor puede realizar el descanso semanal en el vehículo, pero solo si está estacionado y el conductor tiene espacio adecuado para dormir.</p>',

        '2.2': '<h3>Normativa del transporte de mercancías y carta de porte</h3><p>La carta de porte es el documento fundamental que acredita el contrato de transporte de mercancías.</p><p><strong>Contenido mínimo de la carta de porte:</strong></p><ul><li>Lugar y fecha de emisión</li><li>Nombre y dirección del cargador, porteador y destinatario</li><li>Lugar de carga y lugar de entrega</li><li>Nombre y dirección del consignatario (si es distinto del destinatario)</li><li>Naturaleza, cantidad, peso y número de bultos de la mercancía</li><li>Marca de identificación de los bultos</li><li>Estado aparente de la mercancía y de su embalaje</li><li>Gastos ocasionados (transporte, aduanas, etc.)</li><li>Instrucciones para el transporte y entrega</li><li>Fecha límite de entrega (si aplica)</li></ul><p><strong>Efectos jurídicos:</strong></p><ul><li>La carta de porte es prueba del contrato de transporte y de las condiciones pactadas</li><li>Facilita el seguimiento y trazabilidad de la mercancía</li><li>Documento necesario para reclamaciones en caso de pérdida o daño</li><li>Obligatoria para el transporte internacional (convenio CMR)</li></ul><p><strong>Plazos y prescripción:</strong></p><ul><li>Prescripción de acciones derivadas del contrato: 1 año desde la entrega (2 años si hubo dolo)</li><li>Reclamaciones por daños: deben formularse en el momento de la entrega o en los 7 días siguientes (domingos y festivos no cuentan)</li></ul>',

        '2.3': '<h3>Mercancías: normativa técnica y seguridad</h3><p>El transporte de mercancías requiere cumplir con normativas técnicas específicas según el tipo de carga.</p><p><strong>Transporte de mercancías generales:</strong></p><ul><li><strong>Estiba y sujeción:</strong> La carga debe estar correctamente distribuida, sujeta y protegida para evitar desplazamientos durante el transporte.</li><li><strong>Peso y dimensiones:</strong> Cumplir con los límites de peso (40 toneladas para articulados, 44 para determinados casos) y dimensiones máximas (18,75 m longitud, 2,55 m anchura, 4 m altura).</li><li><strong>Señalización de carga:</strong> Paneles naranja para cargas que sobresalen, banderolas rojas y blancas.</li></ul><p><strong>Mercancías refrigeradas:</strong></p><ul><li>Reglamento (CE) 852/2004: Higiene de los productos alimenticios</li><li>Temperatura de transporte según tipo de alimento (congelados -18°C, refrigerados 0-4°C)</li><li>Registro de temperaturas durante todo el trayecto</li><li>Limpieza y desinfección del vehículo antes de cargar</li></ul><p><strong>Mercancías peligrosas:</strong></p><ul><li>Aplicable el ADR: clasificación, embalaje, etiquetado, documentación</li><li>Formación específica del conductor (certificado ADR)</li><li>Vehículo con equipamiento de seguridad (extintores, kit de derrames, señales)</li><li>Plan de emergencia y actuación en caso de incidente</li></ul><p><strong>Transporte de animales vivos:</strong></p><ul><li>Reglamento (CE) 1/2005: Protección de los animales durante el transporte</li><li>Espacio suficiente, ventilación, agua y comida</li><li>Tiempos máximos de viaje y descansos obligatorios</li></ul>',

        '3.1': '<h3>Prevención de delitos en el transporte</h3><p>La seguridad en el transporte de mercancías es esencial para prevenir robos, hurtos y otros delitos.</p><ul><li><strong>Robos en ruta:</strong> Puntos calientes incluyen áreas de descanso, estacionamientos no vigilados y zonas urbanas. Medidas: planificar rutas evitando zonas de riesgo, estacionar en áreas vigiladas, mantener comunicación con la base.</li><li><strong>Robos de identidad:</strong> No compartir documentación personal, verificar identidades antes de entregar mercancías.</li><li><strong>Suplantación de conductores:</strong> Verificar siempre la identidad del conductor mediante documentación oficial antes de cargar.</li><li><strong>Manipulación de carga:</strong> Inspeccionar precintos y embalajes. Cualquier anomalía debe reportarse inmediatamente.</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>No revelar detalles de la ruta o carga a terceros</li><li>Usar candados de alta seguridad y precintos numerados</li><li>Mantener el depósito de combustible por encima de 1/4 en zonas rurales</li><li>Reportar cualquier seguimiento o vigilancia sospechosa</li></ul>',

        '3.2': '<h3>Prevención de delitos en el transporte</h3><p>La seguridad en el transporte de mercancías es esencial para prevenir robos, hurtos y otros delitos.</p><ul><li><strong>Robos en ruta:</strong> Puntos calientes incluyen áreas de descanso, estacionamientos no vigilados y zonas urbanas. Medidas: planificar rutas evitando zonas de riesgo, estacionar en áreas vigiladas, mantener comunicación con la base.</li><li><strong>Robos de identidad:</strong> No compartir documentación personal, verificar identidades antes de entregar mercancías.</li><li><strong>Suplantación de conductores:</strong> Verificar siempre la identidad del conductor mediante documentación oficial antes de cargar.</li><li><strong>Manipulación de carga:</strong> Inspeccionar precintos y embalajes. Cualquier anomalía debe reportarse inmediatamente.</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>No revelar detalles de la ruta o carga a terceros</li><li>Usar candados de alta seguridad y precintos numerados</li><li>Mantener el depósito de combustible por encima de 1/4 en zonas rurales</li><li>Reportar cualquier seguimiento o vigilancia sospechosa</li></ul>',

        '3.3': '<h3>Ergonomía y prevención de lesiones</h3><p>La ergonomía en el transporte de mercancías busca adaptar el puesto de trabajo al conductor para prevenir lesiones musculoesqueléticas.</p><p><strong>Riesgos ergonómicos:</strong></p><ul><li><strong>Posturas forzadas:</strong> Permanecer sentado durante largos periodos, torsiones del tronco al cargar/descargar.</li><li><strong>Movimientos repetitivos:</strong> Carga y descarga manual de mercancías.</li><li><strong>Manipulación manual de cargas:</strong> Levantar, transportar, empujar o tirar de objetos pesados.</li><li><strong>Vibraciones:</strong> Exposición a vibraciones de cuerpo entero durante la conducción.</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>Ajustar el asiento correctamente (altura, distancia a pedales, inclinación del respaldo)</li><li>Usar ayudas mecánicas (carretillas, transpaletas, grúas)</li><li>Técnicas de levantamiento: flexionar rodillas, mantener espalda recta, acercar carga al cuerpo</li><li>Pausas activas y estiramientos durante descansos</li><li>Mantenimiento del vehículo (suspensión, asientos ergonómicos)</li></ul><p><strong>Lesiones comunes:</strong> Lumbalgias, tendinitis, síndrome del túnel carpiano, lesiones de hombros y cuello.</p>',

        '3.4': '<h3>Fatiga, sueño y aptitud para conducir</h3><p>La fatiga es uno de los principales factores de riesgo en la conducción profesional. Reduce los reflejos, la atención y la capacidad de decisión.</p><p><strong>Causas de la fatiga:</strong></p><ul><li>Falta de sueño o sueño de mala calidad</li><li>Jornadas laborales prolongadas</li><li>Conducción nocturna</li><li>Monotonía de la ruta</li><li>Trastornos del sueño (apnea, insomnio)</li><li>Consumo de alcohol, drogas o medicamentos sedantes</li><li>Deshidratación y mala alimentación</li></ul><p><strong>Síntomas de alerta:</strong></p><ul><li>Bostezos frecuentes</li><li>Picor de ojos, visión borrosa</li><li>Dificultad para mantener la cabeza erguida</li><li>Lapsos de memoria (no recordar últimos kilómetros)</li><li>Irritabilidad y falta de concentración</li><li>Inclinación involuntaria del vehículo</li></ul><p><strong>Medidas preventivas:</strong></p><ul><li>Respetar tiempos de descanso (11 horas diarias, 45 semanales)</li><li>Dormir 7-9 horas antes de un viaje largo</li><li>Evitar comidas copiosas antes de conducir</li><li>Hacer pausas cada 2 horas (técnica 2+2: 2 horas de conducción + 2 minutos de descanso activo)</li><li>No consumir alcohol ni drogas</li><li>Consultar al médico si se sospecha de apnea del sueño</li></ul><p><strong>Consecuencias legales:</strong> La fatiga se considera imprudencia en caso de accidente. Las empresas tienen obligación de garantizar descansos adecuados.</p>',

        '3.5': '<h3>Emergencias y primeros auxilios</h3><p>En caso de accidente o emergencia, la actuación rápida y correcta puede salvar vidas.</p><p><strong>Protocolo PAS (Proteger, Avisar, Socorrer):</strong></p><ul><li><strong>P - Proteger:</strong> Señalizar el lugar del accidente (triángulos de emergencia, luces de emergencia). Evitar riesgos adicionales (tráfico, fuego, cables eléctricos).</li><li><strong>A - Avisar:</strong> Llamar al 112 (número europeo de emergencias). Indicar: lugar exacto, número de heridos, tipo de lesiones, riesgos presentes.</li><li><strong>S - Socorrer:</strong> No mover heridos salvo peligro inminente. Priorizar: vía aérea, respiración, circulación (RCP si es necesario).</li></ul><p><strong>Primeros auxilios básicos:</strong></p><ul><li><strong>RCP:</strong> 30 compresiones torácicas + 2 ventilaciones. Ritmo: 100-120 compresiones/minuto. Profundidad: 5-6 cm.</li><li><strong>Hemorragias:</strong> Presión directa sobre la herida. No retirar objetos clavados.</li><li><strong>Quemaduras:</strong> Enfriar con agua fría 10-20 minutos. No aplicar cremas.</li><li><strong>Fracturas:</strong> Inmovilizar sin intentar recolocar. No mover a la víctima.</li><li><strong>Desmayo:</strong> Tumbar a la persona, elevar piernas, aflojar ropa ajustada.</li></ul><p><strong>Cinturón de seguridad:</strong> Reduce un 50% el riesgo de muerte en accidente. Uso obligatorio en todos los ocupantes.</p><p><strong>Triángulos de emergencia:</strong> Colocar a 50 metros del vehículo (100 m en autovía), visibles desde lejos.</p>',

        '3.6': '<h3>Atención al cliente e imagen de la empresa</h3><p>El conductor es la cara visible de la empresa de transporte. Su comportamiento afecta directamente a la imagen corporativa.</p><p><strong>Habilidades de atención al cliente:</strong></p><ul><li><strong>Comunicación efectiva:</strong> Escuchar activamente, responder con claridad y cortesía.</li><li><strong>Puntualidad:</strong> Llegar a tiempo es fundamental en el transporte de mercancías.</li><li><strong>Profesionalismo:</strong> Vestimenta adecuada, trato respetuoso, conocimiento del servicio.</li><li><strong>Gestión de quejas:</strong> Mantener la calma, ofrecer soluciones, no tomar personal las críticas.</li><li><strong>Trato con destinatarios:</strong> Verificar identidad, entregar documentación, ser amable.</li></ul><p><strong>Imagen de la empresa:</strong></p><ul><li>El conductor representa a la empresa en cada entrega</li><li>Vehículo limpio y en buen estado</li><li>Cumplimiento de normas de tráfico y seguridad</li><li>Puntualidad en entregas y recogidas</li><li>Trato cordial con clientes y otros conductores</li></ul><p><strong>Comunicación con la base:</strong></p><ul><li>Reportar incidencias (retrasos, averías, accidentes)</li><li>Confirmar entregas y recogidas</li><li>Informar cambios de ruta o disponibilidad</li><li>Mantener teléfono operativo y disponible</li></ul><p><strong>Manejo de conflictos:</strong></p><ul><li>Evitar confrontaciones directas</li><li>Buscar mediación si es necesario</li><li>Documentar incidentes para la empresa</li></ul>',

        '3.7': '<h3>Mercado del transporte de mercancías</h3><p>El mercado del transporte de mercancías por carretera es un sector estratégico de la economía española y europea.</p><p><strong>Características del sector:</strong></p><ul><li>Mercado atomizado: gran número de pequeñas empresas y autónomos</li><li>Alta competencia en precios</li><li>Demanda estacional (campaña navideña, verano)</li><li>Influencia del precio del combustible en los costes</li></ul><p><strong>Tipos de transporte:</strong></p><ul><li><strong>Transporte nacional:</strong> Dentro del territorio español. Requiere autorización de transporte público de mercancías.</li><li><strong>Transporte internacional:</strong> Entre países. Requiere autorización comunitaria o bilateral según destino.</li><li><strong>Transporte combinado:</strong> Carretera + ferrocarril, carretera + marítimo. Promovido por la UE por sostenibilidad.</li><li><strong>Transporte urgente:</strong> Entregas en 24-48 horas. Mayor coste pero creciente demanda.</li></ul><p><strong>Contratación:</strong></p><ul><li>Contrato de transporte: puede ser de carga completa (FCL) o carga fraccionada (LCL)</li><li>Transitarios: intermediarios que organizan el transporte</li><li>Operadores logísticos: gestionan toda la cadena de suministro</li><li>Plataformas digitales: conectan cargadores y transportistas directamente</li></ul><p><strong>Tendencias del sector:</strong></p><ul><li>Digitalización (TMS, GPS, telemetría)</li><li>Sostenibilidad (vehículos eléctricos, combustibles alternativos)</li><li>Automatización (conducción autónoma, drones de reparto)</li><li>E-commerce: crecimiento del transporte de última milla</li></ul>',

        '3.8': '<h3>Prevención de riesgos laborales y protección ambiental</h3><p>El transporte de mercancías conlleva riesgos laborales específicos que deben prevenirse mediante formación y medidas de seguridad.</p><p><strong>Riesgos laborales principales:</strong></p><ul><li><strong>Accidentes de tráfico:</strong> Principal causa de muerte laboral en el sector. Prevención: conducción eficiente, descansos, mantenimiento del vehículo.</li><li><strong>Caídas:</strong> Al subir/bajar del vehículo, durante carga/descarga. Prevención: escaleras antideslizantes, calzado adecuado, sujeción.</li><li><strong>Golpes y atrapamientos:</strong> Durante maniobras de carga. Prevención: señalización, coordinación con operarios, formación.</li><li><strong>Lesiones musculoesqueléticas:</strong> Por manipulación manual de cargas. Prevención: ayudas mecánicas, técnicas correctas, pausas.</li><li><strong>Exposición a sustancias peligrosas:</strong> Mercancías ADR. Prevención: formación ADR, EPIs, plan de emergencia.</li><li><strong>Estrés laboral:</strong> Presión por plazos, tráfico, clientes. Prevención: gestión del tiempo, apoyo psicológico.</li></ul><p><strong>Equipo de protección individual (EPIs):</strong></p><ul><li>Calzado de seguridad (puntera reforzada)</li><li>Chaleco reflectante (obligatorio en carretera)</li><li>Guantes de protección (carga, frío, sustancias)</li><li>Gafas de seguridad (manipulación de productos químicos)</li><li>Arnés y líneas de vida (trabajo en altura)</li></ul><p><strong>Protección ambiental:</strong></p><ul><li>Reduce emisiones: conduce eficiente, mantenimiento del vehículo</li><li>Gestión de residuos: reciclaje, recogida selectiva</li><li>Prevención de derrames: kit de emergencia, formación</li><li>Uso racional de recursos: agua, energía, materiales</li></ul><p><strong>Marco legal:</strong></p><ul><li>Ley 31/1995: Prevención de Riesgos Laborales</li><li>RD 1215/1997: Equipos de trabajo y EPIs</li><li>Reglamento ADR: Seguridad en transporte de mercancías peligrosas</li></ul>',

        'M1': '<h3>ADR: Disposiciones generales y clasificación</h3><p>El ADR (Acuerdo Europeo sobre Transporte Internacional de Mercancías Peligrosas por Carretera) regula el transporte de mercancías peligrosas.</p><p><strong>Clasificación de mercancías peligrosas (9 clases):</strong></p><ul><li><strong>Clase 1:</strong> Explosivos (1.1 a 1.6 según riesgo y sensibilidad)</li><li><strong>Clase 2:</strong> Gases (2.1 inflamables, 2.2 no inflamables no tóxicos, 2.3 tóxicos)</li><li><strong>Clase 3:</strong> Líquidos inflamables (punto de inflamación ≤ 60°C)</li><li><strong>Clase 4:</strong> Sólidos inflamables, sustancias comburentes y explosivas desensibilizadas (4.1 sólidos inflamables, 4.2 combustión espontánea, 4.3 emisión de gases inflamables)</li><li><strong>Clase 5:</strong> Sustancias comburentes (5.1) y peróxidos orgánicos (5.2)</li><li><strong>Clase 6:</strong> Sustancias tóxicas (6.1) e infecciosas (6.2)</li><li><strong>Clase 7:</strong> Materiales radiactivos</li><li><strong>Clase 8:</strong> Sustancias corrosivas</li><li><strong>Clase 9:</strong> Sustancias y objetos peligrosos varios (incluye baterías de litio)</li></ul><p><strong>Embalajes:</strong> Deben cumplir con las instrucciones de embalaje P001, IBC y LP01. Los embalajes deben ser aprobados y marcados con el código de clasificación.</p><p><strong>Documentación ADR:</strong> Carta de porte, instrucciones escritas, certificado de aprobación del vehículo, certificado de formación del conductor, documentos de identificación de mercancías peligrosas.</p>',

        'M2': '<h3>ADR: Disposiciones generales (continuación)</h3><p>El ADR establece obligaciones específicas para todos los intervinientes en el transporte de mercancías peligrosas.</p><p><strong>Obligaciones de los intervinientes:</strong></p><ul><li><strong>Cargador:</strong> Clasificar, embalar, etiquetar y documentar correctamente la mercancía. Proveer información de seguridad.</li><li><strong>Porteador:</strong> Verificar documentación, equipamiento del vehículo y formación del conductor. No aceptar mercancías mal declaradas.</li><li><strong>Destinatario:</strong> Recibir sin demora injustificada, verificar estado de la mercancía.</li><li><strong>Operador de embalajes:</strong> Fabricar y probar embalajes según normas ADR.</li><li><strong>Expedidor:</strong> Preparar la mercancía para el transporte.</li></ul><p><strong>Vehículos ADR:</strong></p><ul><li><strong>Tipo EX/II:</strong> Transporte de explosivos (clase 1)</li><li><strong>Tipo EX/III:</strong> Transporte de explosivos con mayor riesgo</li><li><strong>Tipo FL:</strong> Cisternas para líquidos inflamables (clase 3) y gases inflamables (clase 2)</li><li><strong>Tipo AT:</strong> Cisternas para mercancías peligrosas generales</li><li><strong>Tipo MEMU:</strong> Unidad móvil de emergencia</li></ul><p><strong>Equipamiento del vehículo:</strong></p><ul><li>Extintores (según tipo de mercancía)</li><li>Calzos de rueda</li><li>Chaleco reflectante</li><li>Lámpara de mano (exenta de chispa)</li><li>Par de guantes de protección</li><li>Protección ocular</li><li>Kit de derrames (para cisternas)</li></ul>',

        'M3': '<h3>ADR: Documentación y operaciones</h3><p>La documentación es esencial en el transporte de mercancías peligrosas para garantizar la seguridad y trazabilidad.</p><p><strong>Documentos obligatorios:</strong></p><ul><li><strong>Documento de transporte:</strong> Incluye: ONU, clase ADR, grupo de embalaje, cantidad, tipo de embalaje, puntos de carga y entrega, nombre del expedidor y destinatario.</li><li><strong>Instrucciones escritas:</strong> Proporcionadas por el cargador al conductor. Incluyen medidas de emergencia, EPIs y acciones a seguir en caso de incidente.</li><li><strong>Certificado de aprobación del vehículo:</strong> Para vehículos ADR (cisternas, vehículos que transportan explosivos o materias radiactivas).</li><li><strong>Certificado de formación del conductor:</strong> Obligatorio para transporte de mercancías peligrosas (básico, cisternas, explosivos, radiactivos).</li></ul><p><strong>Operaciones de carga y descarga:</strong></p><ul><li>Verificar documentación antes de cargar</li><li>Comprobar estado de embalajes y etiquetas</li><li>Respetar incompatibilidades de carga (no mezclar clases incompatibles)</li><li>Sujetar adecuadamente la mercancía</li><li>Verificar precintos y cerrar correctamente el vehículo</li></ul><p><strong>Emergencias ADR:</strong></p><ul><li>Notificar a servicios de emergencia (112)</li><li>Usar instrucciones escritas como guía</li><li>Contener derrames si es seguro hacerlo</li><li>Alejar personas del área de riesgo</li><li>No fumar ni usar llamas abiertas</li></ul>',

        'M4': '<h3>ADR: Equipos y protección</h3><p>El ADR exige equipamiento específico para la protección del conductor, del vehículo y del medio ambiente.</p><p><strong>Equipo de protección individual (EPIs):</strong></p><ul><li><strong>Chaleco reflectante:</strong> Visibilidad en caso de avería o emergencia.</li><li><strong>Guantes de protección:</strong> Resistentes a productos químicos según tipo de mercancía.</li><li><strong>Gafas de seguridad:</strong> Protección ocular contra salpicaduras.</li><li><strong>Calzado de seguridad:</strong> Puntera reforzada, suela antideslizante.</li><li><strong>Protección respiratoria:</strong> Mascarillas con filtros específicos para gases tóxicos.</li><li><strong>Traje de protección:</strong> Para incidentes con mercancías corrosivas o tóxicas.</li></ul><p><strong>Equipamiento del vehículo:</strong></p><ul><li><strong>Extintores:</strong> Capacidad según tipo de mercancía (mínimo 2 kg para vehículos pequeños, hasta 12 kg para grandes). Polvo ABC o CO2 según riesgo.</li><li><strong>Calzos de rueda:</strong> Para inmovilizar el vehículo durante carga/descarga.</li><li><strong>Lámpara de mano:</strong> Exenta de chispas (antideflagrante) para uso en zonas con atmósferas explosivas.</li><li><strong>Señales de advertencia:</strong> Paneles naranja, etiquetas de peligro, banderolas.</li><li><strong>Kit de derrames:</strong> Absorbentes, palas anti chispas, contenedores herméticos.</li><li><strong>Arnés de seguridad:</strong> Para trabajos en altura en cisternas.</li></ul><p><strong>Mantenimiento:</strong> Revisar periódicamente todos los equipos. Sustituir los caducados o deteriorados. Documentar revisiones.</p>',

        'M5': '<h3>ADR: Cisternas y contenedores</h3><p>Las cisternas son vehículos especializados para el transporte de líquidos, gases y sólidos pulverulentos a granel.</p><p><strong>Tipos de cisternas:</strong></p><ul><li><strong>Cisternas fijas:</strong> Depósito integrado en el chasis del vehículo. Para líquidos (clase 3), gases (clase 2), ácidos (clase 8).</li><li><strong>Cisternas desmontables:</strong> Depósito que se puede desmontar del vehículo. Para transporte multimodal.</li><li><strong>Contenedores cisterna:</strong> Para transporte combinado (carretera, tren, barco). Norma ISO.</li><li><strong>Vehículos batería:</strong> Varios depósitos en un mismo vehículo para diferentes mercancías.</li></ul><p><strong>Características técnicas:</strong></p><ul><li><strong>Paredes:</strong> Deben resistir la presión y corrosión del producto. Materiales: acero inoxidable, aluminio, plásticos reforzados.</li><li><strong>Válvulas:</strong> De sobrepresión, de fondo, de respiración. Deben operar correctamente.</li><li><strong>Compuertas:</strong> Cierre hermético, fácil acceso para limpieza e inspección.</li><li><strong>Protección térmica:</strong> Para líquidos inflamables (clase 3) que requieren aislamiento.</li></ul><p><strong>Operaciones:</strong></p><ul><li><strong>Conectar a tierra:</strong> Evitar electricidad estática antes de cargar/descargar líquidos inflamables.</li><li><strong>Verificar limpieza:</strong> Entre cargas de diferentes productos, especialmente alimentarios.</li><li><strong>Control de sobrellenado:</strong> No exceder el 95-97% de capacidad para permitir expansión térmica.</li><li><strong>Señalización:</strong> Paneles naranja con número ONU y Kemler.</li></ul>',

        'M6': '<h3>ADR: Etiquetado y señalización</h3><p>El etiquetado y la señalización son fundamentales para identificar peligros y permitir una respuesta adecuada en emergencias.</p><p><strong>Etiquetas de peligro (9 clases ADR):</strong></p><ul><li><strong>1.1-1.6:</strong> Explosivos (fondo naranja, explosión negra)</li><li><strong>2.1:</strong> Gas inflamable (fondo rojo, llama negra)</li><li><strong>2.2:</strong> Gas no inflamable no tóxico (fondo verde, botella negra)</li><li><strong>2.3:</strong> Gas tóxico (fondo blanco, calavera negra)</li><li><strong>3:</strong> Líquido inflamable (fondo rojo, llama negra)</li><li><strong>4.1:</strong> Sólido inflamable (fondo rojo y blanco, llama negra)</li><li><strong>4.2:</strong> Combustión espontánea (fondo blanco y rojo, llama negra)</li><li><strong>4.3:</strong> Emite gases inflamables (fondo azul, llama negra)</li><li><strong>5.1:</strong> Comburente (fondo amarillo, círculo y llama)</li><li><strong>5.2:</strong> Peróxido orgánico (fondo amarillo y rojo)</li><li><strong>6.1:</strong> Tóxico (fondo blanco, calavera)</li><li><strong>6.2:</strong> Infeccioso (fondo blanco, símbolo biológico)</li><li><strong>7:</strong> Radiactivo (fondo amarillo, trébol)</li><li><strong>8:</strong> Corrosivo (fondo blanco y negro, corrosión)</li><li><strong>9:</strong> Peligros varios (fondo blanco y negro, rayas verticales)</li></ul><p><strong>Panel naranja:</strong></p><ul><li>Parte superior: número Kemler (peligro)</li><li>Parte inferior: número ONU (materia)</li><li>Obligatorio en todos los vehículos ADR</li><li>Fondo naranja reflectante, caracteres negros</li></ul><p><strong>Banderolas:</strong> Rojas y blancas en la parte trasera para señalar peligro. Paneles frontales para líquidos inflamables.</p>',

        'M9': '<h3>ADR: Formación y seguridad</h3><p>La formación específica es requisito indispensable para el transporte de mercancías peligrosas.</p><p><strong>Tipos de formación ADR:</strong></p><ul><li><strong>Formación básica:</strong> Conocimientos generales sobre mercancías peligrosas, clasificación, embalajes, etiquetado, documentación y medidas de emergencia.</li><li><strong>Formación en cisternas:</strong> Adicional a la básica. Específica para transporte en cisternas (fijas, desmontables, baterías).</li><li><strong>Formación en explosivos (clase 1):</strong> Para transporte de explosivos y objetos explosivos.</li><li><strong>Formación en radiactivos (clase 7):</strong> Para transporte de materiales radiactivos.</li></ul><p><strong>Validez y renovación:</strong></p><ul><li>Certificado ADR: 5 años de validez</li><li>Renovación: curso de reciclaje (mínimo 2 días) + examen</li><li>Debe llevarse siempre durante el transporte</li></ul><p><strong>Contenido de la formación básica:</strong></p><ul><li>Clasificación de mercancías peligrosas (9 clases)</li><li>Uso de EPIs y equipamiento de seguridad</li><li>Lectura de etiquetas y paneles</li><li>Documentación ADR</li><li>Actuación en emergencias</li><li>Medidas de protección ambiental</li></ul><p><strong>Seguridad en el transporte ADR:</strong></p><ul><li>Planificar rutas evitando zonas pobladas cuando sea posible</li><li>No transportar con público cerca durante carga/descarga</li><li>Estacionar en lugares seguros, vigilados</li><li>No dejar vehículo desatendido con mercancías peligrosas</li><li>Reportar inmediatamente cualquier incidente</li></ul>',

        'V1': '<h3>Accesibilidad: Convención sobre derechos de personas con discapacidad</h3><p>La Convención de las Naciones Unidas sobre los Derechos de las Personas con Discapacidad (2006) establece el marco legal para la accesibilidad universal.</p><p><strong>Principios fundamentales:</strong></p><ul><li><strong>Accesibilidad universal:</strong> Diseño de productos, entornos, programas y servicios para uso de todas las personas, incluidas aquellas con discapacidad.</li><li><strong>Diseño universal:</strong> No requiere adaptación ni diseño especializado. Beneficia a todos (ej: rampas, ascensores, señalización clara).</li><li><strong>Ajustes razonables:</strong> Modificaciones necesarias y adecuadas que no impongan carga desproporcionada, para garantizar derechos.</li></ul><p><strong>Ámbitos de aplicación:</strong></p><ul><li>Edificación y urbanismo</li><li>Transporte (público y privado)</li><li>Telecomunicaciones y sociedad de la información</li><li>Productos y servicios</li><li>Empleo y ocupación</li></ul><p><strong>En el transporte de mercancías:</strong> Aunque el transporte de mercancías no transporta personas directamente, la accesibilidad aplica en:</p><ul><li>Centros de carga y descarga accesibles</li><li>Información accesible para clientes con discapacidad</li><li>Vehículos adaptados para conductores con discapacidad</li><li>Formación del personal en atención a personas con discapacidad</li></ul>',

        'V2': '<h3>Accesibilidad: Normativa de accesibilidad</h3><p>La normativa de accesibilidad garantiza el derecho de todas las personas a utilizar servicios de transporte en igualdad de condiciones.</p><p><strong>Marco legal español:</strong></p><ul><li><strong>Ley 51/2003:</strong> Igualdad de oportunidades, no discriminación y accesibilidad universal de las personas con discapacidad.</li><li><strong>Real Decreto Legislativo 1/2013:</strong> Ley General de derechos de las personas con discapacidad y de su inclusión social.</li><li><strong>Real Decreto 173/2010:</strong> Modifica normas de accesibilidad para transportes.</li><li><strong>Orden VIV/561/2010:</strong> Documento técnico de condiciones básicas de accesibilidad en espacios públicos urbanizados.</li><li><strong>CTE DB-SUA:</strong> Documento Básico Seguridad de Utilización y Accesibilidad del Código Técnico de la Edificación.</li></ul><p><strong>Accesibilidad en el transporte:</strong></p><ul><li><strong>Reglamento (UE) 1300/2014:</strong> Requisitos técnicos de accesibilidad para personas de movilidad reducida en el transporte ferroviario.</li><li><strong>Reglamento (UE) 181/2011:</strong> Derechos de los viajeros de autobús y autocar. Incluye accesibilidad para personas con discapacidad.</li><li><strong>Reglamento (CE) 1107/2006:</strong> Derechos de personas con discapacidad y movilidad reducida en transporte aéreo.</li><li><strong>Reglamento (UE) 1177/2010:</strong> Derechos de pasajeros al viajar por mar o vías navegables.</li></ul><p><strong>Adaptaciones razonables:</strong></p><ul><li>Plataformas elevadoras en autobuses</li><li>Espacios reservados para sillas de ruedas</li><li>Información sonora y visual</li><li>Personal de asistencia en estaciones</li><li>Señalización táctil y braille</li></ul>',

        'V3': '<h3>Accesibilidad: Transporte adaptado</h3><p>El transporte adaptado permite a personas con movilidad reducida acceder al transporte público y privado en igualdad de condiciones.</p><p><strong>Tipos de adaptaciones:</strong></p><ul><li><strong>Vehículos accesibles:</strong> Rampas o plataformas elevadoras, espacios para sillas de ruedas, puertas amplias, asientos preferentes.</li><li><strong>Estaciones y paradas:</strong> Andenes a nivel, rampas, ascensores, información sonora y visual, suelo podotáctil.</li><li><strong>Información accesible:</strong> Paneles con letras grandes y contrastadas, megafonía, apps con lectores de pantalla, information en braille.</li></ul><p><strong>Transporte a demanda:</strong></p><ul><li>Servicio de transporte puerta a puerta para personas con movilidad reducida severa</li><li>Reserva previa obligatoria</li><li>Vehículos adaptados (ambulancias, minivans con rampa)</li><li>Personal formado en atención a personas con discapacidad</li></ul><p><strong>Turismo accesible:</strong></p><ul><li>Alojamiento accesible (habitaciones adaptadas, baños accesibles)</li><li>Rutas y actividades adaptadas</li><li>Información sobre accesibilidad en destinos</li><li>Asistencia en aeropuertos y estaciones</li></ul><p><strong>Tecnologías de apoyo:</strong></p><ul><li>Aplicaciones móviles para planificar rutas accesibles</li><li>GPS con información de accesibilidad</li><li>Señalización digital con información en tiempo real</li><li>Sistemas de ayuda a la audición (bucles magnéticos)</li></ul><p><strong>Normativa aplicable:</strong></p><ul><li>Reglamento (UE) 181/2011: Derechos de viajeros de autobús</li><li>RD 1544/2007: Condiciones de accesibilidad en transportes</li><li>Ley 8/2013: Rehabilitación, regeneración y renovación urbanas</li></ul>',

        'V6': '<h3>Accesibilidad: Atención a personas con movilidad reducida</h3><p>La atención adecuada a personas con movilidad reducida requiere formación específica y sensibilidad.</p><p><strong>Tipos de discapacidades que afectan la movilidad:</strong></p><ul><li><strong>Física:</strong> Lesiones medulares, amputaciones, parálisis cerebral, artritis severa.</li><li><strong>Sensorial:</strong> Discapacidad visual (ceguera, baja visión), auditiva (sordera, hipoacusia).</li><li><strong>Intelectual:</strong> Síndrome de Down, trastornos del espectro autista, deterioro cognitivo.</li><li><strong>Orgánica:</strong> Enfermedades cardíacas, respiratorias, que limitan la movilidad.</li></ul><p><strong>Atención en el transporte:</strong></p><ul><li><strong>Comunicación:</strong> Hablar directamente a la persona, no al acompañante. Usar lenguaje sencillo. Preguntar antes de ayudar.</li><li><strong>Ayuda física:</strong> Preguntar siempre antes de tocar o ayudar. No mover sillas de ruedas sin permiso. Usar técnicas seguras de transferencia.</li><li><strong>Información:</strong> Proporcionar información clara y concisa. Usar apoyos visuales si es necesario. Confirmar comprensión.</li><li><strong>Tiempo:</strong> No apresurar. Dar tiempo para responder y moverse. Ser paciente y empático.</li></ul><p><strong>Asistencia en estaciones:</strong></p><ul><li>Punto de encuentro accesible y señalizado</li><li>Personal formado y disponible</li><li>Ayuda con equipaje</li><li>Acceso prioritario cuando sea necesario</li><li>Información en formatos accesibles</li></ul><p><strong>Protocolo de emergencia:</strong></p><ul><li>Plan de evacuación específico para personas con movilidad reducida</li><li>Personal asignado para asistencia en emergencias</li><li>Equipos de rescate accesibles</li><li>Prácticas y simulacros periódicos</li></ul>',

        'V7': '<h3>Accesibilidad: Seguridad en el transporte</h3><p>La seguridad de las personas con discapacidad en el transporte requiere medidas específicas de prevención y protección.</p><p><strong>Riesgos específicos:</strong></p><ul><li><strong>Caídas:</strong> Desniveles, escaleras, rampas mal diseñadas, superficies resbaladizas.</li><li><strong>Golpes:</strong> Elementos sobresalientes, puertas, mobiliario mal colocado.</li><li><strong>Atrapamientos:</strong> Puertas de vehículos, escaleras mecánicas, torniquetes.</li><li><strong>Falta de información:</strong> Señalización inadecuada para personas con discapacidad visual o auditiva.</li><li><strong>Evacuación:</strong> Dificultad para evacuar en emergencias.</li></ul><p><strong>Medidas de seguridad:</strong></p><ul><li><strong>Diseño universal:</strong> Rampas con pendiente máxima 6-8%, pasamanos a doble altura, superficies antideslizantes.</li><li><strong>Señalización accesible:</strong> Contraste de colores, braille, señales acústicas, pictogramas claros.</li><li><strong>Iluminación:</strong> Uniforme, sin deslumbramientos, suficiente para leer señales.</li><li><strong>Espacios libres:</strong> Pasillos anchos, zonas de giro amplias para sillas de ruedas.</li></ul><p><strong>Seguridad en vehículos:</strong></p><ul><li><strong>Acceso:</strong> Rampas o plataformas con sistema antideslizante.</li><li><strong>Cinturones de seguridad:</strong> Adaptados para personas en silla de ruedas.</li><li><strong>Sujeción de sillas de ruedas:</strong> Sistemas de anclaje homologados.</li><li><strong>Salida de emergencia:</strong> Alternativas accesibles.</li><li><strong>Comunicación:</strong> Sistema de llamada de emergencia accesible.</li></ul><p><strong>Personal de seguridad:</strong></p><ul><li>Formación en atención a personas con discapacidad</li><li>Protocolos de evacuación específicos</li><li>Conocimiento de EPIs para asistencia</li><li>Prácticas y simulacros periódicos</li></ul>',

        'V8': '<h3>Accesibilidad: Casos prácticos</h3><p>Aplicación práctica de los principios de accesibilidad en situaciones reales del transporte.</p><p><strong>Caso 1: Viajero con silla de ruedas en autobús urbano</strong></p><ul><li><strong>Situación:</strong> Usuario en silla de ruedas necesita tomar el autobús urbano.</li><li><strong>Acciones:</strong> El conductor debe activar la rampa, asegurar la silla de ruedas en el espacio reservado, verificar que el cinturón esté abrochado.</li><li><strong>Error común:</strong> No esperar a que el usuario esté asegurado antes de arrancar.</li><li><strong>Buenas prácticas:</strong> Anunciar la parada con antelación, dar tiempo para la maniobra.</li></ul><p><strong>Caso 2: Persona con discapacidad visual en estación de tren</strong></p><ul><li><strong>Situación:</strong> Usuario con bastón blanco necesita información sobre su tren.</li><li><strong>Acciones:</strong> Información sonora en andén, suelo podotáctil, personal de asistencia.</li><li><strong>Error común:</strong> Información solo visual, sin alternativa sonora.</li><li><strong>Buenas prácticas:</strong> Anuncio de llegadas/salidas por megafonía, app con información accesible.</li></ul><p><strong>Caso 3: Persona mayor con movilidad reducida en aeropuerto</strong></p><ul><li><strong>Situación:</strong> Pasajero mayor necesita asistencia para facturar y embarquar.</li><li><strong>Acciones:</strong> Servicio de asistencia previamente solicitado, silla de ruedas, acompañamiento hasta puerta de embarque.</li><li><strong>Error común:</strong> No coordinar la asistencia entre aerolínea y aeropuerto.</li><li><strong>Buenas prácticas:</strong> Punto de encuentro accesible, personal formado, información clara sobre el proceso.</li></ul><p><strong>Caso 4: Sordera en transporte público</strong></p><ul><li><strong>Situación:</strong> Usuario sordo necesita información de seguridad.</li><li><strong>Acciones:</strong> Información visual (pantallas), señales luminosas de emergencia, texto en lugar de solo audio.</li><li><strong>Error común:</strong> Información solo auditiva sin alternativa visual.</li><li><strong>Buenas prácticas:</strong> Subtítulos en videos de seguridad, señales visuales de emergencia.</li></ul><p><strong>Caso 5: Movilidad reducida temporal (escayola, lesión)</strong></p><ul><li><strong>Situación:</strong> Pasajero con pierna escayolada no puede subir escaleras del autobús.</li><li><strong>Acciones:</strong> Uso de rampa o plataforma, ayuda del conductor si es necesario.</li><li><strong>Error común:</strong> No tener rampa operativa.</li><li><strong>Buenas prácticas:</strong> Verificar rampa antes del servicio, mantener buena comunicación.</li></ul>',

        'Observatorio': '<h3>Observatorio de Costes del Transporte de Mercancías por Carretera</h3><p>El Observatorio de Costes es publicado por el Ministerio de Transportes y Movilidad Sostenible y analiza los costes de explotación del transporte de mercancías por carretera.</p><p><strong>Costes por tipo de vehículo (julio 2026):</strong></p><ul><li>Vehículo articulado carga general: 170.875,68 EUR/año</li><li>Vehículo frigorífico articulado: 185.631,04 EUR/año</li><li>Vehículo frigorífico internacional: 259.894,43 EUR/año</li><li>Furgoneta: 62.541,41 EUR/año</li><li>Vehículo cisterna (químicos): 189.406,22 EUR/año</li><li>Vehículo cisterna (GLP): 184.307,26 EUR/año</li><li>Vehículo cisterna (alimentación): 191.789,62 EUR/año</li><li>Vehículo cisterna (pulverulentos): 196.366,21 EUR/año</li><li>Portavehículos industriales: 211.068,75 EUR/año</li></ul><p><strong>Estructura de costes (articulado carga general):</strong></p><ul><li>Combustible: 31,7%</li><li>Personal de conducción: 21,9%</li><li>Amortización del vehículo: 10,6%</li><li>Dietas: 10,4%</li><li>Costes indirectos: 6,1%</li><li>Neumáticos: 4,1%</li><li>Seguros: 5,1%</li></ul><p><strong>Paralización (Art. 22 Ley 15/2009):</strong></p><ul><li>Espera > 1 hora: indemnización = IPREM/día × 2 por hora (máx. 10h/día)</li><li>Segundo día: +25% sobre primer día</li><li>Tercer día y siguientes: +50% sobre primer día</li></ul><p><strong>Morosidad (Ley 3/2004):</strong></p><ul><li>Plazo de pago: 30 días naturales (por defecto)</li><li>Máximo pactable: 60 días naturales</li><li>Interés de demora: tipo BCE + 8 puntos</li><li>Indemnización por costes de cobro: 40 EUR fijos</li><li>Plazo de pago transporte (Ley 15/2009, art. 41): 30 días desde factura</li></ul>'
    },

    init() {
        this.buildChapterIndex();
        this.renderChapterIndex();
        this.updateSelectedCount();
        this.renderTemario('todos');
        this.setupEventListeners();
    },

    buildChapterIndex() {
        for (const [sectionId, section] of Object.entries(CAP_TEMARIO)) {
            if (section.preguntas && section.preguntas.length > 0 && !section.capitulos) {
                const chapters = {};
                for (const q of section.preguntas) {
                    const chapterKey = q.capitulo || 'General';
                    if (!chapters[chapterKey]) {
                        chapters[chapterKey] = {
                            id: chapterKey,
                            nombre: q.capituloNombre || `Capítulo ${chapterKey}`,
                            descripcion: '',
                            preguntas: []
                        };
                    }
                    chapters[chapterKey].preguntas.push(q);
                }
                section.capitulos = chapters;
            }
        }
    },

    filterChapters(tipo) {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        if (event && event.target) event.target.classList.add('active');
        this.renderTemario(tipo);
    },

    renderTemario(tipo = 'todos') {
        const container = document.getElementById('chapters-container');
        if (!container) return;
        container.innerHTML = '';

        for (const [sectionId, section] of Object.entries(CAP_TEMARIO)) {
            if (tipo !== 'todos' && section.tipo !== tipo) continue;

            const sectionType = section.tipo === 'comun' ? 'Parte Común' : 'Específico Mercancías';
            const totalQuestions = section.preguntas ? section.preguntas.length : 0;

            const sectionTitle = document.createElement('div');
            sectionTitle.style.cssText = 'grid-column: 1 / -1; margin-bottom: 0.5rem;';
            sectionTitle.innerHTML = `
                <h3 style="font-size: 1.1rem; color: var(--primary-dark); padding: 0.5rem 0; border-bottom: 2px solid var(--primary); margin-bottom: 0.75rem;">
                    ${sectionType} — ${section.nombre} <span style="font-size: 0.85rem; color: var(--gray); font-weight: 400;">(${totalQuestions} preguntas)</span>
                </h3>
            `;
            container.appendChild(sectionTitle);

            const chapters = section.capitulos || {};
            const chapterKeys = Object.keys(chapters).sort();

            if (chapterKeys.length === 0) {
                const card = this.createTemarioCard(sectionId, section, section.tipo, sectionType);
                container.appendChild(card);
            } else {
                for (const chapterKey of chapterKeys) {
                    const chapter = chapters[chapterKey];
                    const card = this.createTemarioCard(chapterKey, chapter, section.tipo, sectionType);
                    container.appendChild(card);
                }
            }
        }
    },

    createTemarioCard(chapterId, chapter, tipo, sectionType) {
        const questionCount = chapter.preguntas ? chapter.preguntas.length : 0;
        const card = document.createElement('div');
        card.className = 'chapter-card';
        card.innerHTML = `
            <h4>${chapterId} — ${chapter.nombre}</h4>
            <p>${chapter.descripcion || 'Haz clic para ver la teoría de este capítulo.'}</p>
            <div class="chapter-meta">
                <span>${questionCount} preguntas</span>
                <span class="chapter-type ${tipo}">${sectionType}</span>
            </div>
        `;
        card.style.cursor = 'pointer';
        card.onclick = () => this.showTeoria(chapterId, chapter.nombre);
        return card;
    },

    showTeoria(chapterId, chapterName) {
        const title = document.getElementById('teoria-title');
        const content = document.getElementById('teoria-content');
        if (!title || !content) return;

        title.textContent = `${chapterId} — ${chapterName}`;

        const teoria = this.teoria[chapterId] || this.generateTeoriaFromQuestions(chapterId);
        content.innerHTML = teoria;

        document.getElementById('teoria-modal').style.display = 'flex';
        this.activeModal = 'teoria';
    },

    closeTeoria() {
        document.getElementById('teoria-modal').style.display = 'none';
        this.activeModal = null;
    },

    generateTeoriaFromQuestions(chapterId) {
        let chapter = null;
        for (const section of Object.values(CAP_TEMARIO)) {
            if (section.id === chapterId) {
                chapter = section;
                break;
            }
            if (section.capitulos && section.capitulos[chapterId]) {
                chapter = section.capitulos[chapterId];
                break;
            }
        }
        if (!chapter || !chapter.preguntas) return '<p>Contenido teórico no disponible.</p>';

        const questions = chapter.preguntas.slice(0, 5);
        let html = '<p style="color: var(--gray); margin-bottom: 1rem;">Resumen de conceptos clave basado en las preguntas del banco:</p><ul style="padding-left: 1.5rem;">';
        for (const q of questions) {
            const correctOption = q.opciones[q.correcta] || '';
            html += `<li style="margin-bottom: 0.75rem;"><strong>${q.texto.substring(0, 120)}...</strong>`;
            if (q.norma) {
                html += `<br><span style="font-size: 0.85rem; color: var(--gray);">Normativa: ${q.norma}</span>`;
            }
            html += `</li>`;
        }
        html += '</ul>';
        return html;
    },

    setupEventListeners() {
        document.getElementById('question-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.closeQuestionModal();
        });
        document.getElementById('results-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.closeResults();
        });
        document.getElementById('teoria-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) this.closeTeoria();
        });
    },

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        const section = document.getElementById(sectionId);
        if (section) {
            section.classList.add('active');
            this.currentSection = sectionId;
        }
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const activeLink = document.querySelector(`a[onclick="app.showSection('${sectionId}')"]`);
        if (activeLink) activeLink.classList.add('active');
    },

    renderChapterIndex() {
        const container = document.getElementById('chapter-list');
        if (!container) return;
        container.innerHTML = '';

        let html = '';
        for (const [sectionId, section] of Object.entries(CAP_TEMARIO)) {
            const sectionType = section.tipo === 'comun' ? 'Común' : 'Específico Mercancías';
            const totalQuestions = section.preguntas ? section.preguntas.length : 0;

            html += `<div class="chapter-section-header">${sectionType} — ${section.nombre} (${totalQuestions} preguntas)</div>`;

            const chapters = section.capitulos || {};
            const chapterKeys = Object.keys(chapters).sort();

            if (chapterKeys.length === 0) {
                html += this.createChapterRow(sectionId, section, this.selectedChapters.has(sectionId));
            } else {
                for (const chapterKey of chapterKeys) {
                    const chapter = chapters[chapterKey];
                    html += this.createChapterRow(chapterKey, chapter, this.selectedChapters.has(chapterKey));
                }
            }
        }
        container.innerHTML = html;

        container.querySelectorAll('.chapter-item').forEach(item => {
            item.addEventListener('change', () => {
                const chapterId = item.dataset.chapter;
                if (item.querySelector('input').checked) {
                    this.selectedChapters.add(chapterId);
                } else {
                    this.selectedChapters.delete(chapterId);
                }
                item.classList.toggle('selected', item.querySelector('input').checked);
                this.updateSelectedCount();
            });
        });
    },

    createChapterRow(chapterId, chapter, isSelected) {
        const questionCount = chapter.preguntas ? chapter.preguntas.length : 0;
        return `
            <label class="chapter-item${isSelected ? ' selected' : ''}" data-chapter="${chapterId}">
                <input type="checkbox" ${isSelected ? 'checked' : ''}>
                <span class="chapter-item-label">${chapterId} — ${chapter.nombre}</span>
                <span class="chapter-item-count">${questionCount} preg.</span>
                <span class="chapter-item-type ${chapter.tipo}">${chapter.tipo === 'comun' ? 'Común' : 'Espec.'}</span>
            </label>
        `;
    },

    updateSelectedCount() {
        const count = this.selectedChapters.size;
        const el = document.getElementById('selected-count');
        if (el) {
            el.textContent = `${count} ${count === 1 ? 'seleccionado' : 'seleccionados'}`;
            el.style.background = count > 0 ? '#d1fae5' : '#dbeafe';
            el.style.color = count > 0 ? 'var(--secondary)' : 'var(--primary)';
        }
    },

    selectAllChapters() {
        this.collectAllChapterIds();
        this.renderChapterIndex();
        this.updateSelectedCount();
    },

    clearChapters() {
        this.selectedChapters.clear();
        this.renderChapterIndex();
        this.updateSelectedCount();
    },

    collectAllChapterIds() {
        this.selectedChapters.clear();
        for (const section of Object.values(CAP_TEMARIO)) {
            const chapters = section.capitulos || {};
            for (const chapterKey of Object.keys(chapters)) {
                this.selectedChapters.add(chapterKey);
            }
        }
    },

    getAvailableQuestions() {
        const allQuestions = [];
        for (const chapterId of this.selectedChapters) {
            let chapter = null;
            for (const section of Object.values(CAP_TEMARIO)) {
                if (section.id === chapterId) {
                    chapter = section;
                    break;
                }
                if (section.capitulos && section.capitulos[chapterId]) {
                    chapter = section.capitulos[chapterId];
                    break;
                }
            }
            if (!chapter) continue;
            const questions = chapter.preguntas || [];
            for (const q of questions) {
                allQuestions.push({
                    ...q,
                    chapterId: chapterId,
                    chapterName: chapter.nombre
                });
            }
        }
        return allQuestions;
    },

    startPractice() {
        if (this.selectedChapters.size === 0) {
            alert('Por favor, selecciona al menos un capítulo');
            return;
        }
        const available = this.getAvailableQuestions();
        const requested = parseInt(document.getElementById('practice-question-count').value) || 10;
        const count = Math.min(requested, available.length);
        if (available.length === 0) {
            alert('No hay preguntas disponibles para los capítulos seleccionados');
            return;
        }
        const mode = document.getElementById('practice-mode').value;
        this.sessionType = 'practice';
        this.sessionMode = mode;
        this.generateQuestions(available, count);
        this.startSession(false);
    },

    startExam() {
        this.sessionType = 'exam';
        this.sessionMode = 'examen';
        this.collectAllChapterIds();
        const available = this.getAvailableQuestions();
        this.generateQuestions(available, CAP_EXAM_CONFIG.totalQuestions);
        this.timeRemaining = CAP_EXAM_CONFIG.timeMinutes * 60;
        this.startSession(true);
    },

    generateQuestions(available, count) {
        this.currentQuestions = this.shuffleArray(available).slice(0, count);
        this.currentQuestionIndex = 0;
        this.answers = {};
        this.startTime = Date.now();
    },

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    },

    startSession(isExam = false) {
        document.getElementById('question-modal').style.display = 'flex';
        document.getElementById('timer-display').textContent = `${CAP_EXAM_CONFIG.timeMinutes}:00`;
        this.activeModal = 'question';
        this.showQuestion(isExam);
    },

showQuestion(isExam = false) {
        const q = this.currentQuestions[this.currentQuestionIndex];
        if (!q) {
            this.finishSession();
            return;
        }
        const numEl = document.getElementById('question-number');
        if (numEl) numEl.textContent = this.currentQuestionIndex + 1;
        const totalEl = document.getElementById('question-total');
        if (totalEl) totalEl.textContent = this.currentQuestions.length;
        const titleEl = document.getElementById('modal-title');
        if (titleEl) titleEl.textContent = `Pregunta ${this.currentQuestionIndex + 1} de ${this.currentQuestions.length}`;
        const progress = ((this.currentQuestionIndex + 1) / this.currentQuestions.length) * 100;
        const progressEl = document.getElementById('progress-fill');
        if (progressEl) progressEl.style.width = `${progress}%`;
        const catEl = document.getElementById('question-category');
        if (catEl) catEl.textContent = `${q.chapterId} — ${q.chapterName || ''}`;
        const textEl = document.getElementById('question-text');
        if (textEl) textEl.textContent = q.texto;

        const timerEl = document.getElementById('question-timer');
        if (timerEl) {
            if (isExam || this.sessionMode === 'examen') {
                timerEl.style.display = 'block';
                if (!this.timerInterval) this.startTimer();
            } else {
                timerEl.style.display = 'none';
            }
        }

        // Always hide feedback first
        const feedbackEl = document.getElementById('question-feedback');
        if (feedbackEl) feedbackEl.style.display = 'none';
        const container = document.getElementById('options-container');
        if (!container) return;
        container.innerHTML = '';

        const existingAnswer = this.answers[this.currentQuestionIndex];
        q.opciones.forEach((opcion, i) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.dataset.index = i;
            btn.disabled = !!existingAnswer;
            btn.onclick = () => this.selectOption(i);
            btn.innerHTML = `
                <div class="option-letter">${String.fromCharCode(65 + i)}</div>
                <span>${opcion}</span>
            `;
            container.appendChild(btn);
        });

        if (existingAnswer) {
            const buttons = document.querySelectorAll('.option-btn');
            buttons.forEach((btn, i) => {
                btn.classList.remove('selected', 'correct', 'incorrect');
                if (i === q.correcta) btn.classList.add('correct');
                if (i === existingAnswer.selectedOption && i !== q.correcta) btn.classList.add('incorrect');
            });
            this.showFeedback(existingAnswer);
        } else {
            const prevBtn = document.getElementById('modal-prev-btn');
            if (prevBtn) prevBtn.style.display = this.currentQuestionIndex > 0 ? 'inline-block' : 'none';
        }
        const nextBtn = document.getElementById('modal-next-btn');
        if (nextBtn) nextBtn.style.display = 'inline-block';
    },

    startTimer() {
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            const m = Math.floor(this.timeRemaining / 60);
            const s = this.timeRemaining % 60;
            const timerDisplay = document.getElementById('timer-display');
            if (timerDisplay) timerDisplay.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
            if (this.timeRemaining <= 0) {
                clearInterval(this.timerInterval);
                this.timerInterval = null;
                this.finishSession();
            }
        }, 1000);
    },

    selectOption(optionIndex) {
        const q = this.currentQuestions[this.currentQuestionIndex];
        if (!q) return;
        const isCorrect = optionIndex === q.correcta;
        this.answers[this.currentQuestionIndex] = {
            selectedOption: optionIndex,
            correct: isCorrect,
            question: q
        };
        const buttons = document.querySelectorAll('.option-btn');
        buttons.forEach((btn, i) => {
            btn.classList.remove('selected', 'correct', 'incorrect');
            btn.disabled = true;
            if (i === q.correcta) btn.classList.add('correct');
            if (i === optionIndex && i !== q.correcta) btn.classList.add('incorrect');
        });
        this.showFeedback(this.answers[this.currentQuestionIndex]);
    },

    showFeedback(answer) {
        const feedback = document.getElementById('question-feedback');
        const content = document.getElementById('feedback-content');
        if (!feedback || !content) return;
        const q = answer.question;
        if (!q) return;
        const correctOptionText = q.opciones[q.correcta];
        const selectedOptionText = q.opciones[answer.selectedOption];

        let normaText = '';
        if (q.norma) {
            normaText = `<div style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--gray);">Normativa: ${q.norma}</div>`;
        }

        if (answer.correct) {
            content.innerHTML = `
                <div class="feedback-correct">✓ Respuesta correcta</div>
                <div class="feedback-explanation">${q.explicacion || ''}</div>
                ${normaText}
            `;
        } else {
            content.innerHTML = `
                <div class="feedback-incorrect">✗ Respuesta incorrecta</div>
                <div style="margin-top: 0.5rem;">Tu respuesta: ${selectedOptionText}</div>
                <div style="margin-top: 0.5rem;">Respuesta correcta: ${correctOptionText}</div>
                <div class="feedback-explanation">${q.explicacion || ''}</div>
                ${normaText}
            `;
        }
        feedback.style.display = 'block';
        const prevBtn = document.getElementById('modal-prev-btn');
        if (prevBtn) prevBtn.style.display = this.currentQuestionIndex > 0 ? 'inline-block' : 'none';
    },

    nextQuestion() {
        if (this.currentQuestionIndex < this.currentQuestions.length - 1) {
            this.currentQuestionIndex++;
            this.showQuestion(this.sessionType === 'exam');
        } else {
            this.finishSession();
        }
    },

    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.showQuestion(this.sessionType === 'exam');
        }
    },

    finishSession() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        document.getElementById('question-modal').style.display = 'none';
        this.activeModal = 'results';
        this.showResults();
    },

    closeQuestionModal() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
        document.getElementById('question-modal').style.display = 'none';
        this.activeModal = null;
        // Release memory but keep results accessible
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
    },

    showResults() {
        let correct = 0;
        let incorrect = 0;
        let unanswered = 0;
        let score = 0;

        this.currentQuestions.forEach((q, i) => {
            const ans = this.answers[i];
            if (!ans) {
                unanswered++;
            } else if (ans.correct) {
                correct++;
                score += CAP_EXAM_CONFIG.pointsCorrect;
            } else {
                incorrect++;
                score += CAP_EXAM_CONFIG.pointsIncorrect;
            }
        });

        if (score < 0) score = 0;
        const maxScore = this.currentQuestions.length * CAP_EXAM_CONFIG.pointsCorrect;
        const percent = maxScore > 0 ? (score / maxScore) * 100 : 0;
        const passed = percent >= CAP_EXAM_CONFIG.passingScore;

        document.getElementById('results-score').textContent = score.toFixed(1);
        document.getElementById('results-correct').textContent = correct;
        document.getElementById('results-incorrect').textContent = incorrect;
        document.getElementById('results-unanswered').textContent = unanswered;

        const timeElapsed = this.startTime ? Math.floor((Date.now() - this.startTime) / 1000) : 0;
        const m = Math.floor(timeElapsed / 60);
        const s = timeElapsed % 60;
        document.getElementById('results-time').textContent = `${m}:${s < 10 ? '0' : ''}${s}`;

        const status = document.getElementById('results-status');
        if (passed) {
            status.className = 'results-status approved';
            status.textContent = `✓ ¡Aprobado! (${percent.toFixed(0)}% — ${correct}/${this.currentQuestions.length} correctas)`;
        } else {
            status.className = 'results-status failed';
            status.textContent = `✗ No superado (${percent.toFixed(0)}% — ${correct}/${this.currentQuestions.length} correctas, mínimo ${CAP_EXAM_CONFIG.passingScore}%)`;
        }

        const reviewList = document.getElementById('review-list');
        reviewList.innerHTML = '';
        this.currentQuestions.forEach((q, i) => {
            const ans = this.answers[i];
            const isCorrect = ans && ans.correct;
            const item = document.createElement('div');
            item.className = `review-item ${isCorrect ? 'correct' : (ans ? 'incorrect' : '')}`;
            item.innerHTML = `
                <div class="review-question">P${i + 1}: ${q.texto}</div>
                <div class="review-answer">
                    ${ans ? `Tu respuesta: ${q.opciones[ans.selectedOption]}${isCorrect ? ' ✓' : ' ✗'} | Correcta: ${q.opciones[q.correcta]}` : 'Sin responder | Correcta: ' + q.opciones[q.correcta]}
                </div>
            `;
            reviewList.appendChild(item);
        });
        document.getElementById('results-review').style.display = 'block';
        document.getElementById('results-modal').style.display = 'flex';
    },

    closeResults() {
        document.getElementById('results-modal').style.display = 'none';
        this.activeModal = null;
        // Release memory
        this.currentQuestions = [];
        this.currentQuestionIndex = 0;
        this.answers = {};
    },

    restartPractice() {
        this.closeResults();
        this.selectedChapters.clear();
        this.renderChapterIndex();
        this.updateSelectedCount();
        this.showSection('practica');
    }
};

document.addEventListener('DOMContentLoaded', () => {
    app.init();
});

window.app = app;