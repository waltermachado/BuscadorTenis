import { BUSINESS_RULES } from "./config/business.js";
import { getUsdToBrlQuote } from "./services/exchange.js";
import { calculateFinalPrice } from "./services/pricing.js";
import { getRetailedProductByRoute } from "./services/retailed.js";

// Orquestra busca de produto e cambio em paralelo para montar o payload final.
async function main() {
  const route = "/nike";

  const [product, quote] = await Promise.all([
    getRetailedProductByRoute(route),
    getUsdToBrlQuote()
  ]);

  const result = calculateFinalPrice({
    product,
    exchangeRate: quote.rate,
    businessRules: BUSINESS_RULES
  });

  const payload = {
    source: {
      productApi: product.provider,
      exchangeApi: "AwesomeAPI"
    },
    search: {
      route,
      searchedAt: product.searchedAt
    },
    ...result,
    exchange: {
      ...result.exchange,
      pair: quote.pair,
      fetchedAt: quote.fetchedAt
    }
  };

  console.log(JSON.stringify(payload, null, 2));
}

main().catch((error) => {
  console.error(
    JSON.stringify(
      {
        message: "Erro ao executar a POC.",
        details: error.message
      },
      null,
      2
    )
  );
  process.exitCode = 1;
});
