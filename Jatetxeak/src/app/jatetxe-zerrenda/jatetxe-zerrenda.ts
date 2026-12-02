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

  idLortu(id: string) {
    this.service.bat(id)
    
  }
  
  herriakLortu(){
    let herriak= signal<string[]>([])
    for(let jatetxe of this.jatetxeakOriginSignal()){
      
    }
  }

}
