import { Component, input } from "@angular/core";
import { LinkButton } from "../../util/util";


@Component({
    selector: 'link-button',
    template: `
        <a [href]="button().link" target="_blank" rel="noopener">
            <img  [src]="button().imgSrc">
        </a>
    `,
    styles: `
        img{
            width: 88px;
            height: 31px;
        }
    `
})
export class LinkButtonComponent{
    button = input.required<LinkButton>()
}