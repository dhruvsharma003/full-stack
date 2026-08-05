import { useState } from 'react';
import products from '../data/products';
const ProductsList = () => {
    const [showImages, setShowImages] = useState(true);
  return (
    <div className="card shadow-sm">
{/* HEADER */}
<div className="card-header">
<h5 className="mb-0">
Products ({products.length})
</h5>
</div>

<div className="card-body">
{/* SEARCH */}
<div className="row mb-3">
<div className="col-md-4">
<input
type="text"
className="form-control"
placeholder="Filter by product name"

/>
</div>
</div>

<div className="table-responsive">
<table className="table table-bordered table-hover align-middle">
{/* TABLE HEADER */}
<thead className="table-light">
<tr>
<th style={{ width: "90px" }}>Image</th>
<th>Product</th>
<th>Code</th>
<th>Available</th>
<th className="text-end">Price</th>
<th className="text-center">Rating</th>
</tr>
</thead>

<tbody>
{/* BUTTON ROW */}
<tr className="table-secondary">
<td>
<button
className="btn btn-sm btn-outline-primary"
onClick={()=> setShowImages(!showImages)}
>
Toggle Images
</button>
</td>
<td colSpan={5}></td>
</tr>

{/* PRODUCTS */}
{products.map(product => (
<tr key={product.id}>
<td className="text-center">
{ product.imageUrl && (
<img
src={product.imageUrl}
alt={product.name}
className="img-thumbnail"
style={{ maxWidth: "75px" }}
/>
)}
</td>

<td className="fw-semibold">
<a href={`/products/${product.id}`}>
{product.name}
</a>
</td>

<td className="text-muted">
{product.productCode}
</td>

<td className="text-muted">
{product.productAvailable}
</td>

<td className="text-end">
{product.price.toFixed(2)}
</td>

<td className="text-center">
{product.rating?.toFixed(1)}
</td>
</tr>
))}

{products.length === 0 && (
<tr>
<td colSpan={6} className="text-center text-muted">
No products found
</td>
</tr>
)}
</tbody>
</table>
</div>
</div>
</div>
)
}
  
      


export default ProductsList;