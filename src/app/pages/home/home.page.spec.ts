import { describe, expect, it } from 'vitest';

import { HomePage } from './home.page';

describe('HomePage', () => {
  it('requires two player names before allowing the game to start', () => {
    const page = new HomePage();

    page.playersInput = ' Alex ';
    expect(page.canStartGame).toBe(false);
    page.startGame();
    expect(page.readyMessage).toBe('');

    page.playersInput = ' Alex, Dani ';
    expect(page.playerNames).toEqual(['Alex', 'Dani']);
    expect(page.canStartGame).toBe(true);
    page.startGame();
    expect(page.readyMessage).toBe('Configuración lista para 2 jugadores.');
  });
});
