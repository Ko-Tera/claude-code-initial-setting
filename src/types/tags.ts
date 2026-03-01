export type TagCategory =
  | "agent"
  | "rule"
  | "workflow"
  | "stack"
  | "style";

export type Tag = {
  id: string;
  name: string;
  description: string;
  category: TagCategory;
  content: string;
};

export type TagsData = {
  tags: Tag[];
};

export type OutputConfig = {
  fileName: string;
  savePath: string;
  dirHandle: FileSystemDirectoryHandle | null;
};

export type GenerationResult = {
  content: string;
  fileName: string;
  fullPath: string;
  terminalCommand: string;
};
