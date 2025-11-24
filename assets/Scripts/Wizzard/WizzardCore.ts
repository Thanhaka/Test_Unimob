import { ExpertComponent } from "../Component/ExpertComponent";

const {ccclass, property, executeInEditMode, menu} = cc._decorator;

@ccclass
@executeInEditMode
export abstract class WizzardCore extends ExpertComponent 
{
    @property(
        {
            tooltip: ""
        }
    )
    clean_up: boolean = true;

    @property( 
        {

        }
    )
    generate: boolean = false;

    init()
    {
        if(!CC_EDITOR) this._revoke();
        else this._e_init();
    }

    protected update(dt: number): void 
    {
        if(CC_EDITOR)
        {
            this._e_update(dt);    
            this._e_generation();
        }
    }

    abstract _e_init();
    abstract _e_update(dt);
    abstract _e_generation_func();

    private _e_generation()
    {
        if(this.generate)
        {
            this.generate = false;
            this._e_generation_func();
            if(this.clean_up) this._revoke();
        }
    }

    protected _revoke(): void
    {
        this.node.removeComponent(this);
    }
}
