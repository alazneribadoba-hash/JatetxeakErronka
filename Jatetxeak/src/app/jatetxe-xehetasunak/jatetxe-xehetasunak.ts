import { Component, inject, signal } from '@angular/core';
import { JatetxeakService } from '../service/jatetxeak-service';
import { ActivatedRoute } from '@angular/router';
import { SignalFormControl } from '@angular/forms/signals/compat';
import { Jatetxea } from '../model/jatetxea';

@Component({
  imports: [],
  selector: 'app-jatetxe-xehetasunak',
  styleUrl: './jatetxe-xehetasunak.css',
  templateUrl: './jatetxe-xehetasunak.html',
})
export class JatetxeXehetasunak {

  service = inject(JatetxeakService)

  private route = inject(ActivatedRoute);
  id = this.route.snapshot.paramMap.get('id');

  jatetxea = signal<Jatetxea | undefined>(undefined)

  
  ///////////////////// METODOAK  /////////////////////
  jatetxeaLortu() {
    if (this.id) {
      this.service.bat(this.id).subscribe({
        next: (erantzuna) => {
          // Se ejecuta cuando la petición tiene éxito
          this.jatetxea.set(erantzuna)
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
  }

  ngOnInit(): void {
    this.jatetxeaLortu()
  }

}
