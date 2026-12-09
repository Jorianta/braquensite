import { inject, Pipe, PipeTransform } from "@angular/core";
import { PNGStreamPaletteTransform } from "../util/png/pngStreamTransform";
import { ColorTheme, ColorThemeService } from "../services/colortheme.service";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { startWith, switchMap } from "rxjs";

@Pipe({name: 'PNGPalette'})
export class PNGPalettePipe implements PipeTransform{

    transform(value: string, palette: ColorTheme) {
        let p = ['#000000'].concat(ColorThemeService.themeAsArray(palette))
       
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
            }
        );
    }
}