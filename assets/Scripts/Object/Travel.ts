const {ccclass, property} = cc._decorator;

@ccclass
export default class Travel extends cc.Component {
    @property( 
        {
            type: cc.Vec3
        }
    )
    target: cc.Vec3 = cc.v3(0, 0);

    @property(
        {
            type: cc.Node
        }
    )
    temp: cc.Node = null;

    onCollisionEnter(other, self)
    {
        
        if(other.node === this.temp)
        {
            this.node.position = this.target;
        }
    }
}
