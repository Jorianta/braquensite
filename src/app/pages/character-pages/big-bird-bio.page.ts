import { Component } from "@angular/core";
import { CharacterBioPage as CharacterBioComponent } from "./character-bio.component";
import { RouterLink } from "@angular/router";

@Component({
    selector: "big-bird-bio",
    template: `
        <character-bio>
            <span name>Braqito</span>
            <div bio>
                Originally just a Braq Bird as a Rito from the Legend of Zelda, he has kinda become his own character. Thats about all I can say about him really.
            </div>
            <img width='159' portrait src="/portraits/big_bird.png">
            <div factoid><h3>Bird:</h3>Bird</div>
        </character-bio>
    `,
    styleUrl:'./character-bio.css',
    imports: [
    CharacterBioComponent,
]
})
export class BigBirdBioPage{

}