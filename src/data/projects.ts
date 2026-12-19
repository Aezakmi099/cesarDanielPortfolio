const projects = [
  // WebRTC Educational Demo
  {
    title: "WebRTC Educational Demo",
    category: "Full Stack - Streaming P2P",
    description:
      "Herramienta interactiva para explorar servidores STUN/TURN, ofertas SDP y conexiones entre pares con registro de eventos en tiempo real.",
    stack: ["Vue", "WebRTC", "TypeScript"],
    demo: "https://webrtc.thedaniweb.eu.org/",
    code: "https://github.com/Dantescur/webrtc-demo",
  },

  // N2YO TypeScript Client
  {
    title: "N2YO TypeScript Client",
    category: "Backend - SDK",
    description:
      "Cliente fuertemente tipado y sin dependencias para consultar la API de seguimiento satelital N2YO, con documentación completa.",
    stack: ["TypeScript", "API Client", "Axios"],
    code: "https://github.com/Dantescur/n2yo-ts",
  },

  // Netrc-parser
  {
    title: "netrc-parser (Rust)",
    category: "Backend - CLI",
    description:
      "Parser zero-copy en Rust para leer, validar y manipular archivos de credenciales .netrc de forma segura y rápida.",
    stack: ["Rust", "CLI", "Parser"],
    code: "https://github.com/Dantescur/netrc-parser",
  },

  // Vue OSM Autocomplete
  {
    title: "Vue OSM Autocomplete",
    category: "Frontend - Componente",
    description:
      "Componente ligero y reutilizable para Vue 3 que conecta con la API Nominatim de OpenStreetMap mediante consultas con debounce.",
    stack: ["Vue 3", "OpenStreetMap", "TypeScript"],
    code: "https://github.com/Dantescur/vue-osm-autocomplete",
  },
];


export default projects;