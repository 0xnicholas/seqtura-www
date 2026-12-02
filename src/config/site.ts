import { placeholders } from './placeholders';
import { productList } from '../data/products';

export interface NavLink {
  readonly href: string;
  readonly label: string;
  // 产品链接带状态徽章（pre-1.0 / 内部工具 / TBD），其他链接没有。
  readonly badge?: string;
}

export interface NavSection {
  readonly label: string;
  readonly items: readonly NavLink[];
}

export type NavEntry = NavLink | NavSection;

export function isNavSection(entry: NavEntry): entry is NavSection {
  return 'items' in entry;
}

const workMethod: NavLink = { href: '/methodology', label: '工作方法' };
const architecture: NavLink = { href: '/architecture', label: '技术架构' };
const process: NavLink = { href: '/process', label: '合作流程' };
const contact: NavLink = { href: '/contact', label: '联系我们' };

// 三条产品线走自己的列，不重复进「站点」（ADR-0002）。
const productLinks: readonly NavLink[] = productList.map(({ name, href, status }) => ({
  href,
  label: name,
  badge: status,
}));

// 交付服务页面，顺序即页脚「站点」列的展示顺序。
const pageLinks: readonly NavLink[] = [workMethod, architecture, process, contact];

// 顶部导航按阅读时机分组：「合作流程」回答「怎么开始合作」，排在最前；
// 「相关产品」答「你们卖什么」，紧随其后；
// 「更多资料」收纳先读一读、了解我们怎么做的页面；「联系我们」收尾。
export const navItems: readonly NavEntry[] = [
  process,
  { label: '相关产品', items: productLinks },
  { label: '更多资料', items: [workMethod, architecture] },
  contact,
];

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export const footerColumns: readonly FooterColumn[] = [
  {
    title: '产品',
    links: productLinks,
  },
  {
    title: '站点',
    links: [{ href: '/', label: '首页' }, ...pageLinks],
  },
  {
    title: '交付',
    links: [
      { href: '/methodology#stages', label: '8阶段交付' },
      { href: '/architecture#overview', label: '参考架构' },
      { href: '/process#slice', label: '验证切片' },
      { href: '/process#support', label: '支持期' },
    ],
  },
  {
    title: '联系',
    links: [
      { href: '/contact#channels', label: '预约沟通' },
      { href: '/contact#about', label: '关于我们' },
      { href: `mailto:${placeholders.contactEmail.value}`, label: '邮箱' },
    ],
  },
];

// 站点标语只有一个来源：首页 H1 按行渲染，页脚取拼接后的整句。
const taglineLines = ['企业AI Agent的', '工程化交付'] as const;

export const site = {
  name: 'Seqtura AI',
  nameCn: '序构 AI',
  taglineLines,
  tagline: taglineLines.join(''),
  defaultTitle: 'Seqtura AI（序构 AI）｜企业 AI Agent 的工程化交付',
  description: '把 AI Agent 从演示做到上线：8 阶段交付方法、可私有化的参考架构、可审计的工程边界。',
  contactPath: '/contact#channels',
} as const;
