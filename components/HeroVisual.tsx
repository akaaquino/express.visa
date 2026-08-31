export default function HeroVisual() {
  return (
    <svg
      viewBox="0 0 480 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[420px]"
      role="img"
      aria-label="Ilustração abstrata de um passaporte e documentos de formulário para múltiplos destinos"
    >
      {/* Documento de fundo */}
      <rect
        x="40"
        y="70"
        width="320"
        height="400"
        rx="14"
        fill="#ffffff"
        stroke="#e6e2d8"
        strokeWidth="1.5"
      />
      <line x1="72" y1="130" x2="280" y2="130" stroke="#e6e2d8" strokeWidth="2" />
      <line x1="72" y1="160" x2="320" y2="160" stroke="#eef0ee" strokeWidth="2" />
      <line x1="72" y1="184" x2="300" y2="184" stroke="#eef0ee" strokeWidth="2" />
      <line x1="72" y1="230" x2="250" y2="230" stroke="#e6e2d8" strokeWidth="2" />
      <line x1="72" y1="260" x2="320" y2="260" stroke="#eef0ee" strokeWidth="2" />
      <line x1="72" y1="284" x2="290" y2="284" stroke="#eef0ee" strokeWidth="2" />
      <line x1="72" y1="330" x2="240" y2="330" stroke="#e6e2d8" strokeWidth="2" />
      <line x1="72" y1="360" x2="320" y2="360" stroke="#eef0ee" strokeWidth="2" />

      {/* Marca de conferência (checkmark) em vermelho, detalhe único */}
      <circle cx="280" cy="330" r="16" fill="#e31e25" />
      <path
        d="M273 330l5 5 10 -11"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Terceiro documento, sugerindo múltiplos destinos */}
      <rect
        x="215"
        y="15"
        width="235"
        height="300"
        rx="16"
        fill="#e9edf2"
      />

      {/* Passaporte sobreposto */}
      <rect
        x="200"
        y="40"
        width="240"
        height="330"
        rx="16"
        fill="#0e1f3c"
      />
      <rect
        x="200"
        y="40"
        width="240"
        height="330"
        rx="16"
        stroke="#1c3358"
        strokeWidth="1"
      />
      <circle cx="320" cy="150" r="46" fill="none" stroke="#2c4870" strokeWidth="2" />
      <circle cx="320" cy="150" r="30" fill="none" stroke="#2c4870" strokeWidth="1.4" />
      <line x1="240" y1="250" x2="400" y2="250" stroke="#2c4870" strokeWidth="1.4" />
      <line x1="240" y1="278" x2="380" y2="278" stroke="#2c4870" strokeWidth="1.4" opacity="0.7" />
      <line x1="240" y1="306" x2="360" y2="306" stroke="#2c4870" strokeWidth="1.4" opacity="0.5" />

      {/* Três marcadores, um por destino atendido */}
      <circle cx="304" cy="340" r="5" fill="#e31e25" />
      <circle cx="320" cy="340" r="5" fill="#2c4870" />
      <circle cx="336" cy="340" r="5" fill="#f4f3ee" />
    </svg>
  );
}
