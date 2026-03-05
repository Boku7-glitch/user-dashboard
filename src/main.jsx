import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import { store } from "./Storage/store";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <ChakraProvider value={defaultSystem}>
            <App />
        </ChakraProvider>
    </Provider>
);
