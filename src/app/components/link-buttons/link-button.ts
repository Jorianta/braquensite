import { Component, input } from "@angular/core";
import { LinkButton } from "../../util/util";
import { HoverExamineDirective } from "../../directives/hover-examine.directive";


@Component({
    selector: 'link-button',
    template: `
        <a hoverExamine [examineScale]="1.5" [href]="button().link" target="_blank" rel="noopener">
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
       HoverExamineDirective
    ],
    imports: [HoverExamineDirective]
})
export class LinkButtonComponent{
    button = input.required<LinkButton>()
}