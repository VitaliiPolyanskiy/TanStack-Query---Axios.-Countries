import React from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from './App';
import './index.css';

const queryClient = new QueryClient();

// QueryClient — це центральне сховище та менеджер серверного стану.
// Будь-який компонент усередині <App /> може викликати useQuery(...) і працювати з одним спільним кешем.
// Без провайдера useQuery просто не знатиме, де зберігати дані.
// Зазвичай провайдер ставлять у Main з таких міркувань:
// - потрібен один QueryClient на весь додаток
// - кеш має жити довше, ніж окремі компоненти
// - дані мають перевикористовуватися між сторінками
// Якщо створити QueryClient усередині компонента — кеш втрачатиметься під час кожного ререндеру
createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>
);