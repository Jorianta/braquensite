import { Component, inject, InjectionToken, input } from "@angular/core";
import { LinkButton } from "../../util/util";
import { LinkButtonComponent } from "./link-button";
import { CopyButtonComponent } from "./copy-button";


@Component({
    selector: 'copy-carousel',
    template: `
        @for(button of buttons(); track button.imgSrc){
            <copy-button [button]="button"></copy-button>
        }
    `,
    styles: `
    :host{
        display: flex;
        justify-content: center;
    }
    `,
    imports: [
    CopyButtonComponent
]
})
export class CopyCarouselComponent{
    buttons = input.required<LinkButton[]>()
}

