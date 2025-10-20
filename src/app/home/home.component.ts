import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  todayDate: any;
  panelOpenState = false;
  welcomeScreenText = `Bienvenue sur le Répertoire de Contacts de Teranga Tech Renforcement !

Cette application Angular vous permet de gérer facilement vos contacts : vous pouvez ajouter, modifier ou supprimer des contacts avec leur prénom, nom, numéro de téléphone et adresse.

Nous utilisons Angular Material pour styliser tous les composants, tels que les tableaux, dialogues, cartes, champs de formulaire, boutons, barre latérale et barre d’outils, afin d’offrir une interface moderne et intuitive.

Les Reactive Forms assurent une gestion efficace des formulaires et une validation des données, pour une expérience utilisateur fluide et sans erreurs.

L’application est entièrement responsive, s’adaptant parfaitement aux ordinateurs, tablettes et smartphones, pour que vous puissiez accéder à vos contacts où que vous soyez.`;

  ngOnInit(): void {
    this.todayDate = new Date().toDateString();
  }
}
