import { describe, expect, it } from 'vitest';
import { announcement, consultationMessage, months, schedule, shouldShowAnnouncement, weeks, whatsappUrl } from '@/lib/camp';

describe('Regras da temporada 2027', () => {
  it('oferece junho a outubro com quatro semanas por mês', () => {
    expect(months).toEqual(['Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro']);
    expect(weeks).toEqual([1, 2, 3, 4]);
  });
  it('consulta a segunda semana de agosto de 2027', () => {
    expect(consultationMessage('Agosto', 2)).toBe('Olá! Gostei da pousada e tenho interesse na segunda semana de agosto de 2027. Pode me informar a disponibilidade e os detalhes do pacote?');
  });
  it('reflete a troca de mês sem carregar a escolha anterior', () => {
    expect(consultationMessage('Setembro', 1)).toContain('primeira semana de setembro de 2027');
    expect(consultationMessage('Novembro', 5)).toBeNull();
  });
  it('abre o WhatsApp oficial com ou sem a mensagem da semana', () => {
    expect(whatsappUrl()).toBe('https://wa.me/5563991019101');
    const message = consultationMessage('Agosto', 2);
    const url = new URL(whatsappUrl(message ?? undefined));
    expect(url.origin + url.pathname).toBe('https://wa.me/5563991019101');
    expect(url.searchParams.get('text')).toContain('segunda semana de agosto de 2027');
  });
  it('oculta o aviso fechado e mostra uma nova publicação', () => {
    expect(shouldShowAnnouncement(announcement.id)).toBe(false);
    expect(shouldShowAnnouncement('temporada-2026-v1')).toBe(true);
  });
  it('programa check-in segunda, pesca terça a sexta e check-out sábado', () => {
    expect(schedule.map((item) => item.day)).toEqual(['Segunda-feira', 'Terça a sexta', 'Sábado']);
    expect(schedule[1]?.activity).toBe('Pesca das 7h às 12h e das 13h às 18h');
  });
});
