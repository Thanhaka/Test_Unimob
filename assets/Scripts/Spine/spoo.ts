const {ccclass, property} = cc._decorator;

@ccclass
export default class spoo extends cc.Component {

    @property(
        {
            type: sp.Skeleton
        }
    )
    ske: sp.Skeleton = null;

    onLoad()
    {
        console.log(this.ske.skeletonData);
    }
}
