import { PrimeReactContext } from 'primereact/api';
import { Button } from 'primereact/button';
import { useContext } from 'react';
import { RootState } from './redux/store';
import { useDispatch, useSelector } from 'react-redux';
import { toggelDark } from './redux/slices/darkmodeSlice';
function App() {
  const isDarkMode = useSelector((state: RootState) => state.isDarkMode.isDarkMode)
  const dispatch = useDispatch()
  const { changeTheme } = useContext(PrimeReactContext);
  const change = () => {
    dispatch(toggelDark());

    if (changeTheme && isDarkMode) {
      changeTheme('lara-light-blue', 'bootstrap4-dark-blue', 'theme-link')
    } else if (changeTheme) {
      changeTheme('bootstrap4-dark-blue', 'lara-light-blue', 'theme-link')
    }

  };


  return (
    <>
      <Button onClick={change}>Hola</Button>
    </>
  )
}

export default App
