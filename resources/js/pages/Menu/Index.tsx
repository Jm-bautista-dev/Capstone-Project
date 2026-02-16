import { Head, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { useState } from 'react';
import { Trash2, Edit, X } from 'lucide-react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Menu', href: '/Menu' }];

type MenuItem = {
  id: number;
  name: string;
  price: string;
  description: string;
  ingredients?: string;
  image?: string;
};

type MenuProps = {
  menuItems: MenuItem[];
};

export default function Menu({ menuItems }: MenuProps) {
  const [items, setItems] = useState<MenuItem[]>(menuItems);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [deletingItem, setDeletingItem] = useState<MenuItem | null>(null);
  const [flippedItems, setFlippedItems] = useState<number[]>([]);

  const handleUpdate = (e: React.FormEvent<HTMLFormElement>, id: number) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    router.post(`/Menu/${id}?_method=PUT`, formData, {
      onSuccess: () => setEditingItem(null),
    });
  };

  const handleDelete = (id: number) => {
    router.delete(`/Menu/${id}`, {
      onSuccess: () => {
        setItems(items.filter((item) => item.id !== id));
        setDeletingItem(null);
      },
    });
  };

  const handleCreate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    router.post('/Menu', formData, {
      onSuccess: () => e.currentTarget.reset(),
    });
  };

  const toggleFlip = (id: number) => {
    setFlippedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Menu" />

      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Menu Items</h1>

        {/* Add new item form */}
        <form
          onSubmit={handleCreate}
          className="mb-6 flex flex-col sm:flex-row gap-2"
          encType="multipart/form-data"
        >
          <input
            name="name"
            placeholder="Name"
            className="border p-2 rounded w-full sm:w-auto"
            required
          />
          <input
            name="price"
            placeholder="Price"
            className="border p-2 rounded w-full sm:w-auto"
            required
          />
          <input
            name="description"
            placeholder="Description"
            className="border p-2 rounded w-full sm:w-auto"
          />
          <input
            name="ingredients"
            placeholder="Ingredients"
            className="border p-2 rounded w-full sm:w-auto"
          />
          <input
            name="image"
            type="file"
            accept="image/*"
            className="border p-2 rounded w-full sm:w-auto"
          />
          <button
            type="submit"
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
          >
            Add
          </button>
        </form>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item) => {
            const isFlipped = flippedItems.includes(item.id);
            return (
              <div
                key={item.id}
                className="relative w-full h-64 perspective cursor-pointer"
                onClick={() => toggleFlip(item.id)}
              >
                <div
                  className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute w-full h-full backface-hidden bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col">
                    <img
                      src={
                        item.image
                          ? `/storage/${item.image}`
                          : `https://picsum.photos/300/200?random=${item.id}`
                      }
                      alt={item.name}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="text-lg font-semibold text-black dark:text-white">
                          {item.name}
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-300">
                          {item.description}
                        </p>
                      </div>
                      <div className="mt-2 flex justify-between items-center">
                        <span className="font-bold text-lg text-black dark:text-white">
                          {item.price}
                        </span>
                        <div className="flex gap-2">
                          <Edit
                            className="cursor-pointer text-blue-500"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingItem(item);
                            }}
                          />
                          <Trash2
                            className="cursor-pointer text-red-500"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeletingItem(item);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute w-full h-full backface-hidden bg-white dark:bg-gray-800 rounded-xl shadow-md p-4 rotate-y-180 flex flex-col justify-center items-center text-center">
                    <h2 className="text-lg font-bold mb-2">Ingredients</h2>
                    <p className="text-sm text-gray-500 dark:text-gray-300">
                      {item.ingredients || 'No ingredients provided'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Wrapper */}
      {(editingItem || deletingItem) && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          {/* Transparent floating overlay */}
          <div
            className="absolute inset-0 pointer-events-auto"
            style={{
              backdropFilter: 'blur(4px)',
              backgroundColor: 'rgba(255,255,255,0.1)',
            }}
            onClick={() => {
              setEditingItem(null);
              setDeletingItem(null);
            }}
          />

          {/* Edit Modal */}
          {editingItem && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-md shadow-2xl pointer-events-auto relative transform scale-95 opacity-0 animate-floatIn transition-all">
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-white"
                onClick={() => setEditingItem(null)}
              >
                <X />
              </button>
              <h2 className="text-xl font-bold mb-4">Edit Menu Item</h2>
              <form
                onSubmit={(e) => handleUpdate(e, editingItem.id)}
                className="flex flex-col gap-2"
                encType="multipart/form-data"
              >
                <input
                  name="name"
                  defaultValue={editingItem.name}
                  placeholder="Name"
                  className="border p-2 rounded w-full"
                  required
                />
                <input
                  name="price"
                  defaultValue={editingItem.price}
                  placeholder="Price"
                  className="border p-2 rounded w-full"
                  required
                />
                <input
                  name="description"
                  defaultValue={editingItem.description}
                  placeholder="Description"
                  className="border p-2 rounded w-full"
                />
                <input
                  name="ingredients"
                  defaultValue={editingItem.ingredients || ''}
                  placeholder="Ingredients"
                  className="border p-2 rounded w-full"
                />
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  className="border p-2 rounded w-full"
                />
                <button
                  type="submit"
                  className="bg-blue-500 text-white px-4 py-2 rounded mt-2 hover:bg-blue-600"
                >
                  Save Changes
                </button>
              </form>
            </div>
          )}

          {/* Delete Modal */}
          {deletingItem && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-full max-w-sm shadow-2xl pointer-events-auto relative transform scale-95 opacity-0 animate-floatIn transition-all">
              <button
                className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 dark:hover:text-white"
                onClick={() => setDeletingItem(null)}
              >
                <X />
              </button>
              <h2 className="text-xl font-bold mb-4">Confirm Delete</h2>
              <p>
                Are you sure you want to delete <strong>{deletingItem.name}</strong>?
              </p>
              <div className="flex justify-end gap-2 mt-4">
                <button
                  className="px-4 py-2 rounded border hover:bg-gray-100"
                  onClick={() => setDeletingItem(null)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
                  onClick={() => handleDelete(deletingItem.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tailwind Animation & Flip */}
      <style>
        {`
          @keyframes floatIn {
            0% { opacity: 0; transform: scale(0.95) translateY(-10px); }
            100% { opacity: 1; transform: scale(1) translateY(0); }
          }
          .animate-floatIn {
            animation: floatIn 0.25s ease-out forwards;
          }
          .perspective {
            perspective: 1000px;
          }
          .backface-hidden {
            backface-visibility: hidden;
          }
          .rotate-y-180 {
            transform: rotateY(180deg);
          }
          .transform-style-preserve-3d {
            transform-style: preserve-3d;
          }
        `}
      </style>
    </AppLayout>
  );
}
