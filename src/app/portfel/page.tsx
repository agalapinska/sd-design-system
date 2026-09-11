import App from "@/components/portfel/App";

/**
 * Prywatny tracker finansów. Cała logika jest po stronie klienta, a dane
 * siedzą w localStorage przeglądarki — strona jest eksportem statycznym.
 */
export default function PortfelPage() {
  return <App />;
}
