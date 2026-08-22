import { useLanguage } from '@/contexts/LanguageContext';

const flagClass = 'w-7 h-5 rounded-[2px] shadow-sm';

const BrazilFlag = () => (
  <svg viewBox="0 0 28 20" className={flagClass} aria-hidden="true">
    <rect width="28" height="20" fill="#009B3A" />
    <polygon points="14,2.4 25.6,10 14,17.6 2.4,10" fill="#FFCC00" />
    <circle cx="14" cy="10" r="4.2" fill="#002776" />
    <path d="M9.9 8.7a9 9 0 0 1 8.2 2.2" stroke="#FFFFFF" strokeWidth="1.1" fill="none" />
  </svg>
);

const USFlag = () => (
  <svg viewBox="0 0 28 20" className={flagClass} aria-hidden="true">
    <rect width="28" height="20" fill="#FFFFFF" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <rect key={i} y={i * 3.077} width="28" height="1.538" fill="#B22234" />
    ))}
    <rect width="12" height="10.77" fill="#3C3B6E" />
    {Array.from({ length: 5 }).map((_, row) =>
      Array.from({ length: 6 }).map((__, col) => (
        <circle
          key={`${row}-${col}`}
          cx={1.2 + col * 2}
          cy={1.2 + row * 2.1}
          r="0.55"
          fill="#FFFFFF"
        />
      ))
    )}
  </svg>
);

const LanguageToggle = () => {
  const { lang, setLang } = useLanguage();

  const options = [
    { code: 'pt' as const, Flag: BrazilFlag, label: 'Português', short: 'PT' },
    { code: 'en' as const, Flag: USFlag, label: 'English', short: 'EN' },
  ];

  return (
    <div className="flex items-center gap-1.5" role="group" aria-label="Idioma / Language">
      {options.map(({ code, Flag, label, short }) => {
        const active = lang === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLang(code)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 transition-all duration-300 ${
              active
                ? 'ring-2 ring-primary bg-primary/10 opacity-100'
                : 'opacity-50 hover:opacity-100 hover:bg-primary/5'
            }`}
          >
            <Flag />
            <span
              className={`text-xs font-semibold tracking-wide ${
                active ? 'text-primary' : 'text-cream'
              }`}
            >
              {short}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default LanguageToggle;
