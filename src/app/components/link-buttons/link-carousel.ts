import { Component, inject, InjectionToken, input } from "@angular/core";
import { LinkButton } from "../../util/util";
import { LinkButtonComponent } from "./link-button";


@Component({
    selector: 'link-carousel',
    template: `
        @for(button of buttons(); track button.imgSrc){
            <link-button [button]="button"></link-button>
        }
    `,
    styles: `
    :host{
        display: flex;
        justify-content: center;
    }
    `,
    imports:[
        LinkButtonComponent
    ]
})
export class LinkCarouselComponent{
    buttons = input.required<LinkButton[]>()
}

