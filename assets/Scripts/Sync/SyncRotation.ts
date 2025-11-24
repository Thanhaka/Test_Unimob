const {ccclass, property, executeInEditMode, menu} = cc._decorator;
@ccclass
@executeInEditMode
@menu('Sync/Rotation')
export default class SyncRotation extends cc.Component 
{
    @property( 
        {

        }
    )
    executeInEditMode: boolean = false;
    @property( 
        {
            type: cc.Node
        }
    )
    target: cc.Node = null;
    
    protected update(dt: number): void 
    {
        if(!this.executeInEditMode && CC_EDITOR) return;
        if(!this.target) return;
        let v1 = this.target.convertToWorldSpaceAR(cc.v2(0, 0));
        let v2 = this.target.convertToWorldSpaceAR(cc.v2(200, 0));
        
        let sub = v2.subtract(v1);
        let uv = cc.v2(1000, 0);
        let ag = uv.signAngle(sub);
        this.node.angle = ag * 180/3.14;
    }
}
