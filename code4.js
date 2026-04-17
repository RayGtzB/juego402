gdjs.GameOverCode = {};
gdjs.GameOverCode.localVariables = [];
gdjs.GameOverCode.idToCallbackMap = new Map();
gdjs.GameOverCode.GDBlueButtonWithShadowObjects1= [];
gdjs.GameOverCode.GDBlueButtonWithShadowObjects2= [];
gdjs.GameOverCode.GDpjObjects1= [];
gdjs.GameOverCode.GDpjObjects2= [];
gdjs.GameOverCode.GDareariesgoObjects1= [];
gdjs.GameOverCode.GDareariesgoObjects2= [];
gdjs.GameOverCode.GDTrigger_9595izquierdaObjects1= [];
gdjs.GameOverCode.GDTrigger_9595izquierdaObjects2= [];
gdjs.GameOverCode.GDTrigger_9595derechaObjects1= [];
gdjs.GameOverCode.GDTrigger_9595derechaObjects2= [];
gdjs.GameOverCode.GDTrigger_9595abajoObjects1= [];
gdjs.GameOverCode.GDTrigger_9595abajoObjects2= [];
gdjs.GameOverCode.GDTrigger_9595arribaObjects1= [];
gdjs.GameOverCode.GDTrigger_9595arribaObjects2= [];
gdjs.GameOverCode.GDCoin_9595GoldObjects1= [];
gdjs.GameOverCode.GDCoin_9595GoldObjects2= [];
gdjs.GameOverCode.GDtxt_9595vidasObjects1= [];
gdjs.GameOverCode.GDtxt_9595vidasObjects2= [];
gdjs.GameOverCode.GDtxt_9595monedasObjects1= [];
gdjs.GameOverCode.GDtxt_9595monedasObjects2= [];
gdjs.GameOverCode.GDNewTiledSpriteObjects1= [];
gdjs.GameOverCode.GDNewTiledSpriteObjects2= [];
gdjs.GameOverCode.GDMeat1Objects1= [];
gdjs.GameOverCode.GDMeat1Objects2= [];


gdjs.GameOverCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlueButtonWithShadow"), gdjs.GameOverCode.GDBlueButtonWithShadowObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCode.GDBlueButtonWithShadowObjects1.length;i<l;++i) {
    if ( gdjs.GameOverCode.GDBlueButtonWithShadowObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCode.GDBlueButtonWithShadowObjects1[k] = gdjs.GameOverCode.GDBlueButtonWithShadowObjects1[i];
        ++k;
    }
}
gdjs.GameOverCode.GDBlueButtonWithShadowObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MenuPPal", true);
}
}

}


};

gdjs.GameOverCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameOverCode.GDBlueButtonWithShadowObjects1.length = 0;
gdjs.GameOverCode.GDBlueButtonWithShadowObjects2.length = 0;
gdjs.GameOverCode.GDpjObjects1.length = 0;
gdjs.GameOverCode.GDpjObjects2.length = 0;
gdjs.GameOverCode.GDareariesgoObjects1.length = 0;
gdjs.GameOverCode.GDareariesgoObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595izquierdaObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595izquierdaObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595derechaObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595derechaObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595abajoObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595abajoObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595arribaObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595arribaObjects2.length = 0;
gdjs.GameOverCode.GDCoin_9595GoldObjects1.length = 0;
gdjs.GameOverCode.GDCoin_9595GoldObjects2.length = 0;
gdjs.GameOverCode.GDtxt_9595vidasObjects1.length = 0;
gdjs.GameOverCode.GDtxt_9595vidasObjects2.length = 0;
gdjs.GameOverCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.GameOverCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.GameOverCode.GDMeat1Objects1.length = 0;
gdjs.GameOverCode.GDMeat1Objects2.length = 0;

gdjs.GameOverCode.eventsList0(runtimeScene);
gdjs.GameOverCode.GDBlueButtonWithShadowObjects1.length = 0;
gdjs.GameOverCode.GDBlueButtonWithShadowObjects2.length = 0;
gdjs.GameOverCode.GDpjObjects1.length = 0;
gdjs.GameOverCode.GDpjObjects2.length = 0;
gdjs.GameOverCode.GDareariesgoObjects1.length = 0;
gdjs.GameOverCode.GDareariesgoObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595izquierdaObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595izquierdaObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595derechaObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595derechaObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595abajoObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595abajoObjects2.length = 0;
gdjs.GameOverCode.GDTrigger_9595arribaObjects1.length = 0;
gdjs.GameOverCode.GDTrigger_9595arribaObjects2.length = 0;
gdjs.GameOverCode.GDCoin_9595GoldObjects1.length = 0;
gdjs.GameOverCode.GDCoin_9595GoldObjects2.length = 0;
gdjs.GameOverCode.GDtxt_9595vidasObjects1.length = 0;
gdjs.GameOverCode.GDtxt_9595vidasObjects2.length = 0;
gdjs.GameOverCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.GameOverCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.GameOverCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.GameOverCode.GDMeat1Objects1.length = 0;
gdjs.GameOverCode.GDMeat1Objects2.length = 0;


return;

}

gdjs['GameOverCode'] = gdjs.GameOverCode;
