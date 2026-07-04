const AWESOME_API_URL = "https://economia.awesomeapi.com.br/last/USD-BRL";

// Busca a cotacao em tempo real e normaliza a resposta para o restante da POC.
export async function getUsdToBrlQuote() {
  const response = await fetch(AWESOME_API_URL);

  if (!response.ok) {
    throw new Error(`Falha ao consultar cambio: HTTP ${response.status}`);
  }

  const payload = await response.json();
  const quote = payload.USDBRL;

  if (!quote?.bid) {
    throw new Error("Resposta de cambio invalida: campo USDBRL.bid ausente.");
  }

  return {
    pair: quote.code ? `${quote.code}-${quote.codein}` : "USD-BRL",
    rate: Number(quote.bid),
    fetchedAt: quote.create_date ?? new Date().toISOString()
  };
}
