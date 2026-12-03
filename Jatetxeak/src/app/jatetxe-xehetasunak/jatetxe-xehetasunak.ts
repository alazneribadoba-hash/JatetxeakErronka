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
          this.jatetxea.set(erantzuna)
        },
        error: (error) => {
         
          console.error('Errorea petizioan:', error);
        },
        complete: () => {
          console.log('Petizioa amaituta');
        }
      });
    }
  }

  ngOnInit(): void {
    this.jatetxeaLortu()
  }

  irekiWeba() {
    const web = this.jatetxea()?.web;
    if (web) {
      window.open(web, '_blank', 'noopener'); 
      // _blank = Nabigatzaileari esaten dio lehioa berria irekitzeko
      // noopener = Fitxa berria guztiz isolatuta irekitzen da, eta ezin du zure aplikazioan ezer ukitu edo aldatu.

    }
  }

  irekiMaps() {
    const jatetxea = this.jatetxea();
    if (!jatetxea) return;

    const helbidea = `${jatetxea.address}, ${jatetxea.municipality}`;
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(helbidea)}`, '_blank');
    //encodeURIComponent =  Testu bat interneteko helbide (URL) batean sartzeko prestatzen eta garbitzen duena.
  }

}
