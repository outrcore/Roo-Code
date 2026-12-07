import type { ModelInfo } from "../model.js"

// OutrCore
// https://outrcore.com/cloud

export const outrcoreModels = {
	"qwen/qwen3.8-27b": {
		maxTokens: 32_768,
		contextWindow: 262_144,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0.05,
		outputPrice: 1.25,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0.012,
		description: "Qwen 3.8 27B served on dedicated GPUs with proof-carrying strict Zero Data Retention",
	},
	"ornith-ai/Ornith-1.5-35B-A3B": {
		maxTokens: 32_768,
		contextWindow: 131_072,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0.15,
		outputPrice: 0.75,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0.02,
		description: "Ornith 1.5 35B A3B DeltaNet+MoE served on dedicated GPUs with strict Zero Data Retention",
	},
	"thinkingmachines/Inkling-2-Mini": {
		maxTokens: 32_768,
		contextWindow: 131_072,
		supportsImages: false,
		supportsPromptCache: true,
		inputPrice: 0.08,
		outputPrice: 0.5,
		cacheWritesPrice: 0,
		cacheReadsPrice: 0.015,
		description: "Inkling 2 Mini looped MoE served on dedicated GPUs with strict Zero Data Retention",
	},
} as const satisfies Record<string, ModelInfo>

export type OutrCoreModelId = keyof typeof outrcoreModels

export const outrcoreDefaultModelId = "qwen/qwen3.8-27b" satisfies OutrCoreModelId
