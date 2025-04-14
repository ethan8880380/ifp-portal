import React from 'react';
import { Navigate, Route } from 'react-router-dom';
import { apiDocsPlugin, ApiExplorerPage } from '@backstage/plugin-api-docs';
import {
  CatalogEntityPage,
  CatalogIndexPage,
  catalogPlugin,
} from '@backstage/plugin-catalog';
import {
  CatalogGraphPage,
} from '@backstage/plugin-catalog-graph';
import { SearchPage } from '@backstage/plugin-search';
import { Root } from '@backstage/core-components';
import { FlatRoutes } from '@backstage/core-app-api';
import { AlertDisplay, OAuthRequestDialog } from '@backstage/core-components';
import { createApp } from '@backstage/app-defaults';
import { AppRouter, SignInPage } from '@backstage/core-components';
import { ThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline';
import HomePage from './components/HomePage';

const app = createApp({
  apis: [],
  bindRoutes({ bind }) {
    bind(catalogPlugin.externalRoutes, {
      createComponent: '/catalog-import',
    });
  },
});

const AppProvider = app.getProvider();
const AppContext = app.getComponents();

function App() {
  return (
    <AppProvider>
      <AlertDisplay />
      <OAuthRequestDialog />
      <AppRouter>
        <Root>
          <FlatRoutes>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogIndexPage />} />
            <Route
              path="/catalog/:namespace/:kind/:name"
              element={<CatalogEntityPage />}
            />
            <Route path="/api-docs" element={<ApiExplorerPage />} />
            <Route
              path="/catalog-graph"
              element={<CatalogGraphPage />}
            />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/settings" element={<Navigate to="/catalog" />} />
          </FlatRoutes>
        </Root>
      </AppRouter>
    </AppProvider>
  );
}

export default App;