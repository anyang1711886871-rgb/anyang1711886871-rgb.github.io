// Meals and themed wheels share the same persistence and draw logic.
const defaultNames = ['早餐', '午餐', '晚餐', '夜宵', '家常菜', '粉面', '米饭', '轻食', '小吃', '聚餐', '烧烤', '火锅', '环球餐', '饮品', '甜点', '水果', '川湘菜', '粤菜', '日料', '韩餐', '海鲜', '素菜', '汤粥', '烘焙']
const defaultCovers = ['bao', 'bowl', 'pot', 'bbq', 'egg', 'ramen', 'rice', 'salad', 'dumpling', 'burger', 'bbq', 'pot', 'sushi', 'tea', 'cake', 'melon', 'pepper', 'steamer', 'onigiri', 'bibim', 'shrimp', 'greens', 'soup', 'croissant']
const menu = [
  '小笼包:bao 鸡蛋吐司:bread 馄饨:porridge 煎饼果子:wrap 牛肉面:ramen 豆浆:tea 煎蛋:egg 饭团:rice 玉米沙拉:salad 鸡蛋饼:wrap 叉烧包:bao 白粥:porridge 咖啡:tea 三明治:bread 米粉:noodle 鸡蛋面:ramen 皮蛋瘦肉粥:porridge 油条:bread 肉夹馍:wrap 鲜肉烧麦:dumpling 热干面:noodle 肠粉:dumpling 茶叶蛋:egg 豆腐脑:porridge 红薯:potato 鸡蛋灌饼:wrap 葱油饼:bread 南瓜粥:porridge 贝果:bread 糯米烧卖:dumpling 牛奶麦片:porridge 酸奶碗:salad',
  '牛肉面:ramen 汉堡:burger 寿司:sushi 披萨:pizza 蛋炒饭:bowl 炸鸡:chicken 饺子:dumpling 麻辣烫:pot 鸡肉卷:wrap 沙拉:salad 烤串:bbq 生煎包:bao 盖浇饭:bowl 拌面:noodle 馄饨:porridge 饭团:rice 黄焖鸡:chicken 螺蛳粉:noodle 烧鸭饭:bowl 酸菜鱼:fish 牛肉炒饭:bowl 猪脚饭:bowl 番茄意面:ramen 咖喱鸡饭:bowl 锅贴:dumpling 凉皮:noodle 重庆小面:ramen 鳗鱼饭:bowl 黑椒牛柳:bowl 排骨饭:bowl 粤式烧腊:chicken 牛肉汉堡:burger',
  '火锅:pot 日式拉面:ramen 汉堡:burger 水饺:dumpling 烤肉串:bbq 寿司:sushi 披萨:pizza 盖饭:bowl 炸鸡:chicken 牛肉卷:wrap 沙拉:salad 酸辣粉:noodle 小笼包:bao 海鲜粥:porridge 蛋炒饭:bowl 麻辣烫:pot 烤鱼:fish 干锅虾:shrimp 红烧排骨:bowl 番茄炖牛腩:pot 台式卤肉饭:bowl 兰州拉面:ramen 铁板豆腐:bbq 香菇滑鸡:chicken 石锅拌饭:bowl 沙茶面:ramen 肉末茄子:bowl 三鲜水饺:dumpling 椰子鸡:pot 红烧肉:bowl 寿喜锅:pot 冬瓜丸子汤:porridge',
  '烧烤:bbq 炸鸡:chicken 泡面:ramen 奶茶:tea 披萨:pizza 馄饨:porridge 汉堡:burger 麻辣烫:pot 寿司:sushi 关东煮:pot 饺子:dumpling 烤冷面:noodle 鸡肉卷:wrap 黄油吐司:bread 蛋炒饭:bowl 饭团:rice 小龙虾:shrimp 炸串:bbq 炒河粉:noodle 蛋挞:cake 烤生蚝:fish 烤鸡翅:chicken 烤红薯:potato 猪肚粥:porridge 钵钵鸡:bbq 冰粉:ice 生煎:bao 臭豆腐:bbq 担担面:ramen 凉拌藕片:salad 肥肠粉:noodle 香辣蟹:shrimp',
  '番茄炒蛋:egg 鱼香肉丝:bowl 麻婆豆腐:bowl 清蒸鲈鱼:fish 宫保鸡丁:chicken 地三鲜:salad 冬瓜排骨汤:porridge 土豆炖牛腩:pot 蒜蓉西兰花:salad 木耳炒肉:bowl 可乐鸡翅:chicken 蒸水蛋:egg 酸辣土豆丝:potato 糖醋里脊:bowl 白灼虾:shrimp 小炒肉:bowl 凉拌黄瓜:salad 家常豆腐:bowl 红烧茄子:bowl 芹菜香干:salad 回锅肉:bowl 韭菜炒蛋:egg 葱烧带鱼:fish 西红柿蛋汤:porridge 蒜苔炒肉:bowl 蚝油生菜:salad 香煎鸡腿:chicken 腊肉炒笋:bowl 香菇青菜:salad 虾仁炒蛋:shrimp 莲藕排骨:pot 肉末蒸蛋:egg',
  '番茄鸡蛋面:ramen 桂林米粉:noodle 葱油拌面:noodle 越南河粉:ramen 牛肉粉:noodle 日式荞麦面:noodle 云南米线:ramen 炸酱面:noodle 武汉热干面:noodle 红油抄手:dumpling 柳州螺蛳粉:noodle 豚骨拉面:ramen 酸汤面:ramen 河南烩面:noodle 岐山臊子面:ramen 海鲜乌冬:ramen 刀削面:noodle 杂酱米线:ramen 重庆酸辣粉:noodle 广式云吞面:ramen 沙县拌面:noodle 肥牛拉面:ramen 南昌拌粉:noodle 朝鲜冷面:ramen 干炒牛河:noodle 猪脚粉:ramen 延吉拌面:noodle 羊肉粉:ramen 花甲粉:noodle 油泼面:noodle 扁豆焖面:noodle 蟹黄面:ramen',
  '照烧鸡饭:bowl 扬州炒饭:bowl 日式饭团:rice 烤肉拌饭:bowl 腊味煲仔饭:pot 咖喱牛肉饭:bowl 海南鸡饭:chicken 寿司拼盘:sushi 番茄牛腩饭:bowl 黄油蒜香饭:bowl 土豆焖饭:pot 台式肉燥饭:bowl 海鲜炒饭:shrimp 菠萝炒饭:bowl 梅菜扣肉饭:bowl 蒲烧鳗鱼饭:fish 鸡蛋盖饭:egg 猪排饭:bowl 鸡腿饭:chicken 黑椒牛肉饭:bowl 盐焗鸡饭:bowl 双拼烧腊饭:bowl 羊肉抓饭:bowl 广式滑蛋饭:egg 菌菇烩饭:bowl 意式焗饭:pot 茄汁鸡肉饭:bowl 三文鱼饭:fish 亲子丼:egg 紫菜包饭:sushi 叉烧饭:bowl 豆角焖饭:pot',
  '鸡胸肉沙拉:salad 牛油果吐司:bread 金枪鱼卷:wrap 虾仁沙拉:shrimp 玉米鸡蛋:egg 鸡蛋三明治:bread 五谷饭团:rice 水果酸奶:berry 藜麦沙拉:salad 全麦鸡肉卷:wrap 糙米饭:bowl 南瓜杂粮碗:salad 豆腐蔬菜汤:porridge 西蓝花虾仁:shrimp 烤土豆:potato 凯撒沙拉:salad 牛肉蔬菜碗:salad 鸡丝凉面:noodle 菠菜蛋饼:egg 三文鱼沙拉:fish 番茄黄瓜:salad 海苔糙米卷:sushi 香煎龙利鱼:fish 芦笋鸡胸:chicken 牛油果沙拉:salad 燕麦酸奶杯:berry 鹰嘴豆泥:salad 水煮蛋:egg 紫薯泥:potato 鸡肉贝果:bread 南瓜浓汤:porridge 蘑菇蔬菜卷:wrap',
  '章鱼小丸子:bbq 煎饺:dumpling 鸡蛋仔:bread 肉夹馍:wrap 炸鸡排:chicken 钵仔糕:cake 炸薯条:fries 冰糖葫芦:berry 铁板鱿鱼:bbq 葱包烩:wrap 驴肉火烧:bread 凉面:noodle 狼牙土豆:potato 桂花糕:cake 章鱼烧:bbq 酸辣凉皮:noodle 烤肠:bbq 臭豆腐:bbq 锅盔:bread 红糖糍粑:cake 灌汤包:bao 炸酥肉:chicken 牛肉馅饼:bread 麻辣鸭脖:chicken 炸春卷:wrap 鸡汁豆腐串:bbq 椒盐蘑菇:fries 脆皮年糕:bbq 咖喱鱼蛋:bbq 葱油饼:bread 手抓饼:wrap 花生汤:porridge',
  '川味火锅:pot 北京烤鸭:chicken 海鲜大排档:shrimp 韩式烤肉:bbq 粤式茶楼:dumpling 意式餐厅:pizza 日料店:sushi 新疆菜:bbq 东北铁锅炖:pot 泰国菜:shrimp 港式茶餐厅:bread 西北菜:ramen 粤菜:fish 江浙菜:bowl 潮汕牛肉锅:pot 云南菜:noodle 湖南菜:bowl 砂锅粥:porridge 自助烤肉:bbq 铜锅涮肉:pot 农家菜:salad 烤鱼店:fish 海鲜自助:shrimp 炭火烤串:bbq 烤全羊:bbq 牛排馆:bbq 特色私房菜:bowl 川菜馆:pot 小龙虾馆:shrimp 东南亚菜:salad 墨西哥餐厅:wrap 露营野餐:burger',
  '烤羊肉串:bbq 烤茄子:salad 蒜蓉扇贝:fish 蜜汁鸡翅:chicken 烤玉米:bbq 烤大虾:shrimp 烤土豆片:potato 烤牛肉串:bbq 烤面筋:bbq 烤秋刀鱼:fish 烤金针菇:salad 烤鸡腿:chicken 烤五花肉:bbq 烤豆皮:bbq 烤鱿鱼须:bbq 烤年糕:bbq 烤韭菜:salad 烤馒头片:bread 烤鸡胗:bbq 烤香菇:salad 烤鸡软骨:bbq 烤羊排:bbq 烤鲳鱼:fish 烤青椒:salad 烤猪蹄:bbq 烤肉丸:bbq 烤鸭舌:chicken 烤南瓜:potato 烤鸡心:bbq 烤牛筋:bbq 烤蟹柳:shrimp 烤腰子:bbq',
  '番茄锅:pot 羊肉锅:pot 酸汤鱼锅:fish 虾滑锅:shrimp 椰子鸡锅:chicken 菌菇锅:pot 牛油麻辣锅:pot 日式寿喜烧:pot 潮汕牛肉:pot 酸菜白肉锅:pot 韩式部队锅:pot 胡椒猪肚鸡:chicken 冬阴功锅:shrimp 豆乳锅:pot 老北京涮肉:pot 番茄牛尾锅:pot 清汤羊蝎子:pot 云南菌子锅:pot 海鲜粥底锅:shrimp 麻辣鱼锅:fish 花胶鸡锅:chicken 榴莲鸡煲:pot 酸萝卜鸭锅:pot 贵州酸汤锅:pot 串串香:bbq 泰式海鲜锅:shrimp 羊杂锅:pot 重庆九宫格:pot 羊肚菌鸡汤:chicken 清汤鱼片锅:fish 猪骨锅:pot 泡菜豆腐锅:pot',
  '墨西哥卷:wrap 玛格丽特披萨:pizza 韩式炸鸡:chicken 泰式炒粉:noodle 法式可丽饼:bread 三文鱼寿司:sushi 双层汉堡:burger 印度咖喱:pot 冬阴功汤:shrimp 牛肉塔可:wrap 意式肉酱面:noodle 越南春卷:wrap 新加坡叻沙:ramen 马来沙爹串:bbq 德式烤肠:bbq 欧姆蛋:egg 夏威夷拌饭:bowl 日式蛋包饭:egg 西班牙海鲜饭:shrimp 韩式冷面:noodle 土耳其烤肉:bbq 芝士焗龙虾:shrimp 炸鱼薯条:fries 希腊沙拉:salad 奶油意粉:noodle 巴西烤肉:bbq 日式章鱼烧:bbq 意式薄饼:pizza 印尼炒饭:bowl 法棍三明治:bread 日式天妇罗:shrimp 蒲烧鳗鱼:fish',
  '珍珠奶茶:tea 冰美式:coffee 柠檬茶:juice 西瓜汁:melon 芋泥波波:tea 燕麦拿铁:coffee 鲜橙汁:orange 草莓奶昔:berry 芝士葡萄:grape 浓香可可:coffee 茉莉奶绿:tea 桃桃乌龙:juice 百香果茶:juice 生椰拿铁:coffee 满杯橙子:orange 杨枝甘露:juice 港式奶茶:tea 青提气泡水:grape 鲜榨苹果汁:apple 红豆奶茶:tea 抹茶拿铁:coffee 柚子茶:juice 桂花乌龙:tea 酸梅汤:juice 柠檬苏打:juice 香草拿铁:coffee 芒果冰沙:ice 椰子水:juice 红茶拿铁:tea 冷萃咖啡:coffee 蓝莓酸奶:grape 冰糖雪梨:juice',
  '草莓蛋糕:cake 香草冰淇淋:ice 葡式蛋挞:bread 提拉米苏:cake 红豆双皮奶:porridge 甜甜圈:donut 芒果布丁:cake 抹茶冰淇淋:ice 芋圆仙草:porridge 舒芙蕾:cake 黑森林蛋糕:cake 巧克力曲奇:donut 奶油泡芙:bread 榴莲千层:cake 芋泥麻薯:bao 黄油华夫饼:bread 椰汁西米露:porridge 巴斯克蛋糕:cake 酸奶冰沙:ice 马卡龙:donut 杨枝甘露:juice 巧克力慕斯:cake 铜锣烧:bread 蓝莓芝士:cake 椰奶小方:cake 芒果班戟:wrap 糯米糍:bao 桂花酒酿:porridge 红豆冰:ice 香蕉可丽饼:wrap 抹茶卷:cake 花生汤圆:porridge',
  '西瓜:melon 草莓:berry 青提:grape 苹果:apple 橙子:orange 香蕉:banana 葡萄:grape 猕猴桃:kiwi 哈密瓜:melon 柚子:orange 水蜜桃:apple 桑葚:grape 金桔:orange 荔枝:berry 芭蕉:banana 火龙果:melon 油桃:apple 山竹:grape 芒果:orange 蓝莓:grape 樱桃:berry 香瓜:melon 梨:apple 菠萝:orange 树莓:berry 车厘子:berry 红提:grape 牛油果:kiwi 杨梅:berry 百香果:kiwi 砂糖橘:orange 枇杷:orange',
  '水煮牛肉:pepper 剁椒鱼头:fish 辣子鸡:chicken 口水鸡:chicken 麻辣香锅:pot 酸豆角肉末:bowl 椒麻虾:shrimp 干煸豆角:salad 蒜泥白肉:pepper 农家一碗香:egg 泡椒牛蛙:pot 红油耳片:pepper 夫妻肺片:pepper 干锅花菜:pot 香辣鸡杂:chicken 腊味合蒸:steamer 毛血旺:pot 擂椒皮蛋:egg 豆瓣鱼:fish 小炒黄牛肉:pepper 锅巴肉片:bowl 香辣跳水鱼:fish 湘西小炒肉:pepper 砂锅鸡杂:pot 粉蒸肉:steamer 小炒攸县香干:pepper 钵子鱼:fish 子姜鸭:chicken 豆豉辣椒:pepper 川味凉粉:noodle 酸辣鸡胗:chicken 东安子鸡:chicken',
  '虾饺皇:dumpling 白切鸡:chicken 清蒸石斑:fish 豉汁排骨:steamer 叉烧拼烧鹅:chicken 沙茶牛肉煲:pot 鲜虾肠粉:shrimp 砂锅生滚粥:porridge 蜜汁叉烧:chicken 红米肠:dumpling 广式烧卖:steamer 萝卜糕:cake 金沙流沙包:bao 酱香凤爪:chicken 豉油皇炒面:noodle 蚝油牛肉:bowl 滑蛋虾仁:shrimp 干煎鲳鱼:fish 蒜蓉蒸扇贝:steamer 啫啫鸡煲:pot 明炉烧鹅:chicken 梅菜蒸鲩鱼:fish 姜葱炒蟹:shrimp 白灼菜心:salad 云吞捞面:noodle 柱侯牛腩:pot 腊味芋头糕:cake 客家酿豆腐:bowl 茶皇虾:shrimp 脆皮乳鸽:chicken 蚝烙:egg 榄菜肉末豆角:salad',
  '炙烤三文鱼:fish 海苔饭团:onigiri 照烧鸡腿:chicken 鲜虾天妇罗:shrimp 叉烧拉面:ramen 厚蛋烧:egg 牛肉寿喜烧:pot 握寿司:sushi 鳗鱼手卷:onigiri 海鲜丼:bowl 土豆可乐饼:potato 荞麦冷面:noodle 关西大阪烧:egg 唐扬鸡块:chicken 炭烤青花鱼:fish 鲑鱼茶泡饭:porridge 味噌拉面:ramen 日式炸猪排:bowl 炸虾卷:sushi 炭火烧鸟:bbq 海带味噌汤:porridge 咖喱乌冬:ramen 炙烧鳗鱼:fish 明太子饭团:onigiri 日式牛丼:bowl 日式煎饺:dumpling 玉子寿司:sushi 日式炖肉:pot 盐烤鸡皮串:bbq 土豆沙拉:salad 鲣鱼乌冬:noodle 鳕鱼西京烧:fish',
  '牛肉石锅饭:bibim 泡菜汤:pot 芝士年糕:pepper 紫菜饭卷:sushi 韩式烤五花:bbq 韩式拌冷面:noodle 蒜香炸鸡:chicken 海鲜葱饼:egg 参鸡汤:pot 大酱汤:pot 韩式炸酱面:noodle 辣白菜炒饭:bibim 铁板鸡排:chicken 韩式烤牛肉:bbq 泡菜煎饼:egg 金枪鱼饭团:onigiri 辣牛肉汤:pot 芝士肋排:bbq 嫩豆腐锅:pot 辣炒章鱼:pepper 炸酱年糕:bowl 部队拉面:ramen 蔬菜拌饭:bibim 干拌粉丝:noodle 包菜猪肉:salad 韩式蒸蛋:egg 糖醋肉:bowl 辣炒鱿鱼:pepper 酱烤鸡翅:chicken 韩式鱼糕串:bbq 雪浓汤:pot 芝士玉米:salad',
  '油焖大虾:shrimp 清蒸梭子蟹:crab 香煎三文鱼:fish 蒜香花甲:pot 芝士焗虾:shrimp 香辣鱿鱼:pepper 葱油鲈鱼:fish 海胆蒸蛋:egg 椒盐皮皮虾:shrimp 蒜蓉粉丝虾:shrimp 黑椒蟹:crab 酱爆蛏子:pot 红烧带鱼:fish 茄汁大虾:shrimp 鲍鱼捞饭:bowl 豉汁蒸鳗:fish 咖喱炒蟹:crab 海鲜年糕煲:pot 砂锅鱼头:pot 海鲜米线:noodle 石斑鱼汤:fish 扇贝蒸粉丝:steamer 蒜蓉大龙虾:shrimp 鱼片粥:porridge 鲜虾水饺:dumpling 蟹粉豆腐:crab 香煎黄花鱼:fish 青口贝烩饭:bowl 椒盐鱿鱼:fries 海鲜烩面:ramen 砂锅鲍鱼:pot 盐水虾:shrimp',
  '清炒时蔬:greens 干锅土豆:potato 凉拌木耳:salad 蒜蓉空心菜:greens 素三鲜饺子:dumpling 菌菇豆腐煲:pot 红烧冬瓜:bowl 素炒米粉:noodle 凉拌腐竹:salad 酱烧杏鲍菇:bowl 清炒莴笋:greens 素什锦:salad 醋溜白菜:greens 干煎豆腐:bowl 素炒年糕:bowl 白灼芥蓝:greens 香菇菜包:bao 丝瓜毛豆:greens 素炒山药:bowl 素烧茄子:salad 炝炒圆白菜:greens 南瓜焖饭:bowl 清炒荷兰豆:greens 凉拌海带:salad 荷塘小炒:salad 椒盐杏鲍菇:fries 孜然土豆:potato 三色藜麦饭:bowl 清蒸南瓜:steamer 番茄豆腐汤:soup 花生菠菜:greens 素炒河粉:noodle',
  '玉米排骨汤:soup 八宝粥:porridge 紫菜蛋花汤:egg 鲜虾粥:shrimp 山药鸡汤:chicken 番茄菌菇汤:soup 红枣小米粥:porridge 鲫鱼豆腐汤:fish 海带排骨汤:soup 绿豆粥:porridge 花生红豆粥:porridge 蟹肉粥:crab 香菇鸡丝粥:chicken 菠菜猪肝汤:soup 鱼丸汤:fish 冬瓜虾皮汤:shrimp 山药小米粥:porridge 枸杞乌鸡汤:chicken 萝卜牛骨汤:soup 皮蛋牛肉粥:porridge 菌菇浓汤:soup 酸辣汤:pepper 红薯粥:potato 燕麦南瓜粥:porridge 莲子银耳羹:porridge 萝卜老鸭汤:pot 牛肉丸汤:soup 瘦肉生菜粥:greens 鱼头豆腐汤:fish 羊肉萝卜汤:soup 青菜豆腐羹:greens 丝瓜蛋汤:egg',
  '黄油可颂:croissant 肉松面包:bread 蓝莓麦芬:cake 原味贝果:donut 抹茶吐司:bread 草莓丹麦酥:berry 芝士蛋糕:cake 盐面包:croissant 巧克力可颂:croissant 法式长棍:bread 核桃欧包:bread 黄桃派:cake 葡萄干司康:grape 红豆面包:bao 海盐卷:croissant 椰蓉面包:bread 碱水结:donut 蔓越莓曲奇:berry 榛果巧克力派:cake 菠萝包:bao 牛奶吐司:bread 肉桂卷:donut 奶酪软欧:bread 杏仁可颂:croissant 蒜香法棍:bread 香蕉麦芬:banana 草莓泡芙:berry 芝士贝果:donut 杂粮吐司:bread 奶黄酥:cake 芋泥吐司:bread 苹果派:apple'
].map(line => line.split(' ').map(item => item.split(':')))
const icons = []
menu.forEach(list => list.forEach(item => { if(!icons.includes(item[1])) icons.push(item[1]) }))
function currentMeal(hour) {
  return hour < 5 || hour >= 21 ? 3 : hour < 10 ? 0 : hour < 16 ? 1 : 2
}
function shuffled(items, random) {
  const a = items.slice()
  for(let i=a.length-1; i>0; i--){
    const j=Math.floor(random()*(i+1))
    const t=a[i]; a[i]=a[j]; a[j]=t
  }
  return a
}
function fresh() {
  return {lists:menu.map(items=>({items:items.map(([name,art])=>({name,art,on:true})), batch:items.slice(0,8).map(x=>x[0])})),history:[],custom:[]}
}
function safeName(name){
  return typeof name === 'string' && name.trim().length > 0 && name.length<=12 && !/[\u0000-\u001f\ud800-\udfff]/u.test(name)
}
function validList(list){
  return list && Array.isArray(list.items) &&
    list.items.every(o=>o && safeName(o.name) && icons.includes(o.art)) &&
    Array.isArray(list.batch) && list.batch.length>=2 && list.batch.length<=8 &&
    list.batch.every((n,i)=>list.batch.indexOf(n)===i && list.items.some(o=>o.name===n && o.on))
}
function valid(db){
  return db && Array.isArray(db.lists) && [4,16,menu.length].includes(db.lists.length) &&
    db.lists.every(validList) && Array.isArray(db.history) &&
    db.history.every(o=>o && safeName(o.name) && icons.includes(o.art))
}
function findArt(name){
  for(const row of menu){
    const match=row.find(item=>item[0]===name)
    if(match)return match[1]
  }
  const hints=[['面粉','ramen'],['饭','bowl'],['虾','shrimp'],['鱼','fish'],['锅','pot'],['包','bao'],
    ['茶','tea'],['鸡','chicken'],['饺','dumpling'],['菜','greens'],['汤粥','soup'],['辣','pepper']]
  const pair=hints.find(([chars])=>Array.from(chars).some(c=>name.includes(c)))
  return pair?pair[1]:'rice'
}
function pad(n){return n<10?'0'+n:String(n)}
function stamp(t){
  return t.getFullYear()+'/'+pad(t.getMonth()+1)+'/'+pad(t.getDate())+' '+pad(t.getHours())+':'+pad(t.getMinutes())
}
function createGame({load,save,view,toast,random=Math.random,now=()=>new Date(),duration=3250,vibrate=()=>{}}){
  let db
  try {db=load()} catch(e) {}
  if(!valid(db)) db=fresh()
  // Keep saved choices, including dishes explicitly unchecked in the four-wheel version.
  if(db.lists.length<menu.length){
    const defaults=fresh()
    if(db.lists.length===4)db.lists.forEach((list,i)=>{
      const names=list.items.map(x=>x.name)
      list.items.push(...defaults.lists[i].items.filter(x=>!names.includes(x.name)))
    })
    db.lists.push(...defaults.lists.slice(db.lists.length))
  }
  db.custom=Array.isArray(db.custom)?db.custom.filter(x=>validList(x)&&safeName(x.title)&&x.title.length<=4):[]
  const builtins=menu.length
  function categories(){
    return {
      meals:defaultNames.concat(db.custom.map(c=>c.title)),
      covers:defaultCovers.concat(db.custom.map(c=>c.items[0].art))
    }
  }
  const state={...categories(),builtins,all:db.all!==false,meal:currentMeal(now().getHours()),page:'',angle:0,duration,busy:false,icons,food:null}
  let last='',timer
  const list=()=>state.meal<builtins?db.lists[state.meal]:db.custom[state.meal-builtins]
  function notify(patch={}){
    Object.assign(state,patch)
    view(patch)
  }
  function persist(){
    try {save(db);return true} catch(e){return false}
  }
  function wheel() {
    const {batch,items}=list()
    const options=batch.map((name,slot)=>({slot,
      name, label:name.length>4 ? Array.from(name).slice(0,3).join('')+'…' : name,
      art:items.find(x=>x.name===name).art
    }))
    return {options, total:items.filter(x=>x.on).length, count:options.length, angle:0,busy:false,page:'',food:null}
  }
  function edit(items,priority=[]){
    notify({draft:items,enabled:items.filter(x=>x.on).length,priority})
  }
  function refresh(message){
    last=''
    notify({...categories(),meal:state.meal,...wheel()})
    toast(persist()?message:'无法保存，仅本次打开有效')
  }
  function spin(){
    if(state.busy)return
    // Choose the winner uniformly first. In full-menu mode the 8 visible slots
    // are a sample, so show the selected dish and seven other dishes when spinning.
    let options=state.options
    if(state.all && state.total>state.count){
      const names=list().items.filter(o=>o.on).map(o=>o.name)
      const choices=names.filter(n=>n!==last)
      const winner=choices[Math.floor(random()*choices.length)]
      const others=shuffled(names.filter(n=>n!==winner),random).slice(0,state.count-1)
      list().batch=shuffled([winner,...others],random)
      options=wheel().options
      startSpin(options,options.find(o=>o.name===winner))
    }else{
      const choices=options.filter(x=>x.name!==last)
      startSpin(options,choices[Math.floor(random()*choices.length)])
    }
  }
  function startSpin(options,food){
    const landing=(360-options.indexOf(food)*360/state.count)%360
    const angle=state.angle+360*5+((landing-state.angle%360+360)%360)
    notify({busy:true,angle,page:'',food:null,options})
    timer=setTimeout(()=>{
      last=food.name
      notify({busy:false,page:'result',food})
      vibrate()
    },duration+80)
  }
  const actions={
    themes(){notify({page:'themes'})},
    newTheme(){notify({page:'newTheme',title:'',entries:''})},
    title(value){state.title=value},
    entries(value){state.entries=value},
    create(){
      const title=state.title.trim()
      if(!safeName(title)||title.length>4)return toast('请输入 1 到 4 个字的转盘名')
      if(state.meals.includes(title))return toast('已有同名转盘，换个名字吧')
      const names=state.entries.split(/[,，、；;\n\r]+/).map(s=>s.trim()).filter(Boolean)
      if(names.some(n=>!safeName(n)))return toast('每个选项限 12 个字')
      if(names.length>96)return toast('每个转盘最多 96 项')
      const items=names.filter((n,i)=>names.indexOf(n)===i).map(name=>({name,art:findArt(name),on:true,custom:true}))
      if(items.length<2)return toast('请填写至少两个不同的选项')
      db.custom.push({title,items,batch:items.slice(0,8).map(o=>o.name)})
      state.meal=builtins+db.custom.length-1
      refresh('转盘已创建')
    },
    askRemove(){
      if(state.meal>=builtins)notify({page:'removeTheme'})
    },
    cancelRemove(){notify({page:'edit'})},
    removeTheme(){
      if(state.meal<builtins || state.page!=='removeTheme')return
      db.custom.splice(state.meal-builtins,1)
      state.meal=currentMeal(now().getHours())
      refresh('转盘已删除')
    },
    scope(n){
      db.all=n===1
      notify({all:db.all})
      persist()
    },
    select(index){
      if(index===state.meal || !state.meals[index])return actions.close()
      last=''
      state.meal=index
      notify(Object.assign({meal:index},wheel()))
    },
    shuffle(){
      const {items,batch}=list()
      const names=items.filter(x=>x.on).map(x=>x.name)
      const other=shuffled(names.filter(n=>!batch.includes(n)),random)
      const kept=shuffled(batch,random)
      const next=shuffled(other.concat(kept).slice(0,8),random)
      if(next.every((n,i)=>batch[i]===n))next.push(next.shift())
      list().batch=next
      refresh(other.length?'换好啦，转一转吧':'已重新排列菜单')
    },
    spin,
    confirm(){
      if(!state.food)return
      db.history.unshift({name:state.food.name,art:state.food.art,meal:state.meals[state.meal],date:stamp(now())})
      db.history=db.history.slice(0,100)
      notify({food:null,page:''})
      toast(persist()?'已记下这顿 · '+db.history[0].name:'无法保存，仅本次打开有效')
    },
    history(){notify({page:'history',history:db.history})},
    askClear(){notify({page:'clear'})},
    clear(){db.history=[];actions.history();toast(persist()?'记录已清空':'本地记录清除失败')},
    close(){notify({page:'',food:null})},
    edit(){
      edit(list().items.map(x=>Object.assign({},x)))
      notify({page:'edit',input:'',art:'rice'})
    },
    toggle(i){
      const items=state.draft.slice()
      items[i]=Object.assign({},items[i],{on:!items[i].on})
      edit(items,[items[i].name,...state.priority.filter(x=>x!==items[i].name)])
    },
    remove(i){edit(state.draft.filter((_,j)=>j!==i),state.priority)},
    art(i){notify({art:icons[i]})},
    input(s){state.input=s},
    add(){
      const name=state.input.trim()
      if(!safeName(name))return toast('请填写 1 到 12 个字的菜名')
      if(state.draft.some(x=>x.name===name))return toast('菜单里已经有这道菜啦')
      if(state.draft.length>=96)return toast('每类最多 96 项，先删掉几个吧')
      edit([{name,art:state.art,on:true,custom:true},...state.draft],[name,...state.priority])
      notify({input:''})
    },
    save(){
      if(state.input.trim())return toast('请先点加号添加，或清空输入框')
      if(state.enabled<2)return toast('至少选两道菜才能转哦')
      const items=state.draft
      const active=items.filter(x=>x.on).map(x=>x.name)
      const order=state.priority.concat(list().batch,active)
      const batch=order.filter((n,i)=>active.includes(n)&&order.indexOf(n)===i).slice(0,8)
      Object.assign(list(),{items,batch})
      refresh('菜单已保存')
    },
    invite(){
      const text=state.food?share().title:'今天'+state.meals[state.meal]+'吃什么？'+state.options.map(x=>x.name).join('、')+'，你选哪个？'
      notify({page:'invite',returnPage:state.page,text})
    },
    back(){notify({page:state.returnPage||''})}
  }
  function share(){
    const food=state.food
    // Custom indexes only have meaning on the creator's device.
    const shareMeal=state.meal<builtins?state.meal:currentMeal(now().getHours())
    if(food){
      return {title:'这顿吃'+food.name+'，一起吗？',path:'/pages/home/home?meal='+shareMeal+'&dish='+encodeURIComponent(food.name)+'&art='+food.art}
    }
    return {title:'今天吃什么？来转一下，看看你吃啥！',path:'/pages/home/home?meal='+shareMeal}
  }
  return {
    start(query={}){
      if(/^\d{1,2}$/.test(String(query.meal)) && Number(query.meal)<builtins)state.meal=Number(query.meal)
      Object.assign(state,wheel())
      let name=''
      try {name=decodeURIComponent(query.dish||'')}catch(e){name=query.dish}
      if(safeName(name)){
        state.food={name,art:icons.includes(query.art)?query.art:'rice'}
        state.page='friend'
      }
      view(Object.assign({},state))
    },
    do(action,value){if(!state.busy && Object.prototype.hasOwnProperty.call(actions,action))actions[action](value)},
    share,
    stop(){clearTimeout(timer)}
  }
}
if(typeof module!=='undefined')module.exports={createGame,currentMeal,fresh}
