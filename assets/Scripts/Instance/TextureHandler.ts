const {ccclass, property} = cc._decorator;

@ccclass
export default class TextureHandler extends cc.Component 
{

    @property(
        {
            type: cc.Texture2D
        }
    )
    texture!: cc.Texture2D;

    @property(
        {
            type: cc.SpriteFrame
        }
    )
    sprite!: cc.SpriteFrame;

    protected onLoad(): void 
    {
        this.sprite.setRect(cc.rect(100, 100, 100 ,100));
        let node = new cc.Node("A");
        const v = node.addComponent(cc.Sprite);
        v.spriteFrame = this.sprite;
        this.node.addChild(node)
    }
}
