import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from 'primereact/api';

import { RouterProviderComponent } from './routes/routerProvider.tsx';
import './index.css'
import App from './App.tsx';
import SmoothScrollComponent from './components/smootScroll/SmoothScroll.tsx';
import { Provider } from 'react-redux';
import { store } from './redux/store.ts';
import { CustomToast } from './components/toast/CustomToast.tsx';

createRoot(document.getElementById('root')!).render(

  <PrimeReactProvider>
    {/* <StrictMode> */}
    <Provider store={store}>
      {/* <QuarterCircleDemo /> */}
      {/* <SmoothScrollComponent> */}
      <CustomToast>
        <RouterProviderComponent />
      </CustomToast>
      {/*       <div className='min-h-screen items-center justify-center flex'>
        <Nose/>
        <LinearDemo />
      </div> */}
      {/* <App /> */}
      {/* </SmoothScrollComponent> */}
    </Provider>

    {/* </StrictMode> */}
  </PrimeReactProvider>

)
