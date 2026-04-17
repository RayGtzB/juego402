gdjs.MenuPPalCode = {};
gdjs.MenuPPalCode.localVariables = [];
gdjs.MenuPPalCode.idToCallbackMap = new Map();
gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1= [];
gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects2= [];
gdjs.MenuPPalCode.GDpjObjects1= [];
gdjs.MenuPPalCode.GDpjObjects2= [];
gdjs.MenuPPalCode.GDareariesgoObjects1= [];
gdjs.MenuPPalCode.GDareariesgoObjects2= [];
gdjs.MenuPPalCode.GDTrigger_9595izquierdaObjects1= [];
gdjs.MenuPPalCode.GDTrigger_9595izquierdaObjects2= [];
gdjs.MenuPPalCode.GDTrigger_9595derechaObjects1= [];
gdjs.MenuPPalCode.GDTrigger_9595derechaObjects2= [];
gdjs.MenuPPalCode.GDTrigger_9595abajoObjects1= [];
gdjs.MenuPPalCode.GDTrigger_9595abajoObjects2= [];
gdjs.MenuPPalCode.GDTrigger_9595arribaObjects1= [];
gdjs.MenuPPalCode.GDTrigger_9595arribaObjects2= [];
gdjs.MenuPPalCode.GDCoin_9595GoldObjects1= [];
gdjs.MenuPPalCode.GDCoin_9595GoldObjects2= [];
gdjs.MenuPPalCode.GDtxt_9595vidasObjects1= [];
gdjs.MenuPPalCode.GDtxt_9595vidasObjects2= [];
gdjs.MenuPPalCode.GDtxt_9595monedasObjects1= [];
gdjs.MenuPPalCode.GDtxt_9595monedasObjects2= [];
gdjs.MenuPPalCode.GDNewTiledSpriteObjects1= [];
gdjs.MenuPPalCode.GDNewTiledSpriteObjects2= [];
gdjs.MenuPPalCode.GDMeat1Objects1= [];
gdjs.MenuPPalCode.GDMeat1Objects2= [];


gdjs.MenuPPalCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("BlueButtonWithShadow"), gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1.length;i<l;++i) {
    if ( gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1[k] = gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1[i];
        ++k;
    }
}
gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Escena1", true);
}
}

}


};

gdjs.MenuPPalCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1.length = 0;
gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects2.length = 0;
gdjs.MenuPPalCode.GDpjObjects1.length = 0;
gdjs.MenuPPalCode.GDpjObjects2.length = 0;
gdjs.MenuPPalCode.GDareariesgoObjects1.length = 0;
gdjs.MenuPPalCode.GDareariesgoObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595izquierdaObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595izquierdaObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595derechaObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595derechaObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595abajoObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595abajoObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595arribaObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595arribaObjects2.length = 0;
gdjs.MenuPPalCode.GDCoin_9595GoldObjects1.length = 0;
gdjs.MenuPPalCode.GDCoin_9595GoldObjects2.length = 0;
gdjs.MenuPPalCode.GDtxt_9595vidasObjects1.length = 0;
gdjs.MenuPPalCode.GDtxt_9595vidasObjects2.length = 0;
gdjs.MenuPPalCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.MenuPPalCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.MenuPPalCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.MenuPPalCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.MenuPPalCode.GDMeat1Objects1.length = 0;
gdjs.MenuPPalCode.GDMeat1Objects2.length = 0;

gdjs.MenuPPalCode.eventsList0(runtimeScene);
gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects1.length = 0;
gdjs.MenuPPalCode.GDBlueButtonWithShadowObjects2.length = 0;
gdjs.MenuPPalCode.GDpjObjects1.length = 0;
gdjs.MenuPPalCode.GDpjObjects2.length = 0;
gdjs.MenuPPalCode.GDareariesgoObjects1.length = 0;
gdjs.MenuPPalCode.GDareariesgoObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595izquierdaObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595izquierdaObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595derechaObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595derechaObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595abajoObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595abajoObjects2.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595arribaObjects1.length = 0;
gdjs.MenuPPalCode.GDTrigger_9595arribaObjects2.length = 0;
gdjs.MenuPPalCode.GDCoin_9595GoldObjects1.length = 0;
gdjs.MenuPPalCode.GDCoin_9595GoldObjects2.length = 0;
gdjs.MenuPPalCode.GDtxt_9595vidasObjects1.length = 0;
gdjs.MenuPPalCode.GDtxt_9595vidasObjects2.length = 0;
gdjs.MenuPPalCode.GDtxt_9595monedasObjects1.length = 0;
gdjs.MenuPPalCode.GDtxt_9595monedasObjects2.length = 0;
gdjs.MenuPPalCode.GDNewTiledSpriteObjects1.length = 0;
gdjs.MenuPPalCode.GDNewTiledSpriteObjects2.length = 0;
gdjs.MenuPPalCode.GDMeat1Objects1.length = 0;
gdjs.MenuPPalCode.GDMeat1Objects2.length = 0;


return;

}

gdjs['MenuPPalCode'] = gdjs.MenuPPalCode;
