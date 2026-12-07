import { inject, Injectable, InjectionToken } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { BehaviorSubject, Subject } from "rxjs";

@Injectable({providedIn: 'root'})
export class ColorThemeService {

    private THEMES = inject(COLOR_THEMES)
    private _themeSubject = new BehaviorSubject<ColorTheme>(Object.values(this.THEMES)[0])
    theme$ = this._themeSubject.pipe(takeUntilDestroyed())

    get themes(){
        return Object.keys(this.THEMES)
    }

    get currentTheme(){
        return this._themeSubject.value
    }  

    getTheme(name: string){
        return this.THEMES[name]
    }
    set_theme(name: string){
        this._set_theme(this.THEMES[name])
    }
    private _set_theme(theme: ColorTheme){
        (['highlight', 'primary', 'secondary', 'dark'] as (keyof ColorTheme)[]).forEach(v => {
            console.log(v)
            document.documentElement.style.setProperty(`--theme-${v}`, theme[v]);
            
        })
        this._themeSubject.next(theme)
    }

    static themeAsArray(theme: ColorTheme){
        return [theme.dark, theme.secondary, theme.primary, theme.highlight]
    }
}

export interface ColorTheme{
    highlight: string
    primary: string
    secondary: string
    dark: string
}
export const COLOR_THEMES = new InjectionToken<{[key:string]:ColorTheme}>("Color themes")