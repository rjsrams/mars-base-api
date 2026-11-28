export default async () => {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true"
    );

    if (!response.ok) {
      return new Response(
        JSON.stringify({ error: "Market data temporarily unavailable" }),
        {
          status: 502,
          headers: { "Content-Type": "application/json" }
        }
      );
    }

    const prices = await response.json();

    return new Response(
      JSON.stringify({
        name: "MARS AI Market Analyst",
        provider: "CoinGecko",
        currency: "USD",
        prices,
        updatedAt: new Date().toISOString()
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=60"
        }
      }
    );
  } catch (error) {
    console.error("Market data error:", error);

    return new Response(
      JSON.stringify({ error: "Unable to retrieve market data" }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" }
      }
    );
  }
};

export const config = {
  path: "/api/market-data"
};
