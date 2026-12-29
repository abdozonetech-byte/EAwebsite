// Capability-based compatibility extension for technical prompts. Compatibility
// states only which tools are suitable for the task; it is not a model test.
const technicalCategories=new Set(['vibe-coding','web']);
const reasoningCategories=new Set(['vibe-coding','web','data','automation']);

export function extendCompatibility(prompt){
  const models=new Set(prompt.compatibleModels||[]);
  if(technicalCategories.has(prompt.category))models.add('opencode');
  if(reasoningCategories.has(prompt.category))models.add('deepseek');
  return [...models];
}
