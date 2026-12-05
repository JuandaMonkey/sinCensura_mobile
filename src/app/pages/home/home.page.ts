import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonInput, IonSelect, IonSelectOption } from '@ionic/angular';

@Component({
  selector: 'app-home-page',
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
  imports: [FormsModule, IonContent, IonInput, IonSelect, IonSelectOption],
})
export class HomePage {
  playerInputs = [''];
  intensity = 'all';
  readyMessage = '';

  get playerNames(): string[] {
    return this.playerInputs.map((name) => name.trim()).filter(Boolean);
  }

  get canStartGame(): boolean {
    return this.playerNames.length >= 2;
  }

  addPlayer(): void {
    this.playerInputs.push('');
  }

  removePlayer(index: number): void {
    if (index < 0 || index >= this.playerInputs.length) {
      return;
    }

    this.playerInputs.splice(index, 1);
    this.readyMessage = '';
  }

  startGame(): void {
    if (!this.canStartGame) {
      return;
    }

    this.readyMessage = `Configuración lista para ${this.playerNames.length} jugadores.`;
  }
}
