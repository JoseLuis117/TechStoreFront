import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from 'primereact/api';
import { Provider } from 'react-redux';

import { CustomToast } from './components/toast/CustomToast.tsx';
import { RouterProviderComponent } from './routes/routerProvider.tsx';
import { store } from './redux/store.ts';

import './index.css'

createRoot(document.getElementById('root')!).render(

  <PrimeReactProvider>
    <StrictMode>
    <Provider store={store}>

      <CustomToast>
        <RouterProviderComponent />
      </CustomToast>

    </Provider>

    </StrictMode>
  </PrimeReactProvider>

)
