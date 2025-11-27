// src/app/shop/[id]/page.jsx
import React from "react";
import { notFound } from "next/navigation";
import Image from "next/image";

const page = async ({ params }) => {
  const id = params;

  // prefer env var for base url in dev/prod
  const base = "http://localhost:5000";

  const res = await fetch(`${base}/shop/${id}`, { cache: "no-store" });

  if (!res.ok) {
    // product not found or backend error
    if (res.status === 404) return notFound();
    return (
      <div className="p-8">
        <h1>Failed to load product</h1>
        <p>Status: {res.status} {res.statusText}</p>
      </div>
    );
  }

  const productDetails = await res.json();

  if (!productDetails) return notFound();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{productDetails?.title}</h1>
      <div className="flex flex-col md:flex-row gap-6">
        <Image
          src={productDetails?.images}
          alt={productDetails?.title}
          className="w-full md:w-1/2 object-contain"
        />
        <div className="md:flex-1">
          <p className="mb-4">{productDetails?.description}</p>
          <p className="text-xl font-semibold mb-4">Price: ${productDetails?.price}</p>
          {/* add buttons, variants, etc. */}
        </div>
      </div>
    </div>
  );
};

export default page;
