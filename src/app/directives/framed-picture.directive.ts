import { Directive, inject, Injector, Signal } from "@angular/core";
import { PNGThemePalettePipe } from "../pipes/png-theme-palette.pipe";


@Directive({
    selector: '[framed]',
    host: {
        '[style.border-image]': `'url(/frame.png) fill 12 / 24px / 12px repeat'`,
        '[style.border-style]': `'solid'`
    },
    providers: [
        PNGThemePalettePipe
    ]
})
export class FramedPictureDirective {
    imageSignal: Signal<string>

    constructor(private injector: Injector){
        // const pipe = injector.get(PNGThemePalettePipe)
        // console.log("HI")
        // this.imageSignal = toSignal(pipe.transform("/frame.png"), {initialValue: "/frame.png"})
    }
}
