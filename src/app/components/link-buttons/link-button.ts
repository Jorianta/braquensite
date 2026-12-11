import { Component, input } from "@angular/core";
import { LinkButton } from "../../util/util";
import { HoverExamineDirective } from "../../directives/hover-examine.directive";


@Component({
    selector: 'link-button',
    template: `
        <a [href]="button().link" target="_blank" rel="noopener">
            <img  [src]="button().imgSrc">
        </a>
    `,
    styles: `
        :host{
            perspective: 1000px;
        }
        img{
            width: 88px;
            height: 31px;
        }
    `,
    hostDirectives: [
       
    ]
})
export class LinkButtonComponent{
    button = input.required<LinkButton>()
}