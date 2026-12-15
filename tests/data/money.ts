export function toCents(amount: string): number {
  const m = amount.match(/\$\s*(\d+(?:\.\d{1,2})?)/);
  if (!m) throw new Error('Invalid amount: '+amount);
  const [d,f=''] = m[1].split('.');
  return Number(d)*100+Number(f.padEnd(2,'0'));
}
export function money(cents:number) { return (cents/100).toFixed(2); }
