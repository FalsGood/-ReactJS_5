import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import { CounterProvider } from './context/CounterContext';
import MainContent from './components/MainContent';

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <CounterProvider>
          <MainContent />
        </CounterProvider>
      </UserProvider>
    </ThemeProvider>
  );
}