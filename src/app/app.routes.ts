import { Routes } from '@angular/router';
import { HomePage } from './pages/Home.component';
import { GalleryPage } from './pages/Gallery.component';
import { GamesPage } from './pages/Games.component';
import { CharactersGallery, CharactersPage } from './pages/Characters.component';
import { BraqBioPage } from './pages/character-pages/braq-bio.page';
import { BraqBirdBioPage } from './pages/character-pages/braq-bird-bio.page';
import { TeenyTinyBioPage } from './pages/character-pages/teeny-tiny-bio.page';
import { DarrylBioPage } from './pages/character-pages/darryl-bio.page';
import { BigBirdBioPage } from './pages/character-pages/big-bird-bio.page';
import { FriendsPage } from './pages/Friends.component';
import { PalettesPage } from './pages/Palettes.component';

export const routes: Routes = [
    {
        path: '',
        component: HomePage
    },
    {
        path: 'Palettes',
        component: PalettesPage
    },
    {
        path: 'Games',
        component: GamesPage
    },
    {
        path: 'Characters',
        component: CharactersPage,
        children: [
            {
                path: '',
                component: CharactersGallery,
            },
            {
                path: 'Braq',
                loadComponent: () => BraqBioPage
            },
            {
                path: 'Braq_Bird',
                loadComponent: () => BraqBirdBioPage
            },
            {
                path: 'Teeny_and_Tiny',
                loadComponent: () => TeenyTinyBioPage
            },
            {
                path: 'Darryl',
                loadComponent: () => DarrylBioPage
            },
            {
                path: 'Big_Bird',
                loadComponent: () => BigBirdBioPage
            },
        ]
    },
    {
        path: 'Friends',
        component: FriendsPage,
    },
    

];
