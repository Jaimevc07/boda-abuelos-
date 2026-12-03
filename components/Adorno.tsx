/** Separador dorado con una pequeña flor al centro. */
export default function Adorno() {
  return (
    <svg className="adorno" viewBox="0 0 220 24" aria-hidden>
      <path d="M2 12 H88" />
      <path d="M132 12 H218" />
      <path d="M110 4 C114 9 114 15 110 20 C106 15 106 9 110 4 Z" className="relleno" />
      <path d="M98 12 C103 8 107 10 110 12 C107 14 103 16 98 12 Z" className="relleno" />
      <path d="M122 12 C117 8 113 10 110 12 C113 14 117 16 122 12 Z" className="relleno" />
      <circle cx="92" cy="12" r="1.6" className="relleno" />
      <circle cx="128" cy="12" r="1.6" className="relleno" />
    </svg>
  );
}
