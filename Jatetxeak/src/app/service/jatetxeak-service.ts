import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Jatetxea } from '../model/jatetxea';


@Injectable({
  providedIn: 'root' 
})

export class JatetxeakService {
    private http = inject(HttpClient)

    //Jatetxe GUZTIAK ematen diguna
    guztiak(){
        return this.http.get<Jatetxea[]>("http://localhost:3000/locations")
    }

    // Jatetxe BAT itzultzen du Id-aren arabera
    bat(id: string){
        return this.http.get<Jatetxea>(`http://localhost:3000/locations/${id}`);
    }
}