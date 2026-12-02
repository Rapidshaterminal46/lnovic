// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** Empty and error states for a data region. */
export function State({ kind, title, children }: { kind: 'empty' | 'error'; title: string; children?: React.ReactNode }) {
  return (
    <div className={'state state-' + kind} role={kind === 'error' ? 'alert' : undefined}>
      <p className="state-title">{title}</p>
      {children && <div className="state-body">{children}</div>}
    </div>
  );
}
