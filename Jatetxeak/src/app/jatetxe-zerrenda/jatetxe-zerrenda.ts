import { Component, computed, inject, signal } from '@angular/core';
import { Jatetxea } from '../model/jatetxea';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { JatetxeakService } from '../service/jatetxeak-service';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  imports: [RouterLink, FormsModule,NgxPaginationModule ],
  selector: 'app-jatetxe-zerrenda',
  styleUrl: './jatetxe-zerrenda.css',
  templateUrl: './jatetxe-zerrenda.html',
})
export class JatetxeZerrenda {
  jatetxeakOriginSignal = signal<Jatetxea[]>([]) // Jatetxeen signala hasieratu

  service = inject(JatetxeakService)

 lurraldeak = computed(() => {
  const lurraldeak = this.jatetxeakOriginSignal().map(item => item.territory.toLowerCase().trim()).filter(lurralde => lurralde !== '');
  return [...new Set(lurraldeak)];
});

  aukeratutakoLurraldea = signal<string>('');

  jatetxeakFiltratuak = computed(() => {
    const lurraldea = this.aukeratutakoLurraldea();

    if (lurraldea === "") {
      return this.jatetxeakOriginSignal();
    } else {
      return this.jatetxeakOriginSignal().filter(
        item => item.territory.toLowerCase() === lurraldea.toLowerCase()
      );
    }
  });

  lurraldeaAldatu(p: string) {
    this.aukeratutakoLurraldea.set(p);  // Lurraldea HTML-tik aldatzeko metodoa
  }

  // Jatetxeen kopurua 
  jatetxeKop = computed(() => this.jatetxeakFiltratuak().length);

  //Orriak aldatzeko
  orriZenbakia = signal(1);
  elementuKop = 10;

  informazioaLortu() {
    this.service.guztiak().subscribe({
      next: (erantzuna) => {
        // Exekutatzen da eskaera ondo ateratzen denean
        this.jatetxeakOriginSignal.set(erantzuna)
        console.log(this.jatetxeakOriginSignal)
      },
      error: (error) => {
        // Exekutatzen da sarearen edo http-ren errorea badago
        console.error('Errorea eskaeran: ', error);
      }
    });
  }

  ngOnInit(): void {
    this.informazioaLortu()
  }
}