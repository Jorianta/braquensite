import { Component } from "@angular/core";
import { CharacterFrameComponent } from "../components/character.frame.component";
import { RouterLink } from "@angular/router";
import { DancingLettersComponent } from "../components/dancing-letters/dancing-letters.component";
import { PaletteDemo } from "../components/palette-demo/palette-demo";

@Component({
    selector: 'palettes-page',
    template: `
        <h1 id="header">- <dancing-letters text="Palettes"></dancing-letters> -</h1>
        When I make pixel art I usually source my color palettes from <a href="https://lospec.com/palette-list" target="_blank">Lospec</a>. It's a great resource for cool color palettes, even for non-pixel artists!
        <br>
        <br>
        You may have noticed while checking out my art, I usually like to work in 2-bit (that is, 4 color) palettes. I find that this restriction pushes me to be creative with
        the way I use colors, and also makes choosing what color to use for a particular part of a piece much easier. The style forces me to stop seeing the colors as they are but instead how they 
        interact with each other, and the contrast between them. From there I can create light and shadow, and then create shape and form, and then create goofy characters, lol. I am not just in the buisness of working with these palettes,
        though; I have created and posted a few of my own 2-bit color palettes to Lospec for the use of the greater pixel-pushing public!
        <br>
        <br>
        You can find a sample of some of my palettes below. Click a rocket to try one out!
        <hr>
        <div id="gallery">
            <palette-demo palette="bicycle"></palette-demo>
            <palette-demo palette="primates-at-work"></palette-demo>
            <palette-demo palette="big-top"></palette-demo>
            <palette-demo palette="lost-woods"></palette-demo>
            <palette-demo palette="agent"></palette-demo>
            <palette-demo palette="americana"></palette-demo>
            <palette-demo palette="slurry-gb"></palette-demo>
        </div>
        <hr>

        I've made some other, non-2-bit palettes as well, which you can find on <a href="https://lospec.com/braquen" target="_blank">my Lospec</a>!
    `,
    imports: [
        DancingLettersComponent, PaletteDemo
    ],
    styleUrl: `page.css`,
    styles: `
    #header{
        text-align: center;
    }
    #gallery{
        justify-content: space-evenly;
        align-items: start;
        display: flex;
        flex-wrap: wrap;
    }
    character-frame{
        margin: 20px;
    }
    `
    
})
export class PalettesPage {
    
}