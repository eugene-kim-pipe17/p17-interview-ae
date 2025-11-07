import z from 'zod';

export const AutomationRuleSchema = z.object({});

export type AutomationRule = z.infer<typeof AutomationRuleSchema>;
