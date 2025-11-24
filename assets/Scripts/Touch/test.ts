
const {ccclass, property} = cc._decorator;

@ccclass
export default class Test extends cc.Component {

    @property({type: cc.Node})
    camera!: cc.Node;
    protected update(dt: number): void {
        let camera_pos= this.node.convertToWorldSpaceAR(this.node.getPosition()); 
        //console.log(camera_pos.x , " -- ", camera_pos.y);
        
    }
}
