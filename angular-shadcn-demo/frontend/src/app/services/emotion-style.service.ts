import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';
import { css, injectGlobal } from '@emotion/css';

/**
 * Emotion 辅助样式服务 — 用于动态生成 CSS-in-JS 样式
 * 主样式仍由 Sass + Tailwind (shadcn) 承担
 */
@Injectable({ providedIn: 'root' })
export class EmotionStyleService {
  private renderer: Renderer2;
  private injected = false;

  constructor(rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
  }

  /** 根据在线人数生成动态渐变背景 */
  getPresenceGradientClass(onlineCount: number): string {
    const intensity = Math.min(onlineCount / 10, 1);
    return css({
      background: `linear-gradient(135deg,
        hsl(221, 83%, ${53 + intensity * 10}%) 0%,
        hsl(262, 83%, ${58 + intensity * 5}%) 100%)`,
      transition: 'background 0.5s ease',
    });
  }

  /** 消息气泡动态样式 */
  getMessageBubbleClass(isOwn: boolean): string {
    return css({
      borderRadius: isOwn ? '1rem 1rem 0.25rem 1rem' : '1rem 1rem 1rem 0.25rem',
      boxShadow: isOwn
        ? '0 2px 8px rgba(59, 130, 246, 0.15)'
        : '0 2px 8px rgba(0, 0, 0, 0.06)',
      transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      '&:hover': {
        transform: 'translateY(-1px)',
        boxShadow: isOwn
          ? '0 4px 12px rgba(59, 130, 246, 0.25)'
          : '0 4px 12px rgba(0, 0, 0, 0.1)',
      },
    });
  }

  /** 连接状态指示器 */
  getStatusIndicatorClass(connected: boolean): string {
    return css({
      width: '10px',
      height: '10px',
      borderRadius: '50%',
      backgroundColor: connected ? '#22c55e' : '#ef4444',
      boxShadow: connected
        ? '0 0 10px rgba(34, 197, 94, 0.6)'
        : '0 0 10px rgba(239, 68, 68, 0.6)',
      animation: connected ? 'none' : 'blink 1s infinite',
      '@keyframes blink': {
        '0%, 100%': { opacity: 1 },
        '50%': { opacity: 0.3 },
      },
    });
  }

  injectGlobalStyles(): void {
    if (this.injected) return;
    injectGlobal`
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
    `;
    this.injected = true;
  }
}
