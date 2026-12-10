import { Component, input } from "@angular/core";
import { LinkButton } from "../../util/util";


@Component({
    selector: 'copy-button',
    template: `
        <img [src]="button().imgSrc" [alt]="button().title" [title]="button().title" (click)="copy()">
    `,
    styles: `
        img{
            cursor: pointer;
            width: 88px;
            height: 31px;
        }
    `
})
export class CopyButtonComponent{
    button = input.required<LinkButton>()

    copy(){
        let src = this.button().imgSrc
        if(src[0] == "/")
            src = new URL(src, window.location.origin).href

        navigator.clipboard.writeText(
            `<a href="${this.button().link}" target="_blank" rel="noopener" title="${this.button().title}"><img src="${src}" alt="${this.button().title}" loading="lazy"></a>`
        )
        
    }
}