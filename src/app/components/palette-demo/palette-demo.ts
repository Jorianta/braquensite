import { Component, computed, inject, input, Signal, signal, WritableSignal } from "@angular/core";
import { ColorThemeService } from "../../services/colortheme.service";
import { toSignal } from "@angular/core/rxjs-interop";
import { DashToSpacePipe } from "../../pipes/dash-to-space.pipe";
import { AsyncPipe, NgClass, TitleCasePipe } from "@angular/common";
import { PNGThemePalettePipe } from "../../pipes/png-theme-palette.pipe";
import { PNGPalettePipe } from "../../pipes/png-theme-palette.pipe copy";
import { ScaleImage } from "../scale-image.component";
import { delay, tap, timer } from "rxjs";

@Component({
    selector: 'palette-demo',
    template: `
    <div class="rocket-wrapper" (click)="activate()">
        <div class="rocket-track">
            @if(state() == "blastoff"){
                <img height=90 class="rocket blastoff" [src]="'/sprites/rocket_blastoff.png' | PNGPalette : theme() | async">
            }
            @else {
                <img height=90 class="rocket" [ngClass]="state()" [src]="'/sprites/rocket.png' | PNGPalette : theme() | async">
            }
        </div>
    </div>
    
    <!-- <img height=86 class="rocket" [src]="'/sprites/rocket_blastoff.png' | PNGPalette : theme() | async" (click)="activate()"> -->
    <div class="title-wrapper">
        <a [href]="theme().source">
        <span id="title">{{palette() | titlecase | DashToSpace}}</span>
        </a>
    </div>
    `,
    styleUrl: `./palette-demo.css`,
    imports: [
    DashToSpacePipe, TitleCasePipe, PNGPalettePipe, AsyncPipe, NgClass
]
})
export class PaletteDemo{
    private colorThemeService = inject(ColorThemeService)
    palette = input.required<string>()

    theme = computed(() => this.colorThemeService.getTheme(this.palette()))

    state: WritableSignal<"idle" | "primed" | "blastoff" | "returning"> = signal("idle")

    activate(){
        if(this.state() != "idle") return
        this.state.set('primed')

        timer(500).pipe(tap(() => this.state.set("blastoff")),
            delay(500),
            tap(() => {
                this.colorThemeService.set_theme(this.palette())
                this.state.set("returning")
            }),
            delay(500)
        ).subscribe(_ => {
            this.state.set("idle")
        })
        
    }
}