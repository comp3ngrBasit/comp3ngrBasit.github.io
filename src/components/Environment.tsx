/** Fixed ambient environment behind every page (styles in globals.css → ENVIRONMENT). */
export function Environment() {
  return (
    <div className="env" aria-hidden>
      <div className="env-light env-a" />
      <div className="env-light env-b" />
      <div className="env-light env-c" />
      <div className="env-floor" />
      <div className="env-vignette" />
    </div>
  );
}
