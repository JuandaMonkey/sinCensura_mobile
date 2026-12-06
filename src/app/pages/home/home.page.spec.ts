import { describe, expect, it } from 'vitest';

import { HomePage } from './home.page';

describe('HomePage', () => {
  it('adds and removes player inputs', () => {
    const page = new HomePage();

    page.playerInputs[0] = ' Alex ';
    expect(page.canStartGame).toBe(false);
    page.startGame();
    expect(page.readyMessage).toBe('');
    page.removePlayer(0);
    expect(page.playerInputs).toEqual([]);

    page.addPlayer();
    page.playerInputs[0] = ' Alex ';
    page.addPlayer();
    page.playerInputs[1] = ' Dani ';
    expect(page.playerNames).toEqual(['Alex', 'Dani']);
    expect(page.canStartGame).toBe(true);
    page.startGame();
    expect(page.readyMessage).toBe('Configuración lista para 2 jugadores.');

    page.removePlayer(0);
    expect(page.playerNames).toEqual(['Dani']);
    expect(page.canStartGame).toBe(false);
    expect(page.readyMessage).toBe('');
  });
});
