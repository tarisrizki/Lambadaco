"use client";

import { Button } from "@/components/ui/button";
import { PROMPT_TEMPLATES } from "@/lib/prompts";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";

interface TemplatePickerProps {
  type: string;
  onSelect: (template: string) => void;
}

export function TemplatePicker({ type, onSelect }: TemplatePickerProps) {
  const templates = PROMPT_TEMPLATES[type as keyof typeof PROMPT_TEMPLATES] || [];

  if (templates.length === 0) return null;

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">Quick Templates</h3>
      <ScrollArea className="h-[120px] w-full rounded-md border p-2">
        <div className="flex flex-col gap-2">
          {templates.map((tpl, i) => (
            <Card key={i} className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => onSelect(tpl.template)}>
              <CardContent className="p-3">
                <p className="text-sm font-medium">{tpl.label}</p>
                <p className="text-xs text-muted-foreground line-clamp-1 mt-1">{tpl.template}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
