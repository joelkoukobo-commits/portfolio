import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skill-list',
  styleUrl: './skill-list.css',
  templateUrl: './skill-list.html',
})
export class SkillList {
  // Déclare une entrée nommée "competences" avec un tableau vide par défaut
  // Entrée : données qui descendent
  competences = input<string[]>([]);

  // Sortie : événement qui remonte vers le parent
  skillSelected = output<string>();
  
  // Méthode appelée lors du clic sur une compétence
  selectionnerCompetence(nom: string): void {
    // Émettre l'événement avec la valeur
    this.skillSelected.emit(nom); }
}
