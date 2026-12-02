import { Component, signal } from '@angular/core';
import { Jatetxea } from '../model/jatetxea';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-jatetxe-zerrenda',
  styleUrl: './jatetxe-zerrenda.css',
  templateUrl: './jatetxe-zerrenda.html',
})
export class JatetxeZerrenda {
  jatetxeakOrigin= signal<Jatetxea[]>([]) // Jatetxeen signala hasieratu

  // llamar al service

  // conseguir el metodo guztiak del service

  // subscribe del metodo

  idLortu(id: string){

  }
}
