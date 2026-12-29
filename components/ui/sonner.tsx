"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "bg-card text-foreground border border-border shadow-lg rounded-xl",
          description: "text-muted-foreground",
          actionButton: "bg-primary text-primary-foreground",
          cancelButton: "bg-secondary text-secondary-foreground",
          success: "border-olive/40 bg-card text-forest",
          error: "border-destructive/40 bg-card text-destructive",
          warning: "border-ochre/60 bg-card text-forest",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
