import { useEffect, useState } from 'react';
import api from '../api';

const emptyCustomer = { name: '', email: '', phone: '', company: '', status: 'Lead', notes: '' };

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState(emptyCustomer);
  const [editingId, setEditingId] = useState(null);
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const loadCustomers = async () => {
    try {
      const { data } = await api.get('/customers');
      setCustomers(data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load customers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCustomers(); }, []);

  const showForm = (customer = null) => {
    setErrors({});
    setMessage('');
    if (customer) {
      setEditingId(customer._id);
      setForm({ name: customer.name, email: customer.email, phone: customer.phone, company: customer.company || '', status: customer.status, notes: customer.notes || '' });
    } else {
      setEditingId(null);
      setForm(emptyCustomer);
    }
    setOpen(true);
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email';
    if (!form.phone.trim()) next.phone = 'Phone number is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    try {
      if (editingId) {
        await api.put(`/customers/${editingId}`, form);
      } else {
        await api.post('/customers', form);
      }
      setOpen(false);
      setForm(emptyCustomer);
      await loadCustomers();
    } catch (error) {
      const data = error.response?.data;
      setErrors(data?.errors || {});
      setMessage(data?.message || 'Unable to save customer');
    }
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this customer?')) return;
    try {
      await api.delete(`/customers/${id}`);
      await loadCustomers();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete customer');
    }
  };

  const statusStyle = {
    Active: 'bg-emerald-50 text-emerald-700',
    Lead: 'bg-indigo-50 text-indigo-700',
    Inactive: 'bg-slate-100 text-slate-600'
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">CRM Dashboard</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Customers</h1>
        </div>
        <button onClick={() => showForm()} className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700">+ Add customer</button>
      </div>

      {message && <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</div>}

      <section className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading customers...</p>
        ) : customers.length === 0 ? (
          <div className="p-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-xl text-indigo-600">+</div>
            <h2 className="mt-4 font-bold text-slate-900">No customers yet</h2>
            <p className="mt-1 text-sm text-slate-500">Add your first customer to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">Customer</th>
                  <th className="px-5 py-3 font-semibold">Company</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((customer) => (
                  <tr key={customer._id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{customer.name}</p>
                      <p className="mt-0.5 text-sm text-slate-500">{customer.email}</p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">{customer.company || '-'}</td>
                    <td className="px-5 py-4 text-sm text-slate-600">{customer.phone}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyle[customer.status]}`}>{customer.status}</span></td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => showForm(customer)} className="mr-2 rounded-md px-2 py-1 text-sm font-semibold text-indigo-600 hover:bg-indigo-50">Edit</button>
                      <button onClick={() => remove(customer._id)} className="rounded-md px-2 py-1 text-sm font-semibold text-red-600 hover:bg-red-50">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {open && (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">{editingId ? 'Edit customer' : 'Add customer'}</h2>
              <button onClick={() => setOpen(false)} className="text-2xl leading-none text-slate-400 hover:text-slate-700">×</button>
            </div>
            <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
              {[
                ['name', 'Name', 'text', 'Customer name'],
                ['email', 'Email', 'email', 'customer@example.com'],
                ['phone', 'Phone', 'tel', '+91 98765 43210'],
                ['company', 'Company', 'text', 'Company name']
              ].map(([key, label, type, placeholder]) => (
                <div key={key}>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">{label}</label>
                  <input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" placeholder={placeholder} />
                  {errors[key] && <p className="mt-1 text-xs text-red-600">{errors[key]}</p>}
                </div>
              ))}
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500">
                  <option>Lead</option><option>Active</option><option>Inactive</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Notes</label>
                <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows="3" className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" placeholder="Additional information"></textarea>
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2">
                <button type="button" onClick={() => setOpen(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700">Cancel</button>
                <button type="submit" className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700">{editingId ? 'Save changes' : 'Add customer'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default Customers;
