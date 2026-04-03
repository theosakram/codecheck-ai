"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { KeyRound, Eye, EyeOff } from "lucide-react";

interface ApiKeyDialogProps {
  open: boolean;
  onSave: (key: string) => void;
  onDismiss: () => void;
}

export function ApiKeyDialog({ open, onSave, onDismiss }: ApiKeyDialogProps) {
  const [key, setKey] = useState("");
  const [show, setShow] = useState(false);

  const handleSave = () => {
    if (key.trim()) onSave(key.trim());
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onDismiss()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <KeyRound className="w-5 h-5 text-primary" />
            <DialogTitle>Add your OpenRouter API Key</DialogTitle>
          </div>
          <DialogDescription>
            Your key is stored only in your browser — never sent to our servers.
            Get yours free at{" "}
            <a
              href="https://openrouter.ai/keys"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              openrouter.ai/keys
            </a>
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2 mt-2">
          <div className="relative flex-1">
            <Input
              type={show ? "text" : "password"}
              placeholder="sk-or-..."
              value={key}
              onChange={(e) => setKey(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {show ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          <Button onClick={handleSave} disabled={!key.trim()}>
            Save
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-1">
          You can also set this later via the key icon in the header.
        </p>
      </DialogContent>
    </Dialog>
  );
}
