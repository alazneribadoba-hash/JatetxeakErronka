import { Component, computed, inject, signal } from '@angular/core';
import { Jatetxea } from '../model/jatetxea';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { JatetxeakService } from '../service/jatetxeak-service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, FormsModule],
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
  
  aukeratutakoLurraldea = signal<string>("");

  jatetxeakFiltratuak = computed(() => {
    const lurraldea = this.aukeratutakoLurraldea(); // Filtroa aplikatzen da lurralde bat aukeratu bada
    if (this.aukeratutakoLurraldea() === ""){
      return this.jatetxeakOriginSignal()
    }else{
      return this.jatetxeakOriginSignal().filter( // Signal berria bueltatzen du
        item => item.territory.toLowerCase() === lurraldea
      );
    }
  });

  lurraldeaAldatu(p: string) {
    this.aukeratutakoLurraldea.set(p);  // Lurraldea HTML-tik aldatzeko metodoa
  }

  // Jatetxeen kopurua 
  jatetxeKop = computed(() => this.jatetxeakFiltratuak().length);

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