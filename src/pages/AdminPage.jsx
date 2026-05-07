import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { isAuthenticated, login, logout } from "../utils/productStorage";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image: ""
};

function AdminPage({ products, onProductsChange }) {
  const [authed, setAuthed] = useState(isAuthenticated());
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  const title = useMemo(() => (editingId ? "Редактирование товара" : "Добавить товар"), [editingId]);

  const onLogin = (event) => {
    event.preventDefault();
    if (login(password)) {
      setAuthed(true);
      setPassword("");
      setError("");
      return;
    }
    setError("Неверный пароль");
  };

  const onSubmitProduct = (event) => {
    event.preventDefault();
    if (!form.name || !form.description || !form.price || !form.image) return;

    if (editingId) {
      const updated = products.map((product) => (product.id === editingId ? { ...form, id: editingId } : product));
      onProductsChange(updated);
      setEditingId(null);
      setForm(emptyForm);
      return;
    }

    onProductsChange([...products, { ...form, id: crypto.randomUUID() }]);
    setForm(emptyForm);
  };

  const onDelete = (id) => {
    onProductsChange(products.filter((product) => product.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
  };

  const onEdit = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image
    });
    setEditingId(product.id);
  };

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-brand-50 px-4">
        <form onSubmit={onLogin} className="w-full max-w-md rounded-xl border border-brand-100 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-bold text-brand-900">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-600">Введите пароль администратора для доступа к панели.</p>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Пароль"
            className="mt-5 w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-brand-500"
          />
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
          <button type="submit" className="mt-4 w-full rounded bg-brand-500 px-4 py-3 font-semibold text-white hover:bg-brand-700">
            Войти
          </button>
          <Link to="/" className="mt-3 inline-block text-sm text-brand-700 hover:underline">
            Вернуться на сайт
          </Link>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <header className="bg-navy-700 py-4 text-white">
        <div className="container-main flex items-center justify-between">
          <h1 className="text-xl font-semibold">Панель управления Barso.kg</h1>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm hover:underline">
              На сайт
            </Link>
            <button type="button" onClick={() => { logout(); setAuthed(false); }} className="rounded bg-brand-500 px-4 py-2 text-sm hover:bg-brand-700">
              Выйти
            </button>
          </div>
        </div>
      </header>

      <div className="container-main grid gap-8 py-10 lg:grid-cols-2">
        <section className="rounded-lg border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-brand-900">{title}</h2>
          <form onSubmit={onSubmitProduct} className="mt-4 space-y-4">
            <input type="text" placeholder="Название" value={form.name} onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))} className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-brand-500" />
            <textarea rows="4" placeholder="Описание" value={form.description} onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))} className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-brand-500" />
            <input type="text" placeholder="Цена" value={form.price} onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))} className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-brand-500" />
            <input type="text" placeholder="URL изображения" value={form.image} onChange={(event) => setForm((prev) => ({ ...prev, image: event.target.value }))} className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-brand-500" />
            <div className="flex gap-3">
              <button type="submit" className="rounded bg-brand-500 px-5 py-3 font-semibold text-white hover:bg-brand-700">
                {editingId ? "Сохранить" : "Добавить"}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="rounded border border-gray-300 px-5 py-3 font-semibold text-gray-700">
                  Отмена
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="rounded-lg border border-gray-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-brand-900">Товары</h2>
          <div className="mt-4 space-y-3">
            {products.map((product) => (
              <article key={product.id} className="rounded border border-gray-200 p-4">
                <p className="font-semibold text-brand-900">{product.name}</p>
                <p className="text-sm text-gray-600">{product.price}</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={() => onEdit(product)} className="rounded bg-brand-500 px-3 py-1.5 text-sm text-white hover:bg-brand-700">
                    Изменить
                  </button>
                  <button type="button" onClick={() => onDelete(product.id)} className="rounded border border-red-300 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50">
                    Удалить
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default AdminPage;
