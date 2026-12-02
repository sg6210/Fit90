/* Fit90 - actualización de plan personalizado
   Mantiene app.js y las rutinas guiadas existentes.
   Perfil: principiante, 0 flexiones, una botella (usar poca agua al inicio).
*/
(() => {
  if (typeof routines === 'undefined' || typeof ex !== 'function') return;

  const E = ex;
  const warm = (items) => items.map(x => E(...x));
  const main = (items) => items.map(x => E(...x));
  const cool = (items) => items.map(x => E(...x));

  // LUNES: piernas/glúteos + core moderado + agarre
  routines[0] = {
    day:0, title:'Piernas y glúteos + abdomen y manos',
    focus:'Fuerza de tren inferior, estabilidad abdominal y agarre',
    duration:'60–70 min', desc:'Día principal de piernas y glúteos. Mantén una técnica controlada y deja 1–3 repeticiones en reserva.',
    warm:warm([
      ['Marcha suave','1','3 min','—','Marcha en el sitio moviendo los brazos.','Aumenta el ritmo gradualmente.'],
      ['Movilidad de cadera y tobillos','1','2 min','—','Haz círculos suaves de cadera y tobillos.','Sin rebotes ni dolor.'],
      ['Activación de glúteos','1','2 min','—','De pie, aprieta y relaja suavemente los glúteos.','Respira con normalidad.']
    ]),
    main:main([
      ['Sentarse y levantarse de una silla','3','8–12','60 s','Desde una silla firme, inclina un poco el tronco y ponte de pie; baja lentamente.','Rodillas alineadas con los pies. Usa una silla contra la pared.'],
      ['Puente de glúteos','3','10–15','45 s','Acostada boca arriba, rodillas flexionadas; eleva la pelvis y baja despacio.','Aprieta glúteos arriba sin arquear la espalda.'],
      ['Elevación lateral de pierna','2','10–12 por lado','30 s','De pie con apoyo, separa una pierna hacia el lado.','Punta del pie al frente y pelvis quieta.'],
      ['Bisagra de cadera sin peso','3','10','45 s','Lleva la cadera atrás con rodillas ligeramente flexionadas y vuelve a erguirte.','Espalda neutra; el movimiento nace de la cadera.'],
      ['Elevación de talones','3','12–15','30 s','Sujétate de una pared o silla y sube los talones.','Sube y baja lentamente.'],
      ['Dead bug básico','2','6–8 por lado','30 s','Acostada, mueve lentamente un talón hacia delante manteniendo abdomen firme.','No arquees la zona lumbar; reduce el recorrido si lo necesitas.'],
      ['Apretar una toalla enrollada','2','10 por mano','30 s','Aprieta una toalla suave durante 2 segundos y relaja.','No aprietes al máximo ni provoques dolor en muñecas.'],
      ['Marcha de bajo impacto','1','6 min','—','Marcha a ritmo cómodo y continuo.','Debes poder hablar mientras te mueves.']
    ]),
    cool:cool([
      ['Caminata lenta','1','2 min','—','Camina suavemente para bajar el ritmo.','Respira normal.'],
      ['Estiramiento suave de pantorrilla y glúteos','1','30 s por lado','—','Mantén cada posición sin rebotes.','Solo tensión suave.']
    ])
  };

  // MARTES: tren superior y progresión desde cero flexiones
  routines[1] = {
    day:1, title:'Pecho, brazos y progresión de flexiones',
    focus:'Construir fuerza para conseguir la primera flexión',
    duration:'60–70 min', desc:'Comienza con flexiones en pared. No intentes todavía flexiones completas ni negativas desde el suelo.',
    warm:warm([
      ['Marcha en el sitio','1','3 min','—','Marcha cómoda moviendo los brazos.','Sin saltos.'],
      ['Círculos de hombros y codos','1','2 min','—','Haz círculos pequeños y controlados.','Sin encoger el cuello.'],
      ['Movilidad de muñecas','1','1 min','—','Haz círculos suaves con las muñecas.','Sin forzar el rango.']
    ]),
    main:main([
      ['Flexiones contra la pared','3','6–10','60 s','Manos en la pared a la altura del pecho; acerca el pecho y empuja.','Cuerpo alineado, codos en diagonal. Detente dejando varias repeticiones posibles.'],
      ['Empuje isométrico contra pared','2','10–15 s','45 s','Coloca las manos en la pared y empuja suavemente sin mover el cuerpo.','Usa esfuerzo moderado, no máximo.'],
      ['Remo con botella ligera','2','8–12 por brazo','60 s','Apoya la mano libre en una superficie firme y lleva la botella hacia la cadera.','Empieza con poca agua, espalda neutra y sin girar el tronco.'],
      ['Curl de bíceps con botella ligera','2','8–12 por brazo','45 s','Flexiona el codo llevando la botella hacia el hombro.','Codo junto al cuerpo. Empieza con 0.5–1 litro como máximo.'],
      ['Extensión de tríceps sin peso','2','8–10','45 s','Lleva los codos hacia atrás y estira los brazos suavemente.','No bloquees los codos ni arquees la espalda.'],
      ['Deslizamiento de brazos en pared','2','8–10','30 s','Apoya la espalda en la pared y desliza los brazos hacia arriba solo hasta donde sea cómodo.','No eleves los hombros hacia las orejas.'],
      ['Abrir y cerrar manos','2','12','30 s','Abre los dedos y ciérralos suavemente.','Movimiento fluido, sin dolor.'],
      ['Flexión y extensión de muñecas sin peso','2','10','30 s','Mueve las manos arriba y abajo con antebrazos apoyados.','Rango pequeño y controlado.'],
      ['Dead bug básico','2','6 por lado','30 s','Extiende un talón alternadamente manteniendo el abdomen activo.','Respira; no arquees la espalda.'],
      ['Cardio suave sin salto','1','8 min','—','Marcha o pasos laterales a ritmo moderado.','Mantén un ritmo sostenible.']
    ]),
    cool:cool([
      ['Estiramiento suave de pecho','1','25 s','—','Apoya la mano en una pared y gira ligeramente el tronco.','Sin forzar el hombro.'],
      ['Respiración lenta','1','2 min','—','Inhala suavemente y exhala un poco más lento.','No aguantes el aire.']
    ])
  };

  // MIÉRCOLES: pierna con trabajo de core ligero
  routines[2] = {
    day:2, title:'Piernas y glúteos + estabilidad',
    focus:'Fuerza de piernas y control del abdomen',
    duration:'60–70 min', desc:'Sesión de tren inferior con ejercicios diferentes al lunes. Mantén un ritmo cómodo.',
    warm:warm([
      ['Marcha progresiva','1','3 min','—','Marcha aumentando poco a poco el ritmo.','Sin saltos.'],
      ['Movilidad de tobillos y cadera','1','3 min','—','Mueve las articulaciones suavemente.','Sin rebotes.']
    ]),
    main:main([
      ['Sentadilla a silla','3','8–10','60 s','Lleva la cadera atrás hasta tocar la silla y vuelve a subir.','Usa una silla firme; baja solo hasta donde controles.'],
      ['Puente de glúteos con pausa','3','10–12','45 s','Eleva la pelvis y mantén arriba 2 segundos.','No arquees la espalda.'],
      ['Extensión de rodilla sentada','2','10 por pierna','30 s','Sentada, estira una rodilla y baja despacio.','Sin impulso.'],
      ['Abducción de cadera de pie','2','10 por lado','30 s','Con apoyo, separa la pierna lateralmente.','Tronco quieto.'],
      ['Bisagra de cadera','2','10','45 s','Lleva la cadera atrás y vuelve a la posición erguida.','Espalda neutra.'],
      ['Bird dog corto','2','6 por lado','30 s','En cuatro apoyos, desliza una pierna atrás sin levantarla mucho.','Cadera estable; si es difícil, mueve solo una pierna.'],
      ['Plancha en pared','2','15–20 s','45 s','Apoya antebrazos o manos en la pared e inclina el cuerpo ligeramente.','Abdomen firme y respiración continua.'],
      ['Marcha de bajo impacto','1','8 min','—','Marcha continua a ritmo moderado.','Sin saltos.']
    ]),
    cool:cool([
      ['Caminata lenta','1','2 min','—','Reduce el ritmo.','Respira.'],
      ['Estiramiento suave de piernas','1','30 s por lado','—','Estira suavemente cuádriceps y pantorrillas.','Sin rebotes.']
    ])
  };

  // JUEVES: espalda, hombros y muñecas (sin sesión dura de flexiones)
  routines[3] = {
    day:3, title:'Espalda, hombros y manos',
    focus:'Fortalecer la parte superior y mejorar el control de muñecas',
    duration:'60–70 min', desc:'Día de tren superior sin flexiones exigentes para permitir recuperación al pecho y tríceps.',
    warm:warm([
      ['Marcha suave','1','3 min','—','Marcha en el sitio.','Ritmo cómodo.'],
      ['Círculos de hombros','1','2 min','—','Haz círculos pequeños hacia ambos lados.','Sin dolor.']
    ]),
    main:main([
      ['Remo con botella ligera','3','8–12 por brazo','60 s','Lleva la botella hacia la cadera con el codo cerca del cuerpo.','Usa poca agua, no balancees el tronco.'],
      ['Apertura de brazos sin peso','2','10','30 s','Abre los brazos hacia los lados y vuelve lentamente.','Hombros relajados.'],
      ['Curl de bíceps con botella','2','8–10 por brazo','45 s','Flexiona el codo de forma controlada.','Solo 0.5–1 litro si lo controlas.'],
      ['Elevación frontal sin peso','2','8–10','45 s','Eleva los brazos al frente hasta una altura cómoda.','No subas por encima del hombro si cuesta.'],
      ['Deslizamiento en pared','2','8','30 s','Desliza los brazos sobre la pared.','No arquees la espalda.'],
      ['Apretar toalla suave','2','10 por mano','30 s','Aprieta durante 2 segundos y suelta.','Esfuerzo moderado.'],
      ['Abrir dedos','2','12','30 s','Separa los dedos y relaja.','Sin banda ni resistencia fuerte.'],
      ['Bird dog corto','2','6 por lado','30 s','En cuatro apoyos, extiende una pierna a la vez.','Mantén el tronco estable.'],
      ['Caminata o marcha','1','10 min','—','Actividad aeróbica de bajo impacto.','Ritmo que permita conversar.']
    ]),
    cool:cool([
      ['Estiramiento de espalda y pecho','1','30 s','—','Estira suavemente sin forzar.','Respira con normalidad.'],
      ['Respiración lenta','1','2 min','—','Inhala y exhala lentamente.','Relaja hombros.']
    ])
  };

  // VIERNES: tren inferior, abdomen moderado y brazos suaves
  routines[4] = {
    day:4, title:'Piernas y glúteos + abdomen',
    focus:'Fuerza y resistencia muscular de tren inferior',
    duration:'60–70 min', desc:'Tercera sesión de tren inferior, con volumen moderado y buena recuperación.',
    warm:warm([
      ['Marcha','1','3 min','—','Marcha en el sitio.','Empieza suave.'],
      ['Movilidad de cadera','1','2 min','—','Círculos controlados de cadera.','Sin rebotes.']
    ]),
    main:main([
      ['Sentarse y levantarse de silla','3','8–12','60 s','Ponte de pie desde una silla firme y baja lentamente.','Rodillas alineadas con los pies.'],
      ['Puente de glúteos','3','12','45 s','Eleva la pelvis y aprieta glúteos.','No arquees la espalda.'],
      ['Elevación lateral de pierna acostada','2','10 por lado','30 s','Acostada de lado, eleva la pierna superior.','Cadera alineada.'],
      ['Elevación de talones','3','12–15','30 s','Sube y baja talones con apoyo.','Controla el movimiento.'],
      ['Extensión de rodilla sentada','2','10 por lado','30 s','Estira una pierna y vuelve lentamente.','Sin impulso.'],
      ['Dead bug con talón','2','6 por lado','30 s','Baja un talón al suelo alternando.','Espalda estable.'],
      ['Crunch corto opcional','2','6–8','45 s','Eleva apenas la cabeza y hombros si lo toleras.','No tires del cuello; omítelo si molesta la espalda.'],
      ['Marcha de bajo impacto','1','8 min','—','Marcha con brazos a ritmo cómodo.','Sin saltos.']
    ]),
    cool:cool([
      ['Caminata lenta','1','2 min','—','Reduce el ritmo.','Respira.'],
      ['Estiramientos suaves','1','3 min','—','Estira piernas y glúteos sin rebotes.','Sin dolor.']
    ])
  };

  // SÁBADO: cuerpo completo, práctica técnica de flexiones en pared
  routines[5] = {
    day:5, title:'Cuerpo completo + práctica de flexiones',
    focus:'Integrar fuerza general y practicar técnica sin llegar al fallo',
    duration:'60–70 min', desc:'Sesión moderada de cuerpo completo. La práctica de flexiones se mantiene fácil y controlada.',
    warm:warm([
      ['Marcha progresiva','1','3 min','—','Marcha aumentando gradualmente el ritmo.','Sin saltos.'],
      ['Movilidad de hombros y cadera','1','3 min','—','Moviliza suavemente articulaciones.','Sin rebotes.']
    ]),
    main:main([
      ['Flexiones contra la pared','2','6–8','60 s','Manos a la altura del pecho; acerca el cuerpo a la pared y empuja.','Solo si el pecho y brazos están recuperados; deja varias repeticiones en reserva.'],
      ['Sentadilla a silla','2','10','45 s','Toca la silla suavemente y vuelve a subir.','Rodillas alineadas.'],
      ['Remo con botella ligera','2','10 por brazo','45 s','Lleva la botella hacia la cadera.','Usa poca agua y espalda neutra.'],
      ['Puente de glúteos','2','12','45 s','Eleva la pelvis con control.','Aprieta glúteos.'],
      ['Curl de bíceps con botella ligera','2','10 por brazo','45 s','Flexiona codos lentamente.','Sin balanceos.'],
      ['Bird dog corto','2','6 por lado','30 s','Extiende una pierna y alterna.','Cadera estable.'],
      ['Plancha en pared','2','15–20 s','45 s','Apoya manos en pared e inclina el cuerpo ligeramente.','No aguantes la respiración.'],
      ['Step touch sin salto','1','8 min','—','Da pasos laterales alternados.','Ritmo sostenible.'],
      ['Caminata suave','1','8 min','—','Camina a ritmo cómodo.','Baja intensidad si te fatigas.']
    ]),
    cool:cool([
      ['Caminata lenta','1','2 min','—','Reduce el ritmo.','Respira.'],
      ['Estiramiento general suave','1','3 min','—','Estira pecho, espalda y piernas.','Sin rebotes.']
    ])
  };

  // DOMINGO: recuperación activa. No convertirlo en otro día de fuerza.
  routines[6] = {
    day:6, title:'Recuperación activa y movilidad',
    focus:'Recuperar músculos y mantener el hábito sin fuerza intensa',
    duration:'30–45 min suave', desc:'Día de recuperación. No necesitas completar 60–75 minutos ni entrenar fuerte para progresar.',
    warm:warm([
      ['Caminata cómoda','1','8–10 min','—','Camina a un ritmo relajado.','Debes poder conversar fácilmente.']
    ]),
    main:main([
      ['Movilidad de hombros','2','8','20 s','Haz círculos suaves de hombros.','Sin forzar.'],
      ['Gato-vaca suave','2','6','20 s','En cuatro apoyos, redondea y extiende suavemente la espalda.','Recorrido cómodo.'],
      ['Movilidad de cadera','2','8','20 s','Haz movimientos pequeños de cadera.','Sin rebotes.'],
      ['Estiramiento de pantorrilla','2','20 s por lado','20 s','Apoya manos en pared y lleva una pierna atrás.','Sin dolor.'],
      ['Respiración diafragmática','1','3 min','—','Inhala suavemente por nariz y exhala despacio.','Relaja hombros y mandíbula.']
    ]),
    cool:cool([
      ['Paseo opcional','1','10 min','—','Si te apetece, termina con un paseo tranquilo.','No es una obligación.']
    ])
  };

  // Refresca las vistas iniciales después de actualizar el calendario semanal.
  if (typeof renderHome === 'function') renderHome();
  if (typeof renderRoutines === 'function') renderRoutines();

  // Aviso sobre el equipo y la progresión inicial.
  if (typeof toast === 'function') {
    setTimeout(() => toast('Plan actualizado: empieza con flexiones en pared y botella ligera.'), 700);
  }
})();
