import { inject, Injectable, InjectionToken } from "@angular/core";

@Injectable({providedIn: 'root'})
export class ColorThemeService {

    THEMES = inject(COLOR_THEMES)


    private _set_theme(theme: ColorTheme){
        (['highlight', 'primary', 'secondary', 'dark'] as (keyof ColorTheme)[]).forEach(v => {
            console.log(v)
            document.documentElement.style.setProperty(`--theme-${v}`, theme[v]);
        })
        
    }


    constructor(){
        this._set_theme(this.THEMES['primates-at-work'])
    }
}



export interface ColorTheme{
    highlight: string
    primary: string
    secondary: string
    dark: string
}
export const COLOR_THEMES = new InjectionToken<{[key:string]:ColorTheme}>("Color themes")