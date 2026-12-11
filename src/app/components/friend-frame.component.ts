import { Component, computed, HostBinding, input } from "@angular/core";
import { BalatroFrameComponent } from "./balatro-frame/balatro-frame.component";
import { Friend } from "../util/util";
import { FramedPictureDirective } from "../directives/framed-picture.directive";


@Component({
    selector: "friend-frame",
    template: `
    @let url = link();
    @if(url){
        <a [href]='url ?? null' target="_blank">
            <balatro-frame>
                <img framed draggable="false" [src]="portrait()">
                <img framed draggable="false" shadow [src]="portrait()">
            </balatro-frame>
        </a>
    }
    @else{
        <balatro-frame>
            <img framed draggable="false" [src]="portrait()">
            <img framed draggable="false" shadow [src]="portrait()">
        </balatro-frame>
    }
    <h3 class='name'>{{friend().name}}</h3>
    @let title = friend().title;
    
    <div class='title'>{{title ?? ''}}</div>

    `,
    styles:`
    :host {
        color: var(--theme-dark);
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    img {
        width: 128px;
        height: 128px;
        user-drag: none;
        -webkit-user-drag: none;
        user-select: none;
        -moz-user-select: none;
        -webkit-user-select: none;
        -ms-user-select: none;

        margin: 20px;
    }
    .name{
       
        margin: 0px;
    }
    .title{
        height: 20px;
        font-size: 0.75em;
        text-wrap: wrap;
        max-width: 170px;
    }
    .title:not(:empty)::before, .title:not(:empty)::after{
        content: '"';
    }
    `,
    imports: [BalatroFrameComponent, FramedPictureDirective]
})
export class FriendFrameComponent{
    friend = input.required<Friend>()

    portrait = computed(() => {
        let portrait = this.friend().portrait ?? 'unknown';
        return `/portraits/friends/${portrait}.png`
    })
    link = computed(() => this.friend().website)
}