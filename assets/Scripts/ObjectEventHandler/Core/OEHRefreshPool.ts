import {game_support} from "../../Support/GameSupport";

const {ccclass, property} = cc._decorator;

@ccclass
export default class OEHRefreshPool
{
    protected pool: string[] = [];

    private static _instance = null;

    public static getInstance()
    {
        if(OEHRefreshPool._instance) return OEHRefreshPool._instance;
        OEHRefreshPool._instance = new OEHRefreshPool();
        return OEHRefreshPool._instance;
    }

    public check(id: string)
    {
        for(const ret of this.pool)
        {
            if(id === ret)
            {
                this.doRefresh();
                return true;
            }
        }
        this.pool.push(id);
        return false;
    }

    private doRefresh()
    {
        game_support.refreshAsset('db://assets/scripts/ObjectEventHandler');
    }
}
