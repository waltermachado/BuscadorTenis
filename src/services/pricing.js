function roundCurrency(value) {
  return Number(value.toFixed(2));
}

// Funcao pura: recebe dados normalizados e devolve o breakdown final para o frontend.
export function calculateFinalPrice({ product, exchangeRate, businessRules }) {
  const productPriceUsd = product.basePriceUsd;
  const shippingUsd = businessRules.redirectShippingUsd;
  const subtotalUsd = productPriceUsd + shippingUsd;

  const productPriceBrl = productPriceUsd * exchangeRate;
  const shippingBrl = shippingUsd * exchangeRate;
  const subtotalBrl = subtotalUsd * exchangeRate;

  const importDutyBrl = subtotalBrl * businessRules.importDutyRate;
  const paymentFeeBrl = subtotalBrl * businessRules.paymentFeeRate;
  const commissionBrl =
    (subtotalBrl + importDutyBrl + paymentFeeBrl) * businessRules.commissionRate;
  const finalPriceBrl =
    subtotalBrl + importDutyBrl + paymentFeeBrl + commissionBrl;

  return {
    product: {
      provider: product.provider,
      brand: product.brand,
      model: product.model,
      route: product.route,
      sku: product.sku,
      availableSizes: product.availableSizes
    },
    exchange: {
      usdToBrl: roundCurrency(exchangeRate)
    },
    costs: {
      productPriceUsd: roundCurrency(productPriceUsd),
      shippingUsd: roundCurrency(shippingUsd),
      subtotalUsd: roundCurrency(subtotalUsd),
      productPriceBrl: roundCurrency(productPriceBrl),
      shippingBrl: roundCurrency(shippingBrl),
      subtotalBrl: roundCurrency(subtotalBrl),
      importDutyBrl: roundCurrency(importDutyBrl),
      paymentFeeBrl: roundCurrency(paymentFeeBrl),
      commissionBrl: roundCurrency(commissionBrl),
      finalPriceBrl: roundCurrency(finalPriceBrl)
    },
    rulesApplied: {
      commissionRate: businessRules.commissionRate,
      redirectShippingUsd: roundCurrency(businessRules.redirectShippingUsd),
      importDutyRate: businessRules.importDutyRate,
      paymentFeeRate: businessRules.paymentFeeRate
    }
  };
}
