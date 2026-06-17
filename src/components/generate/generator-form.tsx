"use client";

import { useState } from "react";
import { useCompletion } from "@ai-sdk/react";
import { useCredits } from "@/hooks/use-credits";
import { useUser } from "@/hooks/use-user";
import { TemplatePicker } from "./template-picker";
import { OutputPanel } from "./output-panel";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { FileText, Mail, MessageSquare, Tag, Loader2, ChevronDown, Sparkles } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

interface GeneratorFormProps {
  initialType?: string;
}

export function GeneratorForm({ initialType = "BLOG" }: GeneratorFormProps) {
  const [type, setType] = useState(initialType.toUpperCase());
  const [tone, setTone] = useState("professional");
  const [model, setModel] = useState("default");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const { isPro } = useUser();
  const { refresh: refreshCredits } = useCredits();

  const { completion, setCompletion, input, setInput, handleInputChange, handleSubmit, isLoading, error } = useCompletion({
    api: "/api/generate",
    body: { type, tone, model },
    onFinish: () => {
      refreshCredits();
    },
    onError: (error) => {
      if (error.message.includes("402")) {
        toast.error("Insufficient credits. Please upgrade your plan.");
      } else if (error.message.includes("429")) {
        toast.error("Too many requests. Please wait a moment.");
      } else {
        toast.error(error.message || "An error occurred during generation.");
      }
    }
  });

  const output = completion;

  const handleTypeChange = (v: string) => {
    setType(v);
    setInput("");
    setCompletion("");
  };

  const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (input.length < 20) {
      toast.error("Prompt must be at least 20 characters long.");
      return;
    }
    setCompletion(""); // Clear previous output
    handleSubmit(e);
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6 h-full min-h-[600px]">
      <div className="space-y-6 flex flex-col h-full overflow-y-auto pr-2 pb-6">
        
        <div>
          <Label className="mb-3 block text-base font-semibold">Content Type</Label>
          <Tabs value={type} onValueChange={handleTypeChange} className="w-full">
            <TabsList className="grid grid-cols-2 lg:grid-cols-4 h-auto p-1 gap-1">
              <TabsTrigger value="BLOG" className="flex flex-col items-center py-2 text-xs h-auto"><FileText className="h-4 w-4 mb-1" />Blog</TabsTrigger>
              <TabsTrigger value="EMAIL" className="flex flex-col items-center py-2 text-xs h-auto"><Mail className="h-4 w-4 mb-1" />Email</TabsTrigger>
              <TabsTrigger value="CAPTION" className="flex flex-col items-center py-2 text-xs h-auto"><MessageSquare className="h-4 w-4 mb-1" />Caption</TabsTrigger>
              <TabsTrigger value="PRODUCT" className="flex flex-col items-center py-2 text-xs h-auto"><Tag className="h-4 w-4 mb-1" />Product</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <TemplatePicker type={type} onSelect={setInput} />

        <form onSubmit={submitForm} className="space-y-6 flex-1 flex flex-col">
          <div className="space-y-2 flex-1 flex flex-col">
            <div className="flex justify-between items-center">
              <Label htmlFor="prompt">Describe what you want to generate</Label>
              <span className="text-xs text-muted-foreground">{input.length} / 2000</span>
            </div>
            <Textarea
              id="prompt"
              placeholder={`e.g., Write a ${type.toLowerCase()} about...`}
              className="flex-1 min-h-[150px] resize-none"
              value={input}
              onChange={handleInputChange}
              maxLength={2000}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Tone of Voice</Label>
              <Select value={tone} onValueChange={(v) => v && setTone(v)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="casual">Casual</SelectItem>
                  <SelectItem value="friendly">Friendly</SelectItem>
                  <SelectItem value="persuasive">Persuasive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Collapsible open={advancedOpen} onOpenChange={setAdvancedOpen} className="border rounded-md p-4 bg-muted/50">
            <div className="flex items-center justify-between">
              <Label className="font-medium cursor-pointer" onClick={() => setAdvancedOpen(!advancedOpen)}>
                Advanced Options {isPro ? "" : <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full ml-2">PRO</span>}
              </Label>
              <CollapsibleTrigger className="w-full flex items-center justify-between mt-2 p-2 hover:bg-accent hover:text-accent-foreground rounded-md text-sm transition-colors">
                <span>Advanced Settings</span>
                <ChevronDown className="h-4 w-4" />
              </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>AI Model</Label>
                {isPro ? (
                  <Select value={model} onValueChange={(v) => v && setModel(v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Fast (GPT-4o mini)</SelectItem>
                      <SelectItem value="advanced">Advanced (GPT-4o)</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex items-center justify-between p-3 border rounded-md bg-background">
                    <span className="text-sm">Fast (GPT-4o mini)</span>
                    <Button asChild variant="outline" size="sm" className="h-7 text-xs">
                      <Link href="/billing">Upgrade for GPT-4o</Link>
                    </Button>
                  </div>
                )}
              </div>
            </CollapsibleContent>
          </Collapsible>

          <Button type="submit" className="w-full h-12 text-base font-semibold" disabled={isLoading || input.length < 5}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-5 w-5" />
                Generate Content
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="h-full">
        <OutputPanel output={output} isGenerating={isLoading} error={error} />
      </div>
    </div>
  );
}
