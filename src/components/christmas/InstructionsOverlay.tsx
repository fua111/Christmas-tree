import { useState, useEffect } from 'react';
import { X, Hand, Grab, MousePointer, Move } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InstructionsOverlayProps {
  onDismiss: () => void;
}

export function InstructionsOverlay({ onDismiss }: InstructionsOverlayProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Check if user has seen instructions before
    const hasSeenInstructions = localStorage.getItem('christmas-tree-instructions-seen');
    if (!hasSeenInstructions) {
      setShow(true);
    }
  }, []);

  const handleDismiss = () => {
    localStorage.setItem('christmas-tree-instructions-seen', 'true');
    setShow(false);
    onDismiss();
  };

  if (!show) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="glass-gold rounded-2xl p-8 max-w-md mx-4 relative">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDismiss}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
        </Button>

        <h2 className="text-2xl font-display font-bold text-christmas-gold mb-6 text-center">
          🎄 魔法圣诞树 - 手势控制指南
        </h2>

        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-christmas-green/20">
              <Grab className="w-6 h-6 text-christmas-green" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">✊ 握拳手势</h3>
              <p className="text-sm text-muted-foreground">
                将手握成拳头，粒子会聚合成圣诞树形态
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-christmas-gold/20">
              <Hand className="w-6 h-6 text-christmas-gold" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">🖐️ 张开手掌</h3>
              <p className="text-sm text-muted-foreground">
                完全张开手掌，圣诞树会爆炸成粒子星空
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-christmas-red/20">
              <MousePointer className="w-6 h-6 text-christmas-red" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">🤏 捏合手势</h3>
              <p className="text-sm text-muted-foreground">
                拇指和食指捏合，在星空模式下可选中并放大照片
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-2 rounded-lg bg-muted/30">
              <Move className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">👋 移动手部</h3>
              <p className="text-sm text-muted-foreground">
                在星空模式下移动手部，可以环绕旋转查看场景
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-4">
            <p className="text-xs text-blue-600 dark:text-blue-400 text-center">
              💡 提示：保持手势稳定即可触发，无需点击或移动鼠标
            </p>
          </div>
          
          <Button
            onClick={handleDismiss}
            className="w-full bg-christmas-gold hover:bg-christmas-gold/90 text-christmas-deep-blue font-semibold"
          >
            开始体验魔法 ✨
          </Button>
        </div>
      </div>
    </div>
  );
}
