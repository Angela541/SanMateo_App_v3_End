import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context"; // ✅ actualizado
import { StatusBar } from "expo-status-bar";
import SplashScreen from "./src/components/SplashScreen.js";
import LoginScreen from "./src/screens/LoginScreen.js";
import RegisterScreen from "./src/screens/RegisterScreen.js";
import HomeScreen from "./src/screens/HomeScreen.js";
import CatalogScreen from "./src/screens/CatalogScreen.js";
import ProductDetailScreen from "./src/screens/ProductDetailScreen.js";
import ErrorBoundary from "./src/components/ErrorBoundary.js";
import DiagScreen from "./src/screens/DiagScreen.js";
import FormularioScreen from "./src/screens/FormularioScreen.js";
import { API } from "./src/config.js";
import { fetchJSON } from "./src/lib/net.js";
import NewsDetailScreen from "./src/screens/NewsDetailScreen.js";

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [user, setUser] = useState(null);
  const [selected, setSelected] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [selectedNews, setSelectedNews] = useState(null);

  function gotoHome() { setScreen("home"); }
  function gotoCatalog() { setScreen("catalog"); }
  function gotoProduct(item) { setSelected(item); setScreen("product"); }
  function gotoFormulario() { setScreen("formulario"); } // ✅ nueva función
  function logout() { setUser(null); setCartCount(0); setScreen("login"); }
  function gotoHome(){ setScreen("home"); }
  function gotoCatalog(){ setScreen("catalog"); }
  function gotoProduct(item){ setSelected(item); setScreen("product"); }
  function logout(){ setUser(null); setCartCount(0); setScreen("login"); }
  function gotoNews(link){ setSelectedNews(link); setScreen("news"); }
  function goBackFromNews(){ setSelectedNews(null); setScreen("home"); }
  


  async function reloadCartCount(email) {
    if (!email) return;
    try {
      const r = await fetchJSON(API.CARRITO_GET(email));
      const arr = Array.isArray(r.json) ? r.json : [];
      let total = 0;
      for (const it of arr) { total += (it?.quantity || 0); }
      setCartCount(total);
    } catch (e) { /* ignore */ }
  }

  useEffect(() => { if (user?.email) reloadCartCount(user.email); }, [user?.email]);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <ErrorBoundary>
        {screen === "splash" && (
          <SplashScreen onClose={() => setScreen("login")} onDiag={() => setScreen("diag")} />
        )}

        {screen === "login" && (
          <LoginScreen
            onSuccess={(u) => { setUser(u); setScreen("home"); }}
            onRegister={() => setScreen("register")}
          />
        )}

        {screen === "register" && <RegisterScreen onBack={() => setScreen("login")} />}

        {screen === "home" && (
          <HomeScreen
            user={user}
            onCatalog={gotoCatalog}
            onLogout={logout}
            onHome={() => { reloadCartCount(user?.email); gotoHome(); }}
            onOpenProduct={gotoProduct}
            onOpenNews={gotoNews} 
            cartCount={cartCount}
            onOpenFormulario={gotoFormulario} // ✅ lo pasamos aquí
          />
        )}

        {screen === "catalog" && (
          <CatalogScreen
            onHome={() => { reloadCartCount(user?.email); gotoHome(); }}
            onLogout={logout}
            onOpenProduct={gotoProduct}
            cartCount={cartCount}
          />
        )}

        {screen === "product" && (
          <ProductDetailScreen
            product={selected}
            onBack={() => setScreen("home")}
            user={user}
            onHome={() => { reloadCartCount(user?.email); gotoHome(); }}
            onCatalog={() => { reloadCartCount(user?.email); gotoCatalog(); }}
            onLogout={logout}
            onCartInc={(n) => setCartCount(c => c + (n || 0))}
          />
        )}

        {screen === "diag" && <DiagScreen />}
        {screen==="news" && <NewsDetailScreen link={selectedNews} onBack={goBackFromNews}/>}

        {screen === "formulario" && (
          <FormularioScreen onBack={() => setScreen("home")} />
        )}
      </ErrorBoundary>
    </SafeAreaView>
  );
}
