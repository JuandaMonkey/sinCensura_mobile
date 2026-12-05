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
  playersInput = '';
  intensity = 'all';
  readyMessage = '';

  get playerNames(): string[] {
    return this.playersInput
      .split(',')
      .map((name) => name.trim())
      .filter(Boolean);
  }

  get canStartGame(): boolean {
    return this.playerNames.length >= 2;
  }

  startGame(): void {
    if (!this.canStartGame) {
      return;
    }

    this.readyMessage = `Configuración lista para ${this.playerNames.length} jugadores.`;
  }
}
