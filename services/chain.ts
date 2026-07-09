import { StringOutputParser } from "@langchain/core/output_parsers";
import { investmentPromptTemplate } from "@/prompts/investmentPrompt";
import { model } from "./gemini";

export const analysisChain = investmentPromptTemplate
  .pipe(model)
  .pipe(new StringOutputParser());
