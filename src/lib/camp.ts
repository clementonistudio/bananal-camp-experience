export const months = ['Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro'] as const;
export const weeks = [1, 2, 3, 4] as const;
export const announcement = { id: 'temporada-2027-v1', active: true, text: 'Reservas abertas para a temporada de pesca esportiva de junho a outubro de 2027.' };
export const whatsappNumber: string = '';
export const schedule = [
  { day: 'Segunda-feira', activity: 'Saída e check-in após o almoço' },
  { day: 'Terça a sexta', activity: 'Pesca das 7h às 12h e das 13h às 18h' },
  { day: 'Sábado', activity: 'Check-out após o café da manhã' },
];
export function consultationMessage(month: string, week: number) {
  if (!months.some((item) => item === month) || !weeks.some((item) => item === week)) return null;
  const ordinals = ['primeira', 'segunda', 'terceira', 'quarta'];
  return `Olá! Gostei da pousada e tenho interesse na ${ordinals[week - 1]} semana de ${month.toLowerCase()} de 2027. Pode me informar a disponibilidade e os detalhes do pacote?`;
}
export function whatsappUrl(message: string) {
  if (!/^\d{10,15}$/.test(whatsappNumber)) return null;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
export function shouldShowAnnouncement(closedId: string | null) {
  return announcement.active && closedId !== announcement.id;
}