import { Pipe, PipeTransform } from "@angular/core";
import { PNGStreamPaletteTransform } from "../util/png/pngStreamTransform";

@Pipe({name: 'PNGRepalette'})
export class PNGRepalettePipe implements PipeTransform{
    transform(value: string, palette: string[]) {
        return fetch(value)
        // Retrieve its body as ReadableStream
        .then(response => response.body)
        // Create a gray-scaled PNG stream out of the original
        .then(rs => rs?.pipeThrough(new TransformStream(new PNGStreamPaletteTransform(palette))))
        // Create a new response out of the stream
        .then(rs => new Response(rs))
        // Create an object URL for the response
        .then(response => response.blob())
        .then(blob => URL.createObjectURL(blob))
        .catch(console.error);
    }
}