import { Component, inject, InjectionToken } from "@angular/core";
import { DancingLettersComponent } from "../components/dancing-letters/dancing-letters.component";
import { SocialArrayComponent } from "../components/socials/social-array";
import { Me } from "../util/friends";
import { RouterLink } from "@angular/router";
import { CharacterFrameComponent } from "../components/character.frame.component";
import { LinkCarouselComponent } from "../components/link-buttons/link-carousel";
import { ColorThemeService } from "../services/colortheme.service";
import { PNGThemePalettePipe } from "../pipes/png-theme-palette.pipe";
import { AsyncPipe } from "@angular/common";
import { LinkButton } from "../util/util";
import { CopyCarouselComponent } from "../components/link-buttons/copy-carousel";


@Component({
    selector: 'home-page',

    styleUrl: './page.css',
    styles: `
        :host{
            position: relative;
            line-height: 1;
        }
        .emphasize{
            color: var(--theme-primary)
        }
        #header{
            width: 100%;
            display: flex;
            justify-content: space-between;
            align-content: center;
        }
        #my-portrait{
            cursor: pointer;
        }
        h4{
            margin: 0px;
        }
    `,
    template: `
        <div id="header">
            <h1><dancing-letters text='Welcome'></dancing-letters> To my cool homepage!</h1>
            <character-frame [src]="('/portraits/braq.png' | PNGThemePalette | async) || '/portraits/braq.png'" id="my-portrait"></character-frame>
        </div>
        
        <hr>
        Hello! My name is Braquen, and I am a pixel artist and professional web developer. I have done plenty of work on websites for the man, so I decided it was time I carved out my own little place on the web!
        <hr class="thin">
        Here you can find all kinds of neat little projects I am working on, like my pixel art, character design, and (soon) little games made in javascript!
        <br>
        <br>
        If you are interested in pouring over tomes of <dancing-letters text='Braq Lore'></dancing-letters>, check out my <a [routerLink]="'Characters'">character</a> page to get the scoop on all of my characters.
        <br>
        <br>
        If you would like to sample a world-famous Braq<sup>TM</sup> color palette for use in your artistic endeavours, check out <a [routerLink]="'Palettes'">palettes</a>!
        <br>
        <br>
        If you want to leave and go somewhere better than here, try my <a [routerLink]="'Friends'">friends</a> page for a gallery of other amazing artists with links to their websites and/or socials, or simply slide your eyes down slightly!
        <br>

        <h2 class="section-header">- <dancing-letters text="Button Collection"></dancing-letters> -</h2>
        <link-carousel [buttons]="linkbuttons"></link-carousel>
        <br>
        <h4 class="section-header">- Click a button to copy it! -</h4>
        <copy-carousel [buttons]="copybuttons"></copy-carousel>
        
    `,
    imports: [DancingLettersComponent, RouterLink, CharacterFrameComponent, LinkCarouselComponent, PNGThemePalettePipe, AsyncPipe, CopyCarouselComponent]
})
export class HomePage {

    mySocials = Me.socials

    linkbuttons = inject(LINK_BUTTONS)
    copybuttons = inject(MY_BUTTONS)

}

export const LINK_BUTTONS = new InjectionToken<LinkButton[]>('All the cool link buttons to show')
export const MY_BUTTONS = new InjectionToken<LinkButton[]>('All the cool link buttons to show')