import { useState } from 'react';
import { X } from 'lucide-react';
import type { CardCategory, EmblemKind, PlaycardItem } from '../data/cards';

interface AddCardModalProps {
  open: boolean;
  nextIndex: number;
  onClose: () => void;
  onAdd: (card: PlaycardItem) => void;
}

const CATEGORIES: CardCategory[] = ['Blessings', 'Memories', 'Dreams', 'Promises'];
const EMBLEMS: { id: EmblemKind; label: string }[] = [
  { id: 'starburst', label: 'Starburst' },
  { id: 'lotus', label: 'Lotus' },
  { id: 'crescent', label: 'Crescent' },
  { id: 'crown', label: 'Crown' },
  { id: 'lantern', label: 'Lantern' },
  { id: 'comet', label: 'Comet' },
];

function toRoman(num: number): string {
  const map: [number, string][] = [
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let n = num;
  let out = '';
  for (const [val, sym] of map) {
    while (n >= val) {
      out += sym;
      n -= val;
    }
  }
  return out || `${num}`;
}

export function AddCardModal({ open, nextIndex, onClose, onAdd }: AddCardModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CardCategory>('Blessings');
  const [emblem, setEmblem] = useState<EmblemKind>('starburst');
  const [message, setMessage] = useState('');
  const [signoff, setSignoff] = useState('Always cheering for you');
  const [error, setError] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanMsg = message.trim();
    if (!cleanTitle || !cleanMsg) {
      setError('Please add both a card title and a short message for Hemu.');
      return;
    }

    onAdd({
      id: `custom-${Date.now()}`,
      roman: toRoman(nextIndex),
      suit: nextIndex % 2 === 0 ? '♥' : '✦',
      category,
      title: cleanTitle,
      subtitle: 'Custom Note for Hemu',
      message: cleanMsg,
      signoff: signoff.trim() || 'Happy 2027',
      emblem,
      accent: nextIndex % 2 === 0 ? 'rose' : 'gold',
      isCustom: true,
    });

    setTitle('');
    setMessage('');
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-card-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-t-3xl border border-[#e8c586]/20 bg-[#16111b] p-6 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-[#f5efe6]/10 pb-4">
          <h3 id="add-card-title" className="font-display text-2xl font-semibold text-[#f5efe6]">
            Add a Card for Hemu
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#b7abbe] transition-colors hover:bg-[#f5efe6]/10 hover:text-[#f5efe6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="card-title-input" className="mb-1.5 block text-xs font-medium text-[#b7abbe]">
              Card Title
            </label>
            <input
              id="card-title-input"
              type="text"
              maxLength={44}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              placeholder="e.g. More Road Trips Together"
              className="w-full rounded-xl border border-[#f5efe6]/15 bg-[#0d0a10] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#7c7084] focus:border-[#e8c586] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="card-category-select" className="mb-1.5 block text-xs font-medium text-[#b7abbe]">
                Theme
              </label>
              <select
                id="card-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value as CardCategory)}
                className="w-full rounded-xl border border-[#f5efe6]/15 bg-[#0d0a10] px-4 py-2.5 text-sm text-[#f5efe6] focus:border-[#e8c586] focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="card-emblem-select" className="mb-1.5 block text-xs font-medium text-[#b7abbe]">
                Emblem
              </label>
              <select
                id="card-emblem-select"
                value={emblem}
                onChange={(e) => setEmblem(e.target.value as EmblemKind)}
                className="w-full rounded-xl border border-[#f5efe6]/15 bg-[#0d0a10] px-4 py-2.5 text-sm text-[#f5efe6] focus:border-[#e8c586] focus:outline-none"
              >
                {EMBLEMS.map((em) => (
                  <option key={em.id} value={em.id}>
                    {em.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="card-message-input" className="mb-1.5 block text-xs font-medium text-[#b7abbe]">
              Personal Message
            </label>
            <textarea
              id="card-message-input"
              rows={3}
              maxLength={220}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setError('');
              }}
              placeholder="Write something warm for Hemu to flip and read..."
              className="w-full resize-none rounded-xl border border-[#f5efe6]/15 bg-[#0d0a10] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#7c7084] focus:border-[#e8c586] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="card-signoff-input" className="mb-1.5 block text-xs font-medium text-[#b7abbe]">
              Sign-off
            </label>
            <input
              id="card-signoff-input"
              type="text"
              maxLength={36}
              value={signoff}
              onChange={(e) => setSignoff(e.target.value)}
              className="w-full rounded-xl border border-[#f5efe6]/15 bg-[#0d0a10] px-4 py-2.5 text-sm text-[#f5efe6] focus:border-[#e8c586] focus:outline-none"
            />
          </div>

          {error && <p className="text-xs text-[#e6a59c]">{error}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-xl px-4 py-2 text-sm font-medium text-[#b7abbe] transition-colors hover:text-[#f5efe6]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-xl bg-[#e8c586] px-5 py-2 text-sm font-semibold text-[#130e17] transition-colors hover:bg-[#f2ddb4]"
            >
              Save Card
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
