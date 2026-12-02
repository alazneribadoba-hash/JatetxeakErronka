import { Component, computed, inject, signal } from '@angular/core';
import { Jatetxea } from '../model/jatetxea';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { JatetxeakService } from '../service/jatetxeak-service';

@Component({
  imports: [RouterLink],
  selector: 'app-jatetxe-zerrenda',
  styleUrl: './jatetxe-zerrenda.css',
  templateUrl: './jatetxe-zerrenda.html',
})
export class JatetxeZerrenda {
  jatetxeakOriginSignal = signal<Jatetxea[]>([]) // Jatetxeen signala hasieratu

  service = inject(JatetxeakService)

  lurraldeak = computed(() => {
    const lurraldeak = this.jatetxeakOriginSignal().map(item => item.territory.toLowerCase()); // jatetxeakOriginSignal-en objektu guztien territory atributua lurraldeak signalean sartzen dituen map
    return [...new Set(lurraldeak)]; // Lurralde errepikatuak kentzen dira new Set-rekin
  });
   
  // Jatetxeen kopurua 
  jatetxeKop = computed(() => this.jatetxeakOriginSignal().length);

  informazioaLortu() {
    this.service.guztiak().subscribe({
      next: (erantzuna) => {
        // Se ejecuta cuando la petición tiene éxito
        this.jatetxeakOriginSignal.set(erantzuna)
        console.log(this.jatetxeakOriginSignal)
      },
      error: (error) => {
        // Se ejecuta si ocurre un error HTTP o de red
        console.error('Error en la petición:', error);
      },
      complete: () => {
        // Opcional: se ejecuta al finalizar el flujo (HttpClient completa automáticamente)
        console.log('Petición finalizada');
      }
    });
  }

  ngOnInit(): void {
    this.informazioaLortu()

  }
}
