const { ccclass, property } = cc._decorator;

@ccclass
export default class WaterGO extends cc.Component {

    @property(cc.Node)
    border: cc.Node = null;

    @property(cc.Node)
    drop: cc.Node = null;

    available: boolean = true;

    protected onLoad(): void {
        // PhysicsConfig.initPhysicConfig(this.node, 'water');
    }

    protected start() {
        this.border.active = true;
        this.drop.active = true;
        
        let sp = this.getComponent(cc.Sprite);
        if (sp) {
            sp.enabled = false;
        }
    }

    protected onDisable(): void {
        this.unscheduleAllCallbacks();
    }
}
