'use client';

import { motion } from 'framer-motion';
import { StoreRecord } from '@/data/stores';
import { cn } from '@/lib/utils';

interface StoreCarouselProps {
  stores: StoreRecord[];
  selectedStore: StoreRecord;
  setSelectedStore: (store: StoreRecord) => void;
}

export function StoreCarousel({ stores, selectedStore, setSelectedStore }: StoreCarouselProps): JSX.Element {
  return (
    <div className="space-y-4">
      <p className="text-center text-lg font-semibold text-white">{selectedStore.name}</p>
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-3">
        {stores.map((store) => {
          const isSelected = store.id === selectedStore.id;

          return (
            <motion.button
              key={store.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedStore(store)}
              className={cn(
                'min-w-56 snap-center rounded-2xl border px-4 py-4 text-left backdrop-blur-glass transition',
                isSelected
                  ? 'border-neon-blue bg-slate-900/80 text-white shadow-glow'
                  : 'border-glass-border bg-slate-900/40 text-slate-300 opacity-50 hover:opacity-80',
              )}
              animate={{ scale: isSelected ? 1 : 0.92, opacity: isSelected ? 1 : 0.5 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              <p className="text-sm font-semibold">{store.name}</p>
              <p className="mt-2 text-xs text-slate-400">Traffic: {store.trafficLevel}</p>
              <p className="text-xs text-slate-400">Alerts: {store.alerts}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
