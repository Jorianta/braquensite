import { Component } from "@angular/core";
import { BalatroFrameComponent } from "./balatro-frame/balatro-frame.component";
import { PNGThemePalettePipe } from "../pipes/png-theme-palette.pipe";
import { AsyncPipe } from "@angular/common";
import { ScaleImage } from "./scale-image.component";


@Component({
    selector: "logo-box",
    template:`
    <balatro-frame>
        <scale-image id="logo" [src]="('/logo.png' | PNGThemePalette | async) ?? '/logo.png'" [scale]="3"></scale-image>
        <scale-image draggable="false" shadow src="/logo.png" [scale]="3"></scale-image>
    </balatro-frame>
    `,
    styles: `
    :host{
        padding: 20px 0px;
        width: fit-content;
        display: flex;
        justify-content: center;
        background-color: var(--theme-primary);
    }
    
    
    `,
    standalone: true,
    imports: [BalatroFrameComponent, PNGThemePalettePipe, AsyncPipe, ScaleImage]
})
export class BannerComponent {
    
}