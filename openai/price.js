// Centralized Pricing Configuration for OpenAI Models
// Source: https://developers.openai.com/api/docs/pricing
// Standard short-context rates apply up to 272,000 input tokens.
// Long-context rates apply to the entire request when input tokens exceed 272,000.

const OPENAI_LONG_CONTEXT_THRESHOLD = 272_000;

const OPENAI_PRICING_CONFIG = {
    TEXT: {
        'gpt-6.3-astra': {
            getPricing: (promptTokenCount) => {
                const isLong = promptTokenCount > OPENAI_LONG_CONTEXT_THRESHOLD;
                return {
                    inputRate: (isLong ? 16.00 : 8.00) / 1_000_000,
                    outputRate: (isLong ? 60.00 : 40.00) / 1_000_000,
                    cacheHitRate: (isLong ? 0.80 : 0.40) / 1_000_000
                };
            }
        },
        'gpt-6.2-sol': {
            getPricing: (promptTokenCount) => {
                const isLong = promptTokenCount > OPENAI_LONG_CONTEXT_THRESHOLD;
                return {
                    inputRate: (isLong ? 4.00 : 2.00) / 1_000_000,
                    outputRate: (isLong ? 15.00 : 10.00) / 1_000_000,
                    cacheHitRate: (isLong ? 0.20 : 0.10) / 1_000_000
                };
            }
        },
        'gpt-6.1-terra': {
            getPricing: (promptTokenCount) => {
                const isLong = promptTokenCount > OPENAI_LONG_CONTEXT_THRESHOLD;
                return {
                    inputRate: (isLong ? 2.00 : 1.00) / 1_000_000,
                    outputRate: (isLong ? 7.50 : 5.00) / 1_000_000,
                    cacheHitRate: (isLong ? 0.10 : 0.05) / 1_000_000
                };
            }
        },
        'gpt-6-luna': {
            getPricing: (promptTokenCount) => {
                const isLong = promptTokenCount > OPENAI_LONG_CONTEXT_THRESHOLD;
                return {
                    inputRate: (isLong ? 0.20 : 0.10) / 1_000_000,
                    outputRate: (isLong ? 0.75 : 0.50) / 1_000_000,
                    cacheHitRate: (isLong ? 0.01 : 0.005) / 1_000_000
                };
            }
        }
    }
};
