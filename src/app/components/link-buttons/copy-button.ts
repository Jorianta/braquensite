import { Component, input } from "@angular/core";
import { LinkButton } from "../../util/util";


@Component({
    selector: 'copy-button',
    template: `
        <button [title]="button().title" (click)="copy()">
            <img [src]="button().imgSrc" [alt]="button().title">
        </button>
    `,
    styles: `
        img{
            width: 88px;
            height: 31px;
        }
        button{
            width: fit-content;
            height: fit-content;
        }
    `
})
export class LinkButtonComponent{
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