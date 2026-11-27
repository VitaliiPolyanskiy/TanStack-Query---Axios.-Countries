import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { axiosCountries } from '../api/countries';

export default function CountriesList() {
  // useQuery - головний хук TanStack Query для завантаження даних, кешування та автооновлення
  const { data, isLoading, isError, error, isFetching } = useQuery({
    // Унікальний ключ запиту. TanStack Query створює кеш, прив'язаний до цього ключа.
    // Усі компоненти з таким самим queryKey поділятимуть одні й ті самі дані.
    // Це запобігає дублюванню запитів
    queryKey: ['countries'],
    // Функція, яка реально завантажує дані.
    queryFn: axiosCountries,
    // Дані вважаються «свіжими» 5 хвилин.
    // Протягом цього часу запит не повторюватиметься автоматично під час переходу на сторінку,
    // поки дані є в кеші.
    staleTime: 1000 * 60 * 5,
    // Якщо користувач повернувся у вкладку — запит оновиться у фоні
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (data) console.log('Countries loaded:', Object.keys(data).length);
  }, [data]);

  if (isLoading) return <p className="status">Завантаження даних...</p>;
  if (isError) return <p className="error">Помилка: {(error as Error).message}</p>;

  return (
    <section className="countries">
      {isFetching && <p className="fetching">Оновлення...</p>}

      <ul>
        {Object.entries(data!).map(([country, capital]) => (
          <li key={country}>
            <strong>{country}</strong> <span>{capital}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}