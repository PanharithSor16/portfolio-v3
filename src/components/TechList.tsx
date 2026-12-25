import { tech, type Logo, type Tech } from "../data/tech";

/** Technologies, each with its logo. Screen readers get the name only. */
function TechList({ items, className = "" }: { items: Tech[]; className?: string }) {
  return (
    <ul className={`tech-list ${className}`}>
      {items.map((name) => {
        const logo: Logo = tech[name];
        return (
          <li key={name}>
            <svg viewBox={logo.viewBox} data-wordmark={logo.wordmark} aria-hidden="true">
              <path d={logo.path} />
            </svg>
            <span className={logo.wordmark ? "sr-only" : undefined}>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default TechList;
