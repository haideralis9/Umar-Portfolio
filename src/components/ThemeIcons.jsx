const Icon = ({ children }) => (
  <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor"
       strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);
export const Moon = () => <Icon><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></Icon>;
export const Sun = () => (
  <Icon>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2v2.5M12 19.500V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.500M19.500 12H22M4.9 19.100l1.8-1.800M17.3 6.700l1.8-1.800" />
  </Icon>
);
