import {NumericCallerHelper} from "../../Component/ExtendObjects";

const {ccclass} = cc._decorator;

@ccclass
export class NummericCallerPooling
{
    private static _intance_: NummericCallerPooling = null;

    public static instance()
    {
        if(!NummericCallerPooling._intance_) 
        {
            let ret = new NummericCallerPooling();
            ret.init();
            NummericCallerPooling._intance_ = ret;
        }
        return NummericCallerPooling._intance_;
    }

    init()
    {

    }

    private _pool_: Map<string, NumericCallerHelper> = new Map<string, NumericCallerHelper>();

    /**
     * @description 
     * | 
     *
     */
    register(target: NumericCallerHelper | {id: string, target: NumericCallerHelper})
    {
        let id = "";
        let tg: NumericCallerHelper;

        if( target instanceof NumericCallerHelper )
        {
            id = target.id;
            tg = target;
        }
        else 
        {
            id = target.id;
            tg = target.target;
        }

        if( !this._pool_.has(id) ) this._pool_.set(id, tg);
        else console.warn('The `NumericCallerHelper` with the id: ' + id + ' has been registered.');

        return this._pool_.get(id);
    }

    public get(id: string): NumericCallerHelper
    {
        return this._pool_.has(id) ? this._pool_.get(id) : null;
    }

    reset_all()
    {
        this._pool_.forEach( (v, k) => v.reset() )
    }

    
}
