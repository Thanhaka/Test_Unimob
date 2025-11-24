import { ITAObject } from "../Abstract/ITAObject";


const {ccclass, property} = cc._decorator;

@ccclass('TAHelper')
export class TAHelper
{
    @property( 
        {
            readonly: true   
        }
    )
    name: string = "";

    @property( 
        {
            readonly: true
        }
    )
    description: string = "";

    @property( 
        {

        }
    )
    add_me: boolean = false;


    @property()
    _add_confirm: boolean = false;
    
    @property(
        {
            visible() {return this.add_me;}
        }
    )
    set add_confirm(v: boolean)
    {
        this._add_confirm = v;
    }

    get add_confirm()
    {
        return this._add_confirm;
    }

    public reset()
    {
        this.add_confirm = false;
        this.add_me = false;
    }

    public static create(object: ITAObject)
    {
        let ret = new TAHelper();
        ret.name = cc.js.getClassName(object);
        ret.description = object._descripton;
        return ret;
    }
}