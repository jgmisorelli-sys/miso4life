export function velocidadeMediaKmH(distanciaKm: number, duracaoMin: number): number | null {
  if (!distanciaKm || !duracaoMin) return null
  return distanciaKm / (duracaoMin / 60)
}

export function ritmoMinPorKm(distanciaKm: number, duracaoMin: number): number | null {
  if (!distanciaKm || !duracaoMin) return null
  return duracaoMin / distanciaKm
}

export function formatarRitmo(minPorKm: number): string {
  const min = Math.floor(minPorKm)
  const seg = Math.round((minPorKm - min) * 60)
  return `${min}:${String(seg).padStart(2, '0')} min/km`
}
