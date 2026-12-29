export type Speaker = 'sun' | 'ocean' | 'cloud' | 'mountain' | 'raindrop';
export type SceneId = 'evaporation' | 'condensation' | 'transport' | 'precipitation' | 'collection';

export type StoryLine = {
  hindiText: string;
  englishSubtitle: string;
  speaker: Speaker;
  startSec: number;
  endSec: number;
  scene: SceneId;
};

export const story: StoryLine[] = [
  {hindiText: 'नमस्ते! मेरी धूप समुद्र के पानी को गरम करती है।', englishSubtitle: 'Hello! My sunshine warms the ocean water.', speaker: 'sun', startSec: 0, endSec: 5, scene: 'evaporation'},
  {hindiText: 'अरे, मैं गरम हो रहा हूँ! मेरी भाप ऊपर उठ रही है।', englishSubtitle: 'Oh, I am warming up! My water vapor is rising.', speaker: 'ocean', startSec: 5, endSec: 10, scene: 'evaporation'},
  {hindiText: 'वाह! पानी की भाप आसमान की ओर उड़ चली!', englishSubtitle: 'Wow! Water vapor is floating up into the sky!', speaker: 'sun', startSec: 10, endSec: 15, scene: 'evaporation'},

  {hindiText: 'ठंडी हवा में भाप छोटी-छोटी बूँदें बनती है।', englishSubtitle: 'In cool air, vapor turns into tiny droplets.', speaker: 'cloud', startSec: 15, endSec: 20, scene: 'condensation'},
  {hindiText: 'हम मिलकर मुलायम, सफेद बादल बनाते हैं।', englishSubtitle: 'Together, we make a soft, fluffy cloud.', speaker: 'cloud', startSec: 20, endSec: 25, scene: 'condensation'},
  {hindiText: 'अब चलो, हवा के संग पहाड़ों तक!', englishSubtitle: 'Now let us ride the wind to the mountains!', speaker: 'cloud', startSec: 25, endSec: 30, scene: 'condensation'},

  {hindiText: 'स्वागत है, बादलो! ऊपर की हवा बहुत ठंडी है।', englishSubtitle: 'Welcome, clouds! The air up here is very cool.', speaker: 'mountain', startSec: 30, endSec: 35, scene: 'transport'},
  {hindiText: 'हम ठंडे होकर और भारी बन रहे हैं!', englishSubtitle: 'As we cool, we are getting heavier!', speaker: 'cloud', startSec: 35, endSec: 40, scene: 'transport'},
  {hindiText: 'बूँदों, नदी का रास्ता नीचे की ओर है।', englishSubtitle: 'Droplets, the river path goes downhill.', speaker: 'mountain', startSec: 40, endSec: 45, scene: 'transport'},

  {hindiText: 'टप-टप! अब बारिश बनकर नीचे गिरते हैं!', englishSubtitle: 'Pitter-patter! Now we fall as rain!', speaker: 'cloud', startSec: 45, endSec: 50, scene: 'precipitation'},
  {hindiText: 'मैं बारिश की बूँद हूँ, चलो गाते-गाते गिरें!', englishSubtitle: 'I am a raindrop. Let us sing as we fall!', speaker: 'raindrop', startSec: 50, endSec: 55, scene: 'precipitation'},
  {hindiText: 'पहाड़ों और पेड़ों को पानी मिल गया!', englishSubtitle: 'The mountains and trees have water to drink!', speaker: 'raindrop', startSec: 55, endSec: 60, scene: 'precipitation'},

  {hindiText: 'छोटी धाराएँ मिलकर नदी बनाती हैं।', englishSubtitle: 'Little streams join together to make a river.', speaker: 'mountain', startSec: 60, endSec: 65, scene: 'collection'},
  {hindiText: 'नदी मुझे वापस समुद्र तक ले आई!', englishSubtitle: 'The river has carried me back to the ocean!', speaker: 'ocean', startSec: 65, endSec: 70, scene: 'collection'},
  {hindiText: 'पानी का चक्र चलता रहता है—फिर मिलेंगे!', englishSubtitle: 'The water cycle keeps going. See you again!', speaker: 'sun', startSec: 70, endSec: 75, scene: 'collection'},
];

export const sceneOrder: SceneId[] = ['evaporation', 'condensation', 'transport', 'precipitation', 'collection'];
