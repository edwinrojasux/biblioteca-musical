import React from "react";
import { render } from "@testing-library/react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { ThemeProvider } from "styled-components";
import { MemoryRouter } from "react-router-dom";

import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";
import theme from "../styles/theme";

export function renderWithProviders(
  component,
  { preloadedState, route = "/" } = {}
) {
  const store = configureStore({
    reducer: {
      library: libraryReducer,
      search: searchReducer
    },
    preloadedState
  });

  const result = render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <MemoryRouter initialEntries={[route]}>
          {component}
        </MemoryRouter>
      </ThemeProvider>
    </Provider>
  );

  return { store, ...result };
}