"use client";
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';

export default function StoresNearMe() {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setError('Location permission denied')
    );
  }, []);

  const query = useQuery({
    enabled: !!coords,
    queryKey: ['stores', coords?.lat, coords?.lng],
    queryFn: async () => {
      const url = `/api/stores/search?lat=${coords!.lat}&lng=${coords!.lng}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch stores');
      return res.json() as Promise<{ items: any[] }>;
    },
  });

  return (
    <div className="rounded-2xl border p-5 bg-white/5 backdrop-blur">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Stores Near Me</h3>
        <span className="text-xs text-gray-400">{coords ? 'Using your location' : 'Waiting for location'}</span>
      </div>
      {error && <div className="mt-3 text-sm text-red-400">{error}</div>}
      {!coords && !error && (
        <div className="mt-4 animate-pulse space-y-2">
          <div className="h-3 bg-gray-700/30 rounded" />
          <div className="h-3 bg-gray-700/30 rounded w-5/6" />
          <div className="h-3 bg-gray-700/30 rounded w-4/6" />
        </div>
      )}
      {query.isLoading && coords && (
        <div className="mt-4 animate-pulse space-y-2">
          <div className="h-3 bg-gray-700/30 rounded" />
          <div className="h-3 bg-gray-700/30 rounded w-5/6" />
          <div className="h-3 bg-gray-700/30 rounded w-4/6" />
        </div>
      )}
      {query.data && (
        <div className="mt-4">
          <div className="text-sm text-gray-400 mb-2">{query.data.items.length} stores found</div>
          <ul className="divide-y divide-gray-700/40">
            {query.data.items.map((s: any) => (
              <li key={s.id} className="py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-gray-400">{s.address || 'Nearby'} {s.distanceKm ? `• ${s.distanceKm}km` : ''}</div>
                  </div>
                  {typeof s.rating === 'number' && (
                    <span className="text-xs px-2 py-1 rounded bg-primary/20 text-primary">{s.rating.toFixed(1)}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
