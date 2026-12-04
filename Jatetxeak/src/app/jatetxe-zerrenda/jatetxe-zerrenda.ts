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

  lurraldeak = computed(() => {   // Lurraldeen zerrenda
    const lurraldeak = this.jatetxeakOriginSignal().map(item => item.territory.toLowerCase().trim()).filter(lurralde => lurralde !== '');
    return [...new Set(lurraldeak)];
  });

  herriak = computed(() => {
    if (this.aukeratutakoLurraldea() === ''){   // Aukeratutako lurraldearen herrien zerrenda (Lurralderik aukeratuta ez badago, herri guztiak)
      const herriak = this.jatetxeakOriginSignal().map(item => item.municipality.toLowerCase().trim()).filter(herria => herria !== '');
      return [...new Set(herriak)];
    }
    const herriak = this.jatetxeakOriginSignal().filter(herria => herria.territory.toLowerCase() === this.aukeratutakoLurraldea()).map(item => item.municipality.toLowerCase().trim()).filter(herria => herria !== '');
    return [...new Set(herriak)];
  });

  herriKop = computed(() => this.herriak().length);   // Behin lurraldearen filtroa aplikatuta agertzen den herri kopurua

  aukeratutakoLurraldea = signal<string>('');   // Lurraldearen oraingo filtroa
  aukeratutakoHerria = signal<string>('')       // Herriaren oraingo filtroa
  
  jatetxeakFiltratuak = computed(() => {      // Filtroak aplikatzeko metodoa
    const lurraldea = this.aukeratutakoLurraldea();   // Lurraldearen oraingo filtroa
    const herria = this.aukeratutakoHerria();         // Herriaren oraingo filtroa

    if (lurraldea === "" && herria === "") {  // Filtrorik ez signal osoa
      return this.jatetxeakOriginSignal();
    } else if (herria === ""){    // Lurraldea bakarrik filtratuta dago
      return this.jatetxeakOriginSignal().filter(
        item => item.territory.toLowerCase() === lurraldea.toLowerCase()
      );
    } else if (lurraldea === ""){     // Herria bakarrik filtratuta dago
      return this.jatetxeakOriginSignal().filter(
        item => item.municipality.toLowerCase().includes(herria.toLowerCase())
      );
    } else{     // Bai lurraldean bai herrian filtroak daude aplikatuta
      return this.jatetxeakOriginSignal().filter(
        item => item.territory.toLowerCase() === lurraldea.toLowerCase() && item.municipality.toLowerCase().includes(herria.toLowerCase())
      );
    }
  });

  lurraldeaAldatu(p: string) {
    this.aukeratutakoLurraldea.set(p);  // Lurraldea HTML-tik aldatzeko metodoa
  }

  herriaAldatu(p: string) {
    
    this.aukeratutakoHerria.set(p);  // Lurraldea HTML-tik aldatzeko metodoa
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