


import { useState } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";
import { createTheme, ThemeProvider, CssBaseline, Box } from "@mui/material";
import Sidebar from "./components/Sidebar";

// Pages
import Home from "./pages/Home";
import Search from "./pages/Search";
import NotFound from "./pages/NotFound";
import ShoppingCart from "./pages/ShoppingCart";
import Products from "./pages/Products";
import Customers from "./components/Customers.tsx";
import FavorateProducts from "./pages/FavorateProducts";


const theme = createTheme({
    palette: {
        mode: "dark",
        background: {
            default: "#121212",
            paper: "#1E1E1E",
        },
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    },
});

function App() {
    const [currentProduct, setCurrentProduct] = useState<number | null>(1);

    const handleProduct = (id: number) => {
        setCurrentProduct(id);
    };

    return (
        <Router>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Box sx={{ display: "flex", minHeight: "100vh" }}>
                    <Sidebar />
                    <Box
                        component="main"
                        sx={{
                            ml: "320px",
                            flex: 1,
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <Box sx={{ display: "flex", flex: 1, overflow: "hidden" }}>
                            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                                <Routes>
                                    <Route
                                        path="/"
                                        element={
                                            <Home
                                                currentProduct={currentProduct}
                                                onProduct={handleProduct}
                                            />
                                        }
                                    />
                                    <Route path="/search" element={<Search />} />
                                    <Route path="/customers" element={<Customers/>} />
                                    <Route path="/cart" element={<ShoppingCart />} />
                                    <Route path="/favorateProducts" element={<FavorateProducts/>} />
                                    <Route path="/products/:id" element={<Products />} />
                                    <Route path="*" element={<Navigate to="/404" replace />} />
                                    <Route path="/404" element={<NotFound />} />
                                </Routes>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </ThemeProvider>
        </Router>
    );
}

export default App;