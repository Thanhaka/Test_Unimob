import { global_callback } from "../Callback/GlobalCallback";
import { FCBaseSpawner } from "../FastComponent/Spawner/FCBaseSpawner";

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu('Fast Component/Spawner/Looper')
export default class LooperSpawner extends FCBaseSpawner
{
    _log: string = "[LooperSpawner] Log: "
    @property(
        {
            min: 1,
            max: 100,
            tooltip: "Notice that, this shit will fuck your COMPUTER up. The best solution is create a new spawner.",
        }
    )
    numberPerSpawn: number = 1;

    @property(
        {
            min: 0
        }
    )
    spawnInterval: number = 0;

    @property(
        {

        }
    )
    stopAtWinSignal: boolean = true;

    @property(
        {

        }
    )
    stopAtLoseSignal: boolean = true;

    @property( 
        {
            type: cc.Integer,
            min: 0,
            tooltip: "`0` mean infinite."
        }
    )
    max_num: number = 0;
    


    protected init() 
    {
        super.init();
        if(this.stopAtWinSignal) global_callback.win.quickReg(this.stopSpawning, this)
        if(this.stopAtLoseSignal) global_callback.lose.quickReg(this.stopSpawning, this)
    }

    mechanic()
    {
        //this._tagId = this.safeSchedule(this.spawnIT, this.spawnInterval);
        this.schedule(this.spawnIT, this.spawnInterval);
    }

    spawnIT()
    {
        for(let i = 0; i < this.numberPerSpawn; i ++)
        {
            this.auto_stop();
            this.clone();
            console.log(this._current_num);
            
        }
    }

    _current_num: number = 0;

    auto_stop()
    {
        if(this.max_num <= 0) return;

        if(this._current_num >= this.max_num) this.stopSpawning();
        else this._current_num ++;
    }

    protected onDisable() 
    {
        this.stopSpawning()
    }

    stopSpawning()
    {
        this.unschedule(this.spawnIT)
    }
}
