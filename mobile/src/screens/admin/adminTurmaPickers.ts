/** Extrai o código da turma a partir do rótulo `COD — Nome`. */
export function codigoDaTurmaPick(label: string): string {
  return label.split(' — ')[0]?.trim() ?? '';
}
