#!/usr/bin/env python3
"""
字幕翻译器 - 简单的宣传视频生成器
"""

from moviepy import *

def create_promo_video():
    output_path = "/Users/haobo/.openclaw/workspace/subtitle-translator-website/promo_video.mp4"
    
    duration = 8
    w, h = 1080, 1920
    
    # 背景
    bg = ColorClip(size=(w, h), color=(26, 26, 46), duration=duration)
    
    # 标题
    title = TextClip(
        text="🧠 字幕翻译器\n\n看剧无障碍\n\n⚡实时翻译\n🌐多平台支持\n📚双语显示\n\n⬇️ 立即下载\n\nWindows/Mac/iOS/Android 即将推出",
        font_size=45,
        color='white',
        size=(900, 1600),
        method='caption'
    ).with_position(('center', 200))
    
    final = CompositeVideoClip([bg, title])
    final = final.with_duration(duration)
    
    print("🎬 生成宣传视频...")
    final.write_videofile(output_path, fps=24, codec='libx264', audio=False)
    print(f"✅ 已保存: {output_path}")

if __name__ == "__main__":
    create_promo_video()
