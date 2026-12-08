// Sunucu tarafı giriş noktası: sadece derleme sırasında, sayfayı
// statik HTML'e dönüştürmek (prerender) için kullanılır.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
