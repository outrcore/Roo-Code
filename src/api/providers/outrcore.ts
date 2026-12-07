import { type OutrCoreModelId, outrcoreDefaultModelId, outrcoreModels } from "@roo-code/types"

import type { ApiHandlerOptions } from "../../shared/api"
import { BaseOpenAiCompatibleProvider } from "./base-openai-compatible-provider"

export class OutrCoreHandler extends BaseOpenAiCompatibleProvider<OutrCoreModelId> {
	constructor(options: ApiHandlerOptions) {
		super({
			...options,
			providerName: "OutrCore",
			baseURL: "https://api.outrcore.com/v1",
			apiKey: options.outrcoreApiKey,
			defaultProviderModelId: outrcoreDefaultModelId,
			providerModels: outrcoreModels,
			defaultTemperature: 0.5,
		})
	}
}
