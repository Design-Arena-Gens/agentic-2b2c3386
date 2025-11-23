import template from "@/data/workflows/ai-image-chat.json";

export type WorkflowTemplate = typeof template;

export const workflowTemplate: WorkflowTemplate = template;

export const downloadFileName = "ai-image-chat-n8n-template.json";

export const huggingFaceModelDocs =
  "https://huggingface.co/models?search=instruction&sort=trending";
