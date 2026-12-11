import { Component, input } from "@angular/core";
import { LinkButton, worldWideURL } from "../../util/util";
import { HoverExamineDirective } from "../../directives/hover-examine.directive";


@Component({
    selector: 'copy-button',
    template: `
        <img hoverExamine [src]="button().imgSrc" [alt]="button().title" [title]="button().title" (click)="copy()">
    `,
    styles: `
        img{
            cursor: pointer;
            width: 88px;
            height: 31px;
        }
    `,
    imports: [HoverExamineDirective]
})
export class CopyButtonComponent{
    button = input.required<LinkButton>()

    copy(){
        const src = worldWideURL(this.button().imgSrc)
        const link = worldWideURL(this.button().link)
        const title = this.button().title

        navigator.clipboard.writeText(
            `<a href="${link}" target="_blank" rel="noopener" title="${title}"><img src="${src}" alt="${title}" loading="lazy"></a>`
        )
        
    }
}