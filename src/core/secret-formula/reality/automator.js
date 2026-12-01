import { automatorTemplates } from "../script-templates";

export const automator = {
  categoryNames: [
    "时间研究",
    "事件触发",
    "修改设置",
    "信息",
    "脚本流程",
  ],
  commands: [
    {
      id: 0,
      isUnlocked: () => true,
      keyword: "STUDIES RESPEC",
      category: 0,
      syntax: `<b>studies respec</b>`,
      description: `此命令会开启重置选项，在下一次手动或自动永恒时重置你的时间研究。请注意，该命令本身并不会执行永恒；
        请确保已开启自动购买器或手动运行 ETERNITY 命令（不过 ETERNITY 命令本身就内置了 respec 选项）。`,
      examples: [
        `studies respec`,
      ]
    },
    {
      id: 1,
      isUnlocked: () => true,
      keyword: "STUDIES LOAD",
      category: 0,
      syntax: `<b>studies</b> [nowait] <b>load id</b> <u>selector</u><br>
        <b>studies</b> [nowait] <b>load name</b> <u>name</u>`,
      description: `加载一个时间研究预设，效果等同于点击时间研究标签页中的对应按钮。`,
      sections: [
        {
          name: "输入参数",
          items: [
            {
              header: "<i>nowait</i>",
              description: `
                如果包含此项，自动机将在尽可能多地购买时间研究后直接继续执行后续命令。默认情况下（即不加 "nowait"），
                该命令会无限重复执行当前行，直到预设中的所有时间研究全部购买完毕；如果不小心，这可能会导致自动机无限卡住。
              `
            },
            {
              header: "<i>selector</i>",
              description: `
                按槽位编号查找并加载指定的时间研究预设。槽位从左到右编号为 1 到 6。`
            },
            {
              header: "<i>name</i>",
              description: "按预设名称查找并加载指定的时间研究预设。名称区分大小写。"
            },
          ]
        }
      ],
      examples: [
        `studies load id 2`,
        `studies load name ANTI`,
        `studies nowait load name dil`,
      ]
    },
    {
      id: 2,
      isUnlocked: () => true,
      keyword: "STUDIES PURCHASE",
      category: 0,
      syntax: `<b>studies</b> [nowait] <b>purchase <u>study_list</u></b>`,
      description: "购买时间研究列表中指定的时间研究。",
      sections: [
        {
          name: "输入参数",
          items: [
            {
              header: "<i>nowait</i>",
              description: `
                如果包含此项，自动机将在尽可能多地购买时间研究后直接继续执行后续命令。默认情况下（即不加 "nowait"），
                该命令会无限重复执行当前行，直到列表中的所有时间研究全部购买完毕；如果不小心，这可能会导致自动机无限卡住。
              `
            },
            {
              header: "<i>study_list</i>",
              description: `
                此处支持导出的时间研究树格式，即以逗号分隔的时间研究 ID 列表。该命令还支持更灵活的写法，
                额外允许使用研究范围（例如 <u>11-62</u>）以及以下别名：<br>
                <blockquote><b>antimatter, infinity, time, active, passive, idle, light, dark</b></blockquote>
                也可以用变量名代替整个时间研究列表（详见常量定义面板），但在这种情况下不能使用简写范围和别名。`
            },
          ]
        }
      ],
      examples: [
        "studies nowait purchase 11,21,31",
        "studies purchase 11-62, antimatter, 111, idle",
        "studies nowait purchase ec6Studies",
      ]
    },
    {
      id: 3,
      isUnlocked: () => true,
      keyword: "PRESTIGE",
      category: 1,
      syntax: `
        <b>infinity</b> [nowait]<br>
        <b>eternity</b> [nowait] [respec]<br>
        <b>reality</b> [nowait] [respec]`,
      description: `若条件允许，则触发无限、永恒或现实重置；否则自动机将在此命令处等待，直到可以触发为止。
        如果你发现脚本经常卡在这条命令上，可能是某个自动购买器在自动机执行到本行之前就已经触发了重置——
        请考虑使用 <i>nowait</i>，或使用 AUTO 命令调整自动购买器设置。`,
      sections: [
        {
          name: "修饰符",
          items: [
            {
              header: "<i>nowait</i>",
              description: `
                如果包含此项，在无法触发重置的情况下（例如身处永恒挑战中且尚未达到目标），自动机将直接继续执行下一条命令，
                而不是反复尝试本条命令。
              `
            },
            {
              header: "<i>respec</i>",
              description: `
                对于非无限重置，在触发重置时同时执行对应的重置操作。<br>
                永恒：重置时间研究并永恒。<br>
                现实：卸下符文并现实。
              `
            },
          ]
        }
      ],
      examples: [
        "infinity",
        "eternity respec",
        "reality nowait",
      ]
    },
    {
      id: 4,
      isUnlocked: () => true,
      keyword: "UNLOCK",
      category: 1,
      syntax: "<b>unlock</b> [nowait] <u>feature</u>",
      description: "解锁指定的永恒挑战或时间膨胀。",
      sections: [
        {
          name: "修饰符",
          items: [
            {
              header: "<i>nowait</i>",
              description: `
                如果包含此项，即使解锁失败，自动机也会继续执行下一条命令。默认情况下，自动机将持续尝试执行此命令，
                直到解锁成功。
              `
            },
          ]
        }
      ],
      examples: [
        "unlock dilation",
        "unlock ec7"
      ]
    },
    {
      id: 5,
      isUnlocked: () => true,
      keyword: "START",
      category: 1,
      syntax: `
        <b>start</b> ec<u>N</u><br>
        <b>start</b> dilation`,
      description: `开始指定的永恒挑战或膨胀永恒。如果指定的永恒挑战尚未解锁，此命令还会尝试先将其解锁，
        但不会对时间膨胀执行此操作（请使用 UNLOCK 命令解锁时间膨胀）。如果你已经处于指定的永恒挑战或膨胀永恒中，
        再次运行此命令不会产生任何效果；否则，自动机将持续尝试开始该永恒，直到成功为止。`,
      examples: [
        "start ec12",
        "start dilation"
      ]
    },
    {
      id: 6,
      isUnlocked: () => true,
      keyword: "AUTO",
      category: 2,
      syntax: `<b>auto infinity</b> [setting]<br>
        <b>auto eternity</b> [setting]<br>
        <b>auto reality</b> [setting]`,
      description: `开启或关闭重置自动购买器，并允许你修改它们的设置。如果省略设置项，此命令将切换自动购买器的开关状态：
        原本开启则关闭，原本关闭则开启。<b>如果你尝试修改尚未拥有的自动购买器或设置，此命令将不会生效。</b>`,
      sections: [
        {
          name: "设置项",
          items: [
            {
              header: "<i>on</i> | <i>off</i>",
              description: "开启或关闭指定的自动购买器。",
            },
            {
              header: "<u><i>number</i></u> <u><i>time units</i></u>",
              description: `仅适用于无限和永恒。开启自动购买器，并将其设置为按指定时间间隔触发。`
            },
            {
              header: "<u><i>number</i></u> x highest",
              description: `仅适用于无限和永恒。开启自动购买器，并将其设置为“最高值的 X 倍”模式。`
            },
            {
              header: "<i><u>number</u> <u>currency</u></i>",
              description: `开启自动购买器，并将其设置为在达到特定数量时触发。货币类型必须与自动购买器类型一致（IP、EP 或 RM）。
                对现实自动购买器而言，这将选择“现实机器”模式。符文等级模式无法通过自动机修改或设置，只能手动调整。`,
            },
          ]
        }
      ],
      examples: [
        "auto infinity on",
        "auto eternity off",
        "auto infinity 30s",
        "auto eternity 10 seconds",
        "auto eternity 1e100 x highest"
      ]
    },
    {
      id: 7,
      isUnlocked: () => BlackHole(1).isUnlocked,
      keyword: "BLACK HOLE",
      category: 2,
      syntax: "<b>black hole</b> <u>state</u>",
      description: `开启或关闭黑洞的加速效果。在黑洞变为永久激活之前，通过自动机开启黑洞并不会跳过从关闭到最高速度的渐进加速过程。`,
      examples: [
        "black hole on",
        "black hole off",
      ]
    },
    {
      id: 8,
      isUnlocked: () => Enslaved.isUnlocked,
      keyword: "STORE GAME TIME",
      category: 2,
      syntax: "<b>store game time</b> <u>action</u>",
      description: `切换黑洞是否正在储存游戏时间，同时也允许使用已储存的游戏时间。`,
      sections: [
        {
          name: "操作",
          items: [
            {
              header: "<i>on</i> | <i>off</i>",
              description: `
                开启或关闭储存游戏时间。
              `
            },
            {
              header: "<i>use</i>",
              description: `
                使用所有已储存的游戏时间。不会改变储存时间的开启/关闭状态。
              `
            }
          ]
        }
      ],
      examples: [
        "store game time on",
        "store game time off",
        "store game time use",
      ]
    },
    {
      id: 9,
      isUnlocked: () => true,
      keyword: "NOTIFY",
      category: 3,
      syntax: "<b>notify</b> \"<u>text</u>\"",
      description: `将指定文本作为文字通知显示在右上角，其位置和样式与自动存档、成就/升级解锁等其他通知相同。
        当你不在自动机标签页时，此命令可用于查看自动机的运行状态。`,
      examples: [
        "notify \"Dilation reached\"",
        "notify \"ECs completed\""
      ]
    },
    {
      id: 10,
      isUnlocked: () => true,
      keyword: "添加注释",
      category: 3,
      syntax: "<b>#</b> text<br><b>//</b> text",
      description: `允许你在脚本中为自己留下备注。这有助于整理脚本结构，或标记脚本各部分的用途，
        使其比单纯的命令更具可读性。如果你希望更轻松地跟踪脚本步骤，注释会非常实用。`,
      sections: [
        {
          name: "注意事项",
          items: [
            {
              header: "<i>行内注释</i>",
              description: `
                自动机不支持将注释放在已有可执行代码的同一行末尾。例如，单行 "studies load name TDI // Load push"
                会被视为无效命令。在这种情况下，你需要将注释移到自动机中单独的一行。
              `
            },
            {
              header: "<i>执行速度</i>",
              description: `
                添加注释不会拖慢脚本运行速度，因为注释在执行时会被完全跳过，不计入运行命令数。
                例如，即使你在第 20–40 行写了很长的注释说明，自动机在执行时仍会<i>立即</i>从第 19 行跳到第 41 行。
              `
            },
          ]
        }
      ],
      examples: [
        "# get 1e20 before starting ec1",
        "// this loop alternates dilation and pushing"
      ]
    },
    {
      id: 11,
      isUnlocked: () => true,
      keyword: "WAIT",
      category: 4,
      syntax: "<b>wait</b> <u>condition</u>",
      description: `强制自动机等待某个条件或事件成立。如果需要等待一段固定时间，请改用 PAUSE 命令。`,
      sections: [
        {
          name: "可用条件",
          items: [
            {
              header: "<i>comparison</i>（比较语句）",
              description: `
                等待直到该比较语句为真。请参阅“比较语句格式”条目，了解如何正确输入此选项。
              `
            },
            {
              header: "<i>prestige</i>（重置事件）",
              description: `
                等待直到指定的重置（无限、永恒或现实）被对应的自动购买器触发。该重置必须发生在执行到此命令<i>之后</i>；
                如果自动购买器在执行到此命令<i>之前</i>就已经触发，你的脚本可能会卡住。
              `
            },
            {
              header: "<i>black hole (state)</i>（黑洞状态）",
              description: `
                等待直到黑洞处于指定状态。有效的状态输入为 "off"、"bh1" 和 "bh2"，
                分别对应没有任何黑洞处于激活状态、至少第一个黑洞处于激活状态，以及两个黑洞都处于激活状态。
              `
            }
          ]
        }
      ],
      examples: [
        "wait am >= 1e308",
        "wait pending completions >= 5",
        "wait ec9 completions >= 4",
        "wait infinity",
        "wait black hole bh1",
      ]
    },
    {
      id: 12,
      isUnlocked: () => true,
      keyword: "PAUSE",
      category: 4,
      syntax: "<b>pause</b> <u>interval</u>",
      description: `让自动机暂停推进并停止执行后续命令一段指定时间。请注意，如果暂停时长短于自动机的执行间隔，
        自动机将等到下一次执行刻（tick）后再继续推进。`,
      examples: [
        "pause 10s",
        "pause 1 minute",
        "pause 34 seconds"
      ],
      sections: [
        {
          name: "时间间隔格式",
          items: [
            {
              header: "<i>指定时间间隔</i>",
              description: `此命令接受的时间单位包括毫秒（"ms"）、秒（"s"、"sec" 或 "seconds"）、
                分钟（"m"、"min" 或 "minutes"）和小时（"h" 或 "hours"）。不能只输入一个数字而不带单位，必须指定时间单位。`,
            },
            {
              header: "<i>已定义的常量</i>",
              description: `也可以改用已定义的常量（详见常量定义面板）。常量所定义的数值默认以秒为单位。`
            },
          ]
        },
        {
          name: "其他说明",
          items: [
            {
              header: "<i>离线进度的副作用</i>",
              description: `由于离线进度期间的游戏刻数有限，此命令在离线结算中可能会出现不理想的表现。
                在线时 1 秒的暂停通常包含 20–30 个游戏刻，但在结算数小时的离线进度时可能只占 1 个游戏刻，
                这可能不足以积累后续脚本所需的资源。`,
            },
            {
              header: "<i>替代方案</i>",
              description: `使用 WAIT 等其他命令可以按特定资源数量进行等待，从而确保游戏达到预期状态后再继续执行后续步骤。`
            },
            {
              header: "<i>手动跳过</i>",
              description: `如果你不想等完整个指定时间，可以通过单步前进一行（使指针移至下一行）然后恢复执行，
                手动强制自动机跳过 PAUSE 命令。如果你经常需要这样做，建议修改你的脚本。`
            }
          ]
        }
      ]
    },
    {
      id: 13,
      isUnlocked: () => true,
      keyword: "IF",
      category: 4,
      syntax: `<b>if</b> <u>condition</u> {<br>
        <blockquote>commands</blockquote>
        }`,
      description: `定义自动机脚本中的一个内部代码块，仅当执行到此行时指定的比较条件为真，才会执行块内命令。
        如果比较条件为假，自动机将直接跳到该代码块之后的第一行继续执行。`,
      examples: [
        "if ec10 completions < 5",
        "if ep > 1e6000"
      ]
    },
    {
      id: 14,
      isUnlocked: () => true,
      keyword: "UNTIL",
      category: 4,
      syntax: `<b>until</b> <u>comparison</u> {<br>
        <blockquote>commands</blockquote>
        }<br><b>until</b> <u>prestige_event</u> {<br>
          <blockquote>commands</blockquote>
        }`,
      description: `定义脚本中的一个循环内部代码块，其中的命令会重复执行；在刚进入循环以及每次循环重复时都会检查比较条件。
        如果在首次到达 UNTIL 语句时条件就已经为真，则整个内部代码块将被完全跳过。
        <br><br>
        如果指定的是重置事件（即 Infinity、Eternity 或 Reality）而非比较条件，则必定会进入该代码块，
        并重复执行其中的命令，直到进入代码块<i>之后</i>首次发生该重置事件。请注意，重置事件发生后，
        自动机仍会执行完本轮循环的剩余命令再退出，而不会在循环中途立即跳出。`,
      examples: [
        "until ep > 1e500",
        "until reality",
      ]
    },
    {
      id: 15,
      isUnlocked: () => true,
      keyword: "WHILE",
      category: 4,
      syntax: `<b>while</b> <u>comparison</u> {<br>
        <blockquote>commands</blockquote>
      }`,
      description: `定义脚本中的一个循环内部代码块，其中的命令会重复执行；在刚进入循环以及每次循环重复时都会检查比较条件。
        如果在首次到达 WHILE 语句时条件就已经为假，则整个内部代码块将被完全跳过。`,
      examples: [
        `while ep < 1e500`,
        `while myThreshold > am`,
      ]
    },
    {
      id: 16,
      isUnlocked: () => true,
      keyword: "STOP",
      category: 4,
      syntax: `<b>stop</b>`,
      description: `当自动机运行到这一行时，它将停止执行，效果等同于点击自动机左上角控制面板中的
        <i class="fas fa-stop"></i> 按钮。你不必在每个脚本末尾都加上此命令来停止运行，因为关闭左侧面板中的
        <i class="fas fa-sync-alt"></i> 循环选项就会在脚本结束时自动停止。
        此命令在配合 IF 命令使用时非常有用，可实现在特定条件下停止执行。`,
      examples: [
        `stop`,
      ]
    },
    {
      id: 17,
      isUnlocked: () => true,
      keyword: "货币列表",
      category: 4,
      syntax: "<i>你可以在任何 IF、WHILE、UNTIL 或 WAIT 命令中使用这些项</i>",
      description: () => {
        const filterText = EffarigUnlock.glyphFilter.isUnlocked
          ? `<b>filter score</b> - 本次现实中符文筛选所选中符文的筛选评分<br>`
          : "";
        const stText = V.spaceTheorems > 0
          ? `<b>space theorems</b> - 当前未使用的空间定理数量<br>
            <b>total space theorems</b> - 空间定理总数，包括当前已用于时间研究的数量<br>`
          : "";
        return `以下是可在自动机中使用的“货币”或数值列表。<br>
          注意：使用时，大多数货币都需要以科学计数法输入。<br>
          <b>am</b> - 当前反物质数量<br>
          <b>ip</b> - 当前无限点数数量<br>
          <b>ep</b> - 当前永恒点数数量<br>
          <b>rm</b> - 当前现实机器数量<br>
          <b>infinities</b> - 当前无限次数<br>
          <b>banked infinities</b> - 当前存储的无限次数<br>
          <b>eternities</b> - 当前永恒次数<br>
          <b>realities</b> - 当前现实次数<br>
          <b>pending ip</b> - 本次无限可获得的无限点数（不可无限时为 0）<br>
          <b>pending ep</b> - 本次永恒可获得的永恒点数（不可永恒时为 0）<br>
          <b>pending tp</b> - 退出时间膨胀时可获得的超光速粒子<br>
          <b>pending rm</b> - 本次现实可获得的现实机器（不可现实时为 0）<br>
          <b>pending glyph level</b> - 本次现实可获得的符文等级（不可现实时为 0）<br>
          <b>dt</b> - 当前膨胀时间数量<br>
          <b>tp</b> - 当前超光速粒子数量<br>
          <b>rg</b> - 当前复制器星系数量（不使用科学计数法）<br>
          <b>rep</b> - 当前复制器数量<br>
          <b>tt</b> - 当前时间之理数量<br>
          <b>total tt</b> - 时间之理总数，包括所有途径生成的时间之理以及已用于时间研究的数量<br>
          <b>spent tt</b> - 当前已用于所有时间研究的时间之理数量<br>
          <b>total completions</b> - 所有永恒挑战的总完成次数<br>
          <b>pending completions</b> - 本次永恒将获得的当前永恒挑战完成次数<br>
          <b>ec<u>X</u> completions</b> - 特定永恒挑战的完成次数（例如 "ec6 completions"）<br>
          ${filterText}
          ${stText}
        `;
      }
    },
    {
      id: 18,
      isUnlocked: () => true,
      keyword: "比较语句格式",
      category: 4,
      syntax: "<u>resource1</u> <u>condition</u> <u>resource2</u>",
      description: `
        比较语句用于部分命令中，让你能够根据游戏当前状态控制自动机的行为。它们遵循由两个输入值和一个比较运算符组成的标准格式；
        只要整体格式正确，输入值可以是任意合法的值。`,
      sections: [
        {
          name: "条件组成",
          items: [
            {
              header: "<i>resource</i>",
              description: `
                可以是任意自动机货币、已定义的常量，或者以科学计数法书写的数字（例如 1000、1e100、1.8e308）。
                与通用编程语言不同，这里必须是单一数值（即不允许使用类似 "ip + pending ip" 的数学表达式）。
              `
            },
            {
              header: "<i>condition</i>",
              description: `
                必须是不等号运算符（<、<=、>、>=），其含义与常规数学一致。不允许使用相等性运算符（==、!=），
                因为游戏机制决定了数值通常几乎不会完全相等，直接判断相等可能会导致脚本出现意外行为。
              `
            },
          ]
        }
      ],
      examples: [
        "ep < 1e20",
        "total tt > 14000",
      ]
    },
    {
      id: 19,
      isUnlocked: () => true,
      keyword: "带内部代码块的命令",
      category: 4,
      syntax: `<b>header_command</b> {<br>
        <blockquote>inner_commands</blockquote>
        }`,
      description: `部分命令关联有一个“内部代码块”。内部代码块中可以包含任何其他有效命令，
        但是否真正执行取决于执行 <b>header_command</b> 时的游戏状态。这使你可以反复执行某些命令（例如购买时间研究），
        或完全跳过它们（例如当某个永恒挑战已经满完成次数时不再进入）。如有需要，这些代码块还可以相互嵌套，
        在内部代码块中再放入内部代码块。
        <br><br>
        在文本编辑器模式下：使用花括号界定内部代码块，左花括号 { 需与比较语句位于同一行，
        右花括号 } 需在块内最后一行之后单独占一行。内部命令不必缩进，但适当缩进有助于提高可读性。
        <br><br>
        在积木编辑器模式下：这类命令会附带一个空的虚线矩形框，用于指示哪些命令属于内部代码块。
        后续积木可以直接拖入该虚线矩形框中。
        `,
      examples: [
        `if ec10 completions < 5 {<br>
          <blockquote>
          unlock ec10<br>
          start ec10</blockquote>
        }`,
        `until ep > 1e8 {<br>
          <blockquote>
          studies nowait purchase 11-62<br>
          pause 10s<br>
          eternity respec</blockquote>
        }`
      ]
    },
  ],
  otherAutomatorPoints: [
    {
      name: "现实次数",
      automatorPoints: () => 2 * Math.clampMax(Currency.realities.value, 50),
      shortDescription: () => `每次现实 +${formatInt(2)}，上限为 ${formatInt(50)} 次现实`,
      symbol: "Ϟ",
    },
    {
      name: "黑洞",
      automatorPoints: () => (BlackHole(1).isUnlocked ? 10 : 0),
      shortDescription: () => `解锁可获得 ${formatInt(10)} AP`,
      symbol: "<i class='fas fa-circle'></i>",
    },
  ],
  templates: automatorTemplates
};
