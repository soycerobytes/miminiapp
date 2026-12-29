import type { LegalCopy } from './types';

const publication = '29 de diciembre de 2026';
const owner = 'Alexander López';
const contact = 'soy.cerobytes@gmail.com';

export const es = {
  updatedLabel: 'Última actualización',
  contents: 'En esta página',
  pending: 'Dato pendiente',
  privacy: {
    title: 'Privacidad',
    description:
      'Qué datos se procesan en MiMiniApp, qué se guarda en tu navegador y cómo borrarlo.',
    updated: publication,
    sections: {
      summary: {
        title: 'En resumen',
        body: [
          '- Lo que escribes, eliges o subes en una herramienta se procesa en tu navegador y no se envía a nuestros servidores.',
          '- No hay cuentas, cookies ni publicidad.',
          '- Medimos las visitas para mejorar la web. Esa medición no incluye lo que escribes, eliges o subes.',
          '- Algunas herramientas guardan tu avance en este navegador para que no lo pierdas. Puedes borrarlo cuando quieras.',
          '- Nuestro proveedor de alojamiento procesa datos técnicos, como tu dirección IP, para entregarte la página.',
        ],
      },
      controller: {
        title: 'Quién es responsable',
        body: [
          `MiMiniApp es un proyecto personal de ${owner}. Para cualquier asunto de privacidad, escribe a ${contact}. También encontrarás estos datos en el [Aviso legal](page:legal).`,
        ],
      },
      tools: {
        title: 'Lo que haces en las herramientas',
        body: [
          'Las herramientas funcionan dentro de tu navegador. El texto, los números, las fotos y las decisiones que ingresas no se envían a MiMiniApp ni se guardan en ningún servidor. No tenemos cuentas de usuario ni una base de datos con lo que haces, así que no podemos verlo, recuperarlo ni borrarlo por ti.',
        ],
      },
      storage: {
        title: 'Lo que se guarda en tu navegador',
        body: [
          'No usamos cookies. Algunas funciones guardan datos en el almacenamiento de tu navegador para funcionar como esperas. Esos datos se quedan en tu dispositivo y no se envían a ningún lado.',
          '{{storage}}',
          'Para borrar estos datos, usa la opción de cada herramienta o borra los datos de este sitio en la configuración de tu navegador. Al cerrar la pestaña, el navegador suele descartar el almacenamiento de sesión, aunque algunos lo recuperan si vuelves a abrirla.',
        ],
      },
      hosting: {
        title: 'Alojamiento y datos técnicos',
        body: [
          'La web se sirve desde Cloudflare. Como pasa con cualquier sitio web, para entregarte la página Cloudflare procesa tu dirección IP y datos técnicos de la conexión, como el navegador, la página que pides y la hora. Los usa para servir la web, protegerla de abusos y resolver errores, como encargado del tratamiento. MiMiniApp no usa esos datos para identificarte ni para crear perfiles.',
          'Cloudflare puede tratar estos datos fuera del Espacio Económico Europeo, con las garantías del Marco de Privacidad de Datos UE-EE. UU. y de las cláusulas contractuales tipo. La base es nuestro interés legítimo en ofrecer una web segura y que funcione.',
        ],
      },
      sharing: {
        title: 'Cuando decides compartir o enviar algo',
        body: [
          'Algunas acciones envían datos fuera de MiMiniApp, siempre porque tú las eliges:',
          '- **Agregar a Google Calendar (Plan B):** abre Google Calendar con el texto de tu plan. Te avisamos antes de hacerlo. Desde ahí aplica la privacidad de Google.',
          '- **Compartir:** usa el menú de tu dispositivo. Lo que compartes va a la app que elijas.',
          '- **Copiar y descargar:** el texto o el archivo se quedan en tu dispositivo.',
          '- **Enlaces a otros sitios**, como GitHub o redes sociales: al abrirlos, aplica la privacidad de ese sitio.',
        ],
      },
      analytics: {
        title: 'Medición del uso',
        body: [
          'Usamos Cloudflare Web Analytics para saber qué páginas son útiles y mejorar la web.',
          '- **Qué mide:** la página que visitas, el sitio desde el que llegas, el país, el tipo de dispositivo, el navegador, el sistema operativo y la velocidad de carga.',
          '- **Qué no mide:** lo que escribes, eliges o subes en las herramientas.',
          '- **Cómo funciona:** no usa cookies ni guarda nada en tu dispositivo. Cloudflare recibe tu dirección IP al conectarse, pero indica que la descarta y no la guarda con las estadísticas.',
          '- **Cuánto tiempo:** podemos consultar las estadísticas de los últimos seis meses.',
          'La base es nuestro interés legítimo en mejorar la web. No usamos estas estadísticas para identificarte ni para crear perfiles.',
        ],
      },
      rights: {
        title: 'Tus derechos',
        body: [
          `Puedes pedir acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a ${contact}. Como no guardamos datos que te identifiquen, lo más probable es que no tengamos nada tuyo que entregar o borrar, pero te responderemos igual. Si crees que no atendimos bien tu solicitud, puedes presentar una reclamación ante la Agencia Española de Protección de Datos ([aepd.es](https://www.aepd.es/)).`,
        ],
      },
      changes: {
        title: 'Cambios en esta página',
        body: [
          'Si cambia lo que se procesa, actualizaremos esta página y su fecha antes de que el cambio entre en vigor.',
          '{{history}}',
        ],
      },
    },
    storage: {
      caption: 'Datos que MiMiniApp guarda en tu navegador',
      headers: {
        key: 'Qué',
        area: 'Dónde',
        purpose: 'Para qué',
        duration: 'Cuánto dura',
      },
      areas: {
        local: 'Almacenamiento local',
        session: 'Almacenamiento de sesión',
      },
      entries: {
        'miminiapp.appearance': {
          area: 'local',
          purpose:
            'Recordar el tema claro, oscuro o del sistema que elegiste. Solo se guarda cuando eliges uno.',
          duration: 'Hasta que elijas otro o borres los datos del sitio.',
        },
        'miminiapp.plan-b.v1': {
          area: 'session',
          purpose:
            'Plan B: conservar tu plan si recargas la página o cambias de idioma.',
          duration:
            'Mientras la pestaña siga abierta, o hasta que elijas “Empezar otra vez”.',
        },
      },
    },
    history: {
      caption: 'Historial de cambios',
      headers: { date: 'Fecha', change: 'Cambio' },
      entries: {
        v1: { date: publication, change: 'Primera versión.' },
      },
    },
  },
  legal: {
    title: 'Aviso legal y términos de uso',
    description:
      'Quién está detrás de MiMiniApp y las condiciones para usar sus herramientas.',
    updated: publication,
    sections: {
      owner: {
        title: 'Quién está detrás',
        body: [
          'MiMiniApp es un proyecto personal de:',
          `- **Titular:** ${owner}`,
          `- **Correo:** ${contact}`,
          '- **Ciudad:** Zaragoza, España',
        ],
      },
      about: {
        title: 'Qué es MiMiniApp',
        body: [
          'MiMiniApp es una colección gratuita de herramientas web. Puedes usarlas sin registrarte. Al usar la web aceptas estas condiciones; si no estás de acuerdo, no la uses.',
        ],
      },
      results: {
        title: 'Los resultados son orientativos',
        body: [
          'Las herramientas hacen cálculos y te ayudan a organizarte y decidir. Hacemos lo posible para que sean correctas, pero sus resultados son orientativos: revísalos antes de tomar decisiones importantes. No sustituyen el consejo de un profesional, por ejemplo en temas de dinero, salud, alimentación o asuntos legales.',
        ],
      },
      availability: {
        title: 'Disponibilidad',
        body: [
          'Ofrecemos la web tal como está, sin garantizar que funcione siempre o que no tenga errores. Podemos cambiar, mejorar o retirar herramientas en cualquier momento.',
        ],
      },
      liability: {
        title: 'Responsabilidad',
        body: [
          'En la medida en que la ley lo permite, MiMiniApp no responde de los daños que puedan derivarse del uso de la web o de sus resultados. Nada de lo anterior limita los derechos que la ley te reconoce y que no se pueden excluir.',
        ],
      },
      use: {
        title: 'Uso correcto',
        body: [
          'Usa la web de forma lícita. No intentes dañarla, sobrecargarla ni acceder a partes que no son públicas.',
        ],
      },
      property: {
        title: 'Propiedad intelectual',
        body: [
          'El nombre, el logotipo, los iconos, los textos y el diseño de MiMiniApp pertenecen a su titular. Puedes usar la web, compartir sus enlaces y usar libremente los resultados que generes. Lo que escribes o subes en las herramientas es tuyo; no lo recibimos.',
          'MiMiniApp usa tipografías y software de terceros con sus propias licencias. Los encontrarás en [Créditos y licencias](page:credits).',
        ],
      },
      links: {
        title: 'Enlaces a otros sitios',
        body: [
          'La web puede enlazar a otros sitios, como GitHub o redes sociales. No controlamos su contenido ni sus condiciones.',
        ],
      },
      changes: {
        title: 'Cambios en estas condiciones',
        body: [
          'Podemos actualizar estas condiciones. La fecha de arriba indica la última versión.',
        ],
      },
      law: {
        title: 'Ley aplicable',
        body: [
          'Estas condiciones se rigen por la ley española. Si usas la web como consumidor, conservas la protección que te dan las normas obligatorias del país donde vives y puedes acudir a los tribunales de tu domicilio.',
        ],
      },
    },
  },
  credits: {
    title: 'Créditos y licencias',
    description:
      'MiMiniApp se construye con trabajo de otras personas. Gracias. Estas son las tipografías y el software de terceros que usa, con sus licencias.',
    sections: {
      fonts: {
        title: 'Tipografías',
        body: [
          '- **DM Sans**, de The DM Sans Project Authors. Licencia SIL Open Font License 1.1 ([texto de la licencia](/fonts/DMSans-OFL.txt)).',
          '- **Space Grotesk**, de The Space Grotesk Project Authors. Licencia SIL Open Font License 1.1 ([texto de la licencia](/fonts/SpaceGrotesk-OFL.txt)).',
        ],
      },
      software: {
        title: 'Software',
        body: [
          '- **React** y **React DOM**, con su planificador (`scheduler`), de Meta Platforms, Inc. y colaboradores. Licencia MIT ([texto de la licencia](/licenses/react.txt)).',
          '- **Astro**, de Fred K. Schott y colaboradores. Licencia MIT ([texto de la licencia](/licenses/astro.txt)).',
          '- **Tailwind CSS**, de Tailwind Labs, Inc. Licencia MIT ([texto de la licencia](/licenses/tailwindcss.txt)).',
        ],
      },
      brand: {
        title: 'Marca e iconos',
        body: [
          'El nombre, el logotipo y los iconos de las herramientas son propios de MiMiniApp.',
        ],
      },
    },
  },
} as const satisfies LegalCopy;
