const {ccclass, property} = cc._decorator;

@ccclass
export default class GiftSpawner extends cc.Component {

    @property(cc.Prefab)
    p_Gift: cc.Prefab = null;

    @property(Number)
    timeSpawner: number =0; 
    protected onLoad(): void {
        this.scheduleOnce(()=>{
            var gift = cc.instantiate(this.p_Gift);
            gift.parent = this.node;
            gift.position = cc.Vec3.ZERO;
            var rigid = gift.getComponent(cc.RigidBody);
        })
    }
}
