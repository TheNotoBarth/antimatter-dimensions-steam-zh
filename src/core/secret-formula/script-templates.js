import { AutobuyerInputFunctions } from "@/components/tabs/autobuyers/AutobuyerInput";

export const automatorTemplates = {
  /**
    * List of possible data types to dynamically generate in script templates, assumed to be only string or boolean
    * {
    *  @property {String} name              String to be used as a key for entries in this object
    *  @property {String[]} boolDisplay     Strings to be displayed for true/false states for boolean inputs. If
    *   undefined, assumed to be a non-boolean input
    *  @property {Function} isValidString   A function used to test if an input string is formatted properly or not
    *  @property {Function} map             A function to be used to map the inputs to their actual values
    *   which are stored in the param object. If undefined, assumed to be no mapping
    * }
    */
  paramTypes: [
    {
      name: "tree",
      isValidString: str => {
        const validImport = TimeStudyTree.isValidImportString(str);
        const preset = str.match(/^(NAME (.{1,4})|ID (\d))$/u);
        const validPreset = preset ? (
          player.timestudy.presets.some(p => p.name === preset[2]) ||
          (Number(preset[3]) > 0 && Number(preset[3]) < 7)
        ) : false;
        return validImport || validPreset;
      },
    },
    {
      name: "integer",
      isValidString: str => AutobuyerInputFunctions.int.tryParse(str),
      map: x => Math.round(parseInt(x, 10)),
    },
    {
      name: "decimal",
      isValidString: str => AutobuyerInputFunctions.decimal.tryParse(str),
      map: x => AutobuyerInputFunctions.decimal.tryParse(x),
    },
    {
      name: "boolean",
      boolDisplay: ["是", "否"],
    },
    {
      name: "nowait",
      boolDisplay: ["继续执行", "持续购买时间研究"],
    },
    {
      name: "mode",
      boolDisplay: ["最高值的 X 倍", "距上次的秒数"],
      map: x => (x ? "mult" : "time"),
    },
  ],
  /**
    * List automator script templates, primarily used here for formatting the player UI prompts appropriately
    * so that all of the required fields show up in the proper input formats. Actual script formatting requires
    * additionally writing a method to be called in the constructor of the ScriptTemplate class
    * {
    *  @property {String} name          Key used within the constructor for ScriptTemplate objects
    *  @property {String} displayName   Localized template name shown in the automator UI
    *  @property {String} description   Text description of what the template does when used in the automator
    *  @property {Object[]} inputs      Fields of the param object which need to be filled for the template to
    *   have all the information it needs. Contains the name of the field, the type (drawn from paramTypes above),
    *   and a prompt to be shown in the UI end
    *  @property {Function} warnings    Function which checks the current game state and potentially provides
    *   warnings based on some possibly common cases which may lead to undesired behavior
    * }
    */
  scripts: [
    {
      name: "Climb EP",
      displayName: "积累永恒点数",
      description: "此脚本会反复执行永恒，并在每次永恒时尝试重新购买指定的时间研究树。" +
        "需要为自动无限与自动永恒提供自动购买器设置。脚本将循环运行，直至达到目标永恒点数。",
      inputs: [
        { name: "treeStudies", type: "tree", prompt: "或直接输入你的时间研究树" },
        { name: "treeNowait", type: "nowait", prompt: "缺少时间研究时的行为" },
        { name: "finalEP", type: "decimal", prompt: "目标永恒点数" },
        { name: "autoInfMode", type: "mode", prompt: "无限自动购买器模式" },
        { name: "autoInfValue", type: "decimal", prompt: "无限自动购买器阈值" },
        { name: "autoEterMode", type: "mode", prompt: "永恒自动购买器模式" },
        { name: "autoEterValue", type: "decimal", prompt: "永恒自动购买器阈值" },
      ],
      warnings: () => {
        const list = [];
        if (!RealityUpgrade(10).isBought) {
          list.push(`在永恒次数不足 ${formatInt(100)} 次时，此脚本无法正确设置自动购买器模式。` +
            `建议先购买现实升级“${RealityUpgrade(10).name}”，再于现实初期使用此模板。`);
        }
        // Telemechanical Process (TD/5xEP autobuyers)
        if (!RealityUpgrade(13).isBought) {
          list.push(`未购买现实升级“${RealityUpgrade(13).name}”时，此模板的效率可能较低`);
        }
        if (!Perk.ttBuySingle.isBought) {
          list.push(`除非你能不靠购买就自动生成时间之理，否则未购买复兴“${Perk.ttBuySingle.label}”时，此模板的效率可能较低`);
        }
        return list;
      },
    },
    {
      name: "Grind Eternities",
      displayName: "刷取永恒次数",
      description: "此脚本会在购买指定的时间研究树后反复执行快速永恒。" +
        "自动无限会被设为“最高值的 X 倍”并按指定的大坍缩次数触发，自动永恒则会尽快触发。脚本将循环运行，直至达到目标永恒次数。",
      inputs: [
        { name: "treeStudies", type: "tree", prompt: "或直接输入你的时间研究树" },
        { name: "treeNowait", type: "nowait", prompt: "缺少时间研究时的行为" },
        { name: "crunchesPerEternity", type: "integer", prompt: "每次永恒的大坍缩次数" },
        { name: "eternities", type: "decimal", prompt: "目标永恒次数" },
      ],
      warnings: () => {
        const list = [];
        // Eternal flow (eternity generation)
        if (RealityUpgrade(14).isBought) {
          list.push(`你已购买现实升级“${RealityUpgrade(14).name}”，可能不再需要使用此模板`);
        }
        return list;
      },
    },
    {
      name: "Grind Infinities",
      displayName: "刷取无限次数",
      description: "此脚本会购买指定的时间研究树，然后配置自动购买器以刷取无限次数。" +
        "脚本将循环运行直至达到目标无限次数；目标也可以设为储备无限次数，此时脚本会先刷满所需的无限次数，再执行一次永恒。",
      inputs: [
        { name: "treeStudies", type: "tree", prompt: "或直接输入你的时间研究树" },
        { name: "treeNowait", type: "nowait", prompt: "缺少时间研究时的行为" },
        { name: "infinities", type: "decimal", prompt: "目标无限次数" },
        { name: "isBanked", type: "boolean", prompt: "目标使用储备无限次数？" },
      ],
      warnings: () => {
        const list = [];
        if (!Perk.achievementGroup5.isBought) {
          list.push(`你在本次现实开始时不会拥有成就“${Achievement(131).name}”——在后期能储备无限次数之前，刷取无限次数的收益可能不如预期`);
        }
        // Boundless flow (infinity generation)
        if (RealityUpgrade(11).isBought) {
          list.push(`你已购买现实升级“${RealityUpgrade(11).name}”，可能不再需要使用此模板`);
        }
        return list;
      },
    },
    {
      name: "Complete Eternity Challenge",
      displayName: "完成永恒挑战",
      description: "此脚本会购买指定的时间研究树，然后解锁指定的永恒挑战。" +
        "接着会将无限自动购买器配置为你指定的设置，并进入该永恒挑战。" +
        "最后会等待直至达到目标完成次数，再触发一次永恒以完成挑战。",
      inputs: [
        { name: "treeStudies", type: "tree", prompt: "或直接输入你的时间研究树" },
        { name: "treeNowait", type: "nowait", prompt: "缺少时间研究时的行为" },
        { name: "ec", type: "integer", prompt: "永恒挑战编号" },
        { name: "completions", type: "integer", prompt: "目标完成次数" },
        { name: "autoInfMode", type: "mode", prompt: "无限自动购买器模式" },
        { name: "autoInfValue", type: "decimal", prompt: "无限自动购买器阈值" },
      ],
      warnings: () => {
        const list = [];
        if (!Perk.studyECRequirement.isBought) {
          list.push(`由于存在次级资源解锁条件，永恒挑战可能无法稳定解锁；建议先解锁复兴“${Perk.studyECRequirement.label}”再使用此模板`);
        }
        if (!Perk.studyECBulk.isBought) {
          list.push(`在未解锁批量完成永恒挑战的情况下使用此模板，可能导致脚本冗长、效率偏低且难以修改。若使用此模板，建议在解锁复兴“${Perk.studyECBulk.label}”后回来简化脚本`);
        }
        return list;
      },
    },
    {
      name: "Unlock Dilation",
      displayName: "解锁时间膨胀",
      description: "此脚本会反复执行永恒，并在每次永恒时尝试重新购买指定的时间研究树。" +
        "需要为永恒自动购买器提供设置；你的无限自动购买器将被关闭。脚本会一直循环，直至总时间之理达到解锁时间膨胀的要求，随后立即解锁时间膨胀。",
      inputs: [
        { name: "treeStudies", type: "tree", prompt: "或直接输入你的时间研究树" },
        { name: "treeNowait", type: "nowait", prompt: "缺少时间研究时的行为" },
        { name: "finalEP", type: "decimal", prompt: "目标永恒点数" },
        { name: "autoEterMode", type: "mode", prompt: "永恒自动购买器模式" },
        { name: "autoEterValue", type: "decimal", prompt: "永恒自动购买器阈值" },
      ],
      warnings: () => {
        const list = [];
        // Telemechanical Process (TD/5xEP autobuyers)
        if (!RealityUpgrade(13).isBought) {
          list.push(`未购买现实升级“${RealityUpgrade(13).name}”时，此模板的效率可能较低`);
        }
        if (!Perk.ttBuySingle.isBought) {
          list.push(`除非你能不靠购买就自动生成时间之理，否则未购买复兴“${Perk.ttBuySingle.label}”时，此模板的效率可能较低`);
        }
        return list;
      },
    },
  ]
};
