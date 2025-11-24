
const {ccclass, property} = cc._decorator;

@ccclass
export default class SplitBG extends cc.Component {

    @property({
        type:cc.Sprite,
        displayName: 'BG1',
        tooltip: 'Move BG1 to this node to split for device'
    })
    bg1!: cc.Sprite;

    @property({
        type:cc.Sprite,
        displayName: 'BG2',
        tooltip: 'Move BG2 to this node to split for device'
    })
    bg2!: cc.Sprite;

    @property({
        type:cc.Sprite,
        displayName: 'BG3',
        tooltip: 'Move BG3 to this node to split for device'
    })
    bg3!: cc.Sprite;

    start () {
        //cc.director.getWinSize();
        console.log(cc.director.getWinSizeInPixels());
        
    }   
}
