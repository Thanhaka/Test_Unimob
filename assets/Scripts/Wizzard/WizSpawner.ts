import FCBallSpawner from "../FastComponent/Spawner/FCBallSpawner";
import LooperSpawner from "../FastComponent/Spawner/FCLooperSpawner";
import SpawnRect from "../FastComponent/Spawner/SpawnRect";
import { WizzardCore } from "./WizzardCore";

const {ccclass, property, menu} = cc._decorator;

enum SpawnType
{
    LOOPER,
    BASE
}

@ccclass("WizBaseSpawnerSetup")
class WizBaseSpawnerSetup 
{
    @property( { visible() {return true;}, min: 1, type: cc.Integer} )
    spawn_num: number = 30;

    @property()
    pre_delay: number = 0;

    @property()
    is_start_up: boolean = true;
}

@ccclass("WizLooperSpawnerSetup")
class WizLooperSpawnerSetup extends WizBaseSpawnerSetup
{
    @property( { visible() {return true;}, min: 0} )
    interval: number = 0;
}

@ccclass
@menu('Wizzard/Spawner')
export default class WizSpawner extends WizzardCore
{

    @property(
        {
            type: cc.Enum(SpawnType)
        }
    )
    spawner_type: SpawnType = SpawnType.LOOPER;

    @property(
        {
            visible() {return this.spawner_type === SpawnType.LOOPER;}
        }
    )
    looper: WizLooperSpawnerSetup = new WizLooperSpawnerSetup();

    @property(
        {
            visible() {return this.spawner_type === SpawnType.BASE;}
        }
    )
    base: WizBaseSpawnerSetup = new WizBaseSpawnerSetup();

    _e_init() 
    {

    }

    _e_update(dt: any) 
    {

    }

    _e_generation_func() 
    {
        let spawn_rect = new cc.Node("SpawnRect");        
        let rect = spawn_rect.addComponent(SpawnRect);

        this.node.addChild(spawn_rect);

        this._construct_spawner(rect);
    }

    private _construct_spawner(sr: SpawnRect)
    {
        switch(this.spawner_type)
        {
            case SpawnType.LOOPER:
                this._construct_looper(sr);
                break;
            case SpawnType.BASE:
                this._construct_ball_spawner(sr);
                break;
        }
    }

    private _construct_looper(rect: SpawnRect)
    {
        let ls = this.node.addComponent(LooperSpawner);
        this.node.name = "Looper Spawner";
        ls.numberPerSpawn = this.looper.spawn_num;
        ls.spawnInterval = this.looper.interval;
        ls.preDelayExecuting = this.looper.pre_delay;
        ls.isStartup = this.looper.is_start_up;
        ls.spawnRect = rect;
    }

    private _construct_ball_spawner(rect: SpawnRect)
    {
        let bs = this.node.addComponent(FCBallSpawner);
        this.node.name = "Base Spawner";
        bs.number = this.base.spawn_num;
        bs.isStartup = this.base.is_start_up;
        bs.preDelayExecuting = this.base.pre_delay;
        bs.spawnRect = rect;
    }

    preException(): void 
    {

    }
}
