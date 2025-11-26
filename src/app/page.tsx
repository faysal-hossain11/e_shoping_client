import { ErrorBoundaryHandler } from "next/dist/client/components/error-boundary";

import Banner from '../components/Banner'
export default async function Home() {

  return (
    <>


      <main className="max-w-[1440px] mx-auto px-4 py-10 space-y-12">

        <Banner />

        <section id="home" className="bg-gradient-to-r from-white to-slate-50 rounded-lg p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Sell & discover great products</h1>
            <p className="mt-4 text-slate-600 max-w-xl">A simple marketplace demo with a clean responsive design, interactive cards, and protected flows. Built as a static UI prototype.</p>
            <div className="mt-6 flex gap-3">
              <a href="#items" className="inline-block px-6 py-3 rounded bg-teal-600 text-white font-medium hover:bg-teal-700">Browse Items</a>
              <a href="#login" className="inline-block px-6 py-3 rounded border hover:bg-slate-50">Login</a>
            </div>
          </div>

          <div className="h-56 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">

            <svg className="w-40 h-40" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 7h18M3 12h18M3 17h18" stroke-width="1.5" /></svg>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <article className="p-5 bg-white rounded-lg border card-hover">
              <h3 className="font-semibold">Responsive UI</h3>
              <p className="mt-2 text-sm text-slate-600">Clean layout that adapts across mobile, tablet and desktop breakpoints.</p>
            </article>

            <article className="p-5 bg-white rounded-lg border card-hover">
              <h3 className="font-semibold">Protected Pages</h3>
              <p className="mt-2 text-sm text-slate-600">Add and manage products only after login (UI-only for this template).</p>
            </article>

            <article className="p-5 bg-white rounded-lg border card-hover">
              <h3 className="font-semibold">Uniform Cards</h3>
              <p className="mt-2 text-sm text-slate-600">Consistent card layout with hover and focus states for accessibility and polish.</p>
            </article>
          </div>
        </section>

        <section id="items" className="space-y-4">
          <header className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Items</h2>
              <p className="text-sm text-slate-600">Browse available products. Search and category filters are UI-only in this demo.</p>
            </div>

            <div className="flex items-center gap-3">
              <input type="search" placeholder="Search items..." className="rounded border px-3 py-2 w-64" />
              <select className="rounded border px-3 py-2">
                <option>All categories</option>
                <option>Home</option>
                <option>Office</option>
                <option>Gadgets</option>
              </select>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            <article className="bg-white rounded-lg overflow-hidden border card-hover group">
              <div className="h-40 bg-gradient-to-br from-slate-100 to-white flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=60" alt="Blue Lamp" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">Blue Lamp</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">A soft blue lamp that creates warm ambience in the evening. Compact and energy efficient.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$29.99</div>
                  <a href="#detail" className="px-3 py-1 rounded border text-sm hover:bg-slate-50">Details</a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden border card-hover group">
              <div className="h-40 bg-slate-100 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=60" alt="Wooden Chair" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">Wooden Chair</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">Sturdy and stylish wooden chair for dining or workspace. Handmade finish.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$49.00</div>
                  <a href="#detail" className="px-3 py-1 rounded border text-sm hover:bg-slate-50">Details</a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden border card-hover group">
              <div className="h-40 bg-slate-100 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=60" alt="Desk Pad" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">Desk Pad</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">Comfortable desk pad to protect your desk and improve mouse tracking.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$12.00</div>
                  <a href="#detail" className="px-3 py-1 rounded border text-sm hover:bg-slate-50">Details</a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden border card-hover group">
              <div className="h-40 bg-slate-100 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1526378721656-7c3b0b6c0c7f?w=800&q=60" alt="Notebook" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">A5 Notebook</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">Pocket-size notebook with smooth paper and durable binding.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$5.00</div>
                  <a href="#detail" className="px-3 py-1 rounded border text-sm hover:bg-slate-50">Details</a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden border card-hover group">
              <div className="h-40 bg-slate-100 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1587825140708-7a6d59b28e1d?w=800&q=60" alt="Wireless Mouse" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">Wireless Mouse</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">Compact and reliable wireless mouse with long battery life.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$19.99</div>
                  <a href="#detail" className="px-3 py-1 rounded border text-sm hover:bg-slate-50">Details</a>
                </div>
              </div>
            </article>

            <article className="bg-white rounded-lg overflow-hidden border card-hover group">
              <div className="h-40 bg-slate-100 flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=60" alt="Keyboard" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">Mechanical Keyboard</h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2">Tactile mechanical keyboard with premium switches and RGB lighting.</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="font-semibold">$79.99</div>
                  <a href="#detail" className="px-3 py-1 rounded border text-sm hover:bg-slate-50">Details</a>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section id="detail" className="space-y-4">
          <a href="#items" className="inline-block text-sm text-slate-600 hover:underline">← Back to items</a>
          <div className="bg-white rounded-lg border shadow-sm p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="h-72 bg-slate-100 rounded flex items-center justify-center overflow-hidden">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1600&q=60" alt="Product Large" className="w-full h-full object-cover" />
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Blue Lamp</h2>
              <p className="mt-3 text-slate-600">Full product description goes here. Describe features, specs, and any other important information a customer should know about this product. This area can contain paragraphs, bullet points, or technical details.</p>

              <div className="mt-6 space-y-3">
                <div className="text-2xl font-semibold">$29.99</div>
                <div className="text-sm text-slate-500">Priority: Normal</div>
                <div className="text-sm text-slate-500">Published: Nov 1, 2025</div>
                <div className="mt-4">
                  <button className="px-4 py-2 rounded bg-teal-600 text-white hover:bg-teal-700">Add to cart</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">Ready to add your product?</h3>
            <p className="text-slate-600">Sign in to publish and manage your listings.</p>
          </div>
          <div>
            <a href="#add" className="px-4 py-2 rounded bg-teal-600 text-white hover:bg-teal-700">Get started</a>
          </div>
        </section>

      </main>

    </>
  );
}
