import { inject, Pipe, PipeTransform } from "@angular/core";
import { PNGStreamPaletteTransform } from "../util/png/pngStreamTransform";
import { ColorThemeService } from "../services/colortheme.service";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { startWith, switchMap } from "rxjs";

@Pipe({name: 'PNGThemePalette'})
export class PNGThemePalettePipe implements PipeTransform{
    private colorthemes = inject(ColorThemeService)
    private theme$ = this.colorthemes.theme$.pipe(takeUntilDestroyed())
    transform(value: string) {
        
        return this.theme$.pipe(switchMap(theme => {
            // add transparency
            let p = ['#000000'].concat(ColorThemeService.themeAsArray(theme))
            return fetch(value)
                .then(response => 
                    response.body?.pipeThrough(
                        new TransformStream(new PNGStreamPaletteTransform(p))
                    ))
                .then(rs => new Response(rs))
                .then(response => response.blob())
                .then(blob => URL.createObjectURL(blob))
                .catch(() => {
                    console.error('Could not repalette image')
                    return value
                });
        }), startWith(value))

        
    }
}