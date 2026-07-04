// Simula a estrutura minima esperada da Retailed para a rota da Nike.
const MOCK_PRODUCTS = {
  nike: {
    provider: "Retailed (mock)",
    brand: "Nike",
    model: "Nike Air Max DN",
    route: "/nike",
    sku: "DV3337-008",
    basePriceUsd: 185.0,
    availableSizes: ["38", "39", "40", "41", "42", "43"]
  }
};

export async function getRetailedProductByRoute(route = "/nike") {
  const normalizedRoute = route.toLowerCase();
  const key = normalizedRoute.replace("/", "") || "nike";
  const product = MOCK_PRODUCTS[key];

  if (!product) {
    throw new Error(`Nenhum produto mockado para a rota "${route}".`);
  }

  return {
    ...product,
    route: normalizedRoute,
    searchedAt: new Date().toISOString()
  };
}
