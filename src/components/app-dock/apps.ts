// Icons were rendered from the apps installed on Justin's Mac (NSWorkspace), so they
// match what macOS shows in the Dock. Re-render with scripts/render-dock-icons.swift.
import claude from '@/assets/dock-icons/claude.png';
import creativeCloud from '@/assets/dock-icons/creative-cloud.png';
import cursor from '@/assets/dock-icons/cursor.png';
import figma from '@/assets/dock-icons/figma.png';
import granola from '@/assets/dock-icons/granola.png';
import grokBot from '@/assets/dock-icons/grok-bot.png';
import linear from '@/assets/dock-icons/linear.png';
import slack from '@/assets/dock-icons/slack.png';
import vscode from '@/assets/dock-icons/vscode.png';
import xcode from '@/assets/dock-icons/xcode.png';

export type DockApp = {
  id: string;
  name: string;
  icon: string;
  href?: string;
};

/** Justin's toolkit, in Dock order. */
export const DOCK_APPS: DockApp[] = [
  { id: 'grok-bot', name: 'Grok Bot', icon: grokBot },
  { id: 'claude', name: 'Claude', icon: claude, href: 'https://claude.ai' },
  { id: 'figma', name: 'Figma', icon: figma, href: 'https://www.figma.com' },
  { id: 'creative-cloud', name: 'Adobe Creative Cloud', icon: creativeCloud, href: 'https://www.adobe.com/creativecloud.html' },
  { id: 'granola', name: 'Granola', icon: granola, href: 'https://www.granola.ai' },
  { id: 'vscode', name: 'Visual Studio Code', icon: vscode, href: 'https://code.visualstudio.com' },
  { id: 'cursor', name: 'Cursor', icon: cursor, href: 'https://cursor.com' },
  { id: 'slack', name: 'Slack', icon: slack, href: 'https://slack.com' },
  { id: 'linear', name: 'Linear', icon: linear, href: 'https://linear.app' },
  { id: 'xcode', name: 'Xcode', icon: xcode, href: 'https://developer.apple.com/xcode/' },
];
