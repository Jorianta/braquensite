import { inject, Injectable } from "@angular/core";

@Injectable({providedIn: 'root'})
export class GalleryService {
    constructor(){
        fetch("/galleries").then(v => console.log(v))
    }
}