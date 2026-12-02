export const processHero = {
  kicker: '合作流程',
  titleLead: '从第一次沟通，',
  titleTail: '到上线之后',
  lead: '六个合作阶段：每段做什么、需要你投入什么、到哪里为止。',
  primaryCta: '开始第一次沟通',
  secondaryCta: '看技术架构',
} as const;

export interface ProcessStage {
  readonly id: string;
  readonly no: string;
  readonly name: string;
  readonly cycle: string;
  readonly cycleNote?: string;
  readonly customerRole: string;
  readonly outputs: string;
  readonly boundary: string;
}

export const processStages: readonly ProcessStage[] = [
  {
    id: 'intro',
    no: '01',
    name: '初次沟通',
    cycle: '1次沟通',
    customerRole: '业务发起人',
    outputs: '一个直白结论：值不值得做、下一步是什么',
    boundary: '不出方案、不报价、不做技术验证',
  },
  {
    id: 'assessment',
    no: '02',
    name: '需求与可行性评估',
    cycle: '1–2周',
    customerRole: '业务专家',
    outputs: '可行性结论 + 建议的第一个场景 + 大致范围、风险与前提',
    boundary: '不写代码、不做原型',
  },
  {
    id: 'proposal',
    no: '03',
    name: '方案与报价',
    cycle: '3–5个工作日',
    customerRole: '业务负责人',
    outputs: '方案说明 + 报价 + 交付排期 + 验收标准草案',
    boundary: '模型按评测选，不绑定单一厂商',
  },
  {
    id: 'contract',
    no: '04',
    name: '合同与启动',
    cycle: '1–2周',
    cycleNote: '取决于采购流程',
    customerRole: '采购对接人',
    outputs: '合同生效 + 启动会 + 交付排期确认',
    boundary: '合同生效前不开工',
  },
  {
    id: 'delivery',
    no: '05',
    name: '交付与验收',
    cycle: '4–12周',
    cycleNote: '视范围，以报价排期为基准',
    customerRole: '业务专家',
    outputs: '上线的Agent + 验收记录 + 上线与运行所需文档',
    boundary: '只做合同范围内的场景；不承诺未评测的效果数字',
  },
  {
    id: 'support',
    no: '06',
    name: '上线后支持',
    cycle: '按合同',
    customerRole: '运维对接人',
    outputs: '按约定范围处理问题与迭代',
    boundary: '支持需另行签约，按次或按项目，不做年度订阅',
  },
];

export const processStagesCopy = {
  kicker: '六段合作阶段',
  title: '六个阶段，各有边界。',
  lead: '主干六段合作阶段，含典型周期与客户侧主责角色；虚线标出可能的分支。',
  caption: '典型路径，实际以合同为准。',
  branchLabel: '分支路径',
  methodologyRef: '交付期内部的工程阶段、产出物与过关条件，见',
  methodologyLink: '工作方法',
  sliceLabel: '验证切片',
  sliceText: '正式项目内前2–4周的可运行版本，用于先验证关键假设；沿用合同验收标准，不单独售卖。',
} as const;

export interface ProcessBranch {
  readonly id: string;
  readonly route: string;
  readonly label: string;
}

export const processBranches: readonly ProcessBranch[] = [
  {
    id: 'stop-or-defer',
    route: '02 → 01',
    label: '评估后“不做 / 先做别的”',
  },
  {
    id: 'pause',
    route: '03 → 终止',
    label: '报价后“暂不推进”',
  },
  {
    id: 'new-scenario',
    route: '06 → 03',
    label: '支持期发现新场景，按新项目走',
  },
];

export interface PricingPrinciple {
  readonly id: string;
  readonly no: string;
  readonly title: string;
  readonly summary: string;
}

export const pricingPrinciples: readonly PricingPrinciple[] = [
  {
    id: 'project',
    no: '01',
    title: '项目制',
    summary: '按场景与交付范围报价；范围变了重新报价，不按人天追加；范围未定不报总价与工期。',
  },
  {
    id: 'milestones',
    no: '02',
    title: '按里程碑付款',
    summary: '启动款 + 里程碑 + 验收尾款；比例与节点写进合同。',
  },
  {
    id: 'minimum',
    no: '03',
    title: '最小项目规模',
    summary: '一个能真正上线的Agent场景；不接只做演示、只评估不上线、或纯人力外包的项目。',
  },
];

export const pricingCopy = {
  kicker: '计价原则',
  title: '怎么计价',
  lead: '不公开起步价、区间与套餐；报价随方案给。',
  supportKicker: '支持边界',
  supportTitle: '上线后支持，按约定范围处理。',
  supportLead: '以下三项不在支持范围内，需要时另议。',
  supportBoundaries: ['不含新场景开发，按新项目走。', '不含7×24值守。', '响应与范围逐次约定。'],
} as const;
