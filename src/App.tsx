import CountriesList from './components/CountriesList';

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>Список країн і столиць</h1>
        <p>Дані завантажуються через TanStack Query (countries.json)</p>
      </header>
      <main>
        <CountriesList />
      </main>
    </div>
  );
}