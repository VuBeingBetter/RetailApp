import { useState } from "react";
import type { Product } from "../types";
import { ChevronLeft, ChevronRight, Edit2, Loader2, Package, Plus, Search, Trash2 } from "lucide-react";
import ProductModal from "./ProductModal";
import { getImageUrl } from "../../../utils/imageHelper";
import { useDebounce } from "../hooks/useDebounce";
import { useProducts } from "../hooks/useProducts";
import { useDeleteProduct } from "../hooks/useDeleteProduct";
import { useConfirm } from "../../../hooks/useConfirm";
import ConfirmModal from "../../../components/common/ConfirmModal";
import toast from "react-hot-toast";

const ProductList = () =>  {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    // Pagination and search state
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);

    const debouncedSearch = useDebounce(searchTerm, 500); 

    const { data, isLoading, isError } = useProducts({
        search: debouncedSearch,
        page,
        pageSize: 8
    });
    const deleteProductMutation = useDeleteProduct();
    const confirmDelete = useConfirm<number>();

    const products = data?.items ?? [];
    const totalPages = data?.totalPages ?? 1;

    const handleAdd = () => {
        setSelectedProduct(null);
        setIsModalOpen(true);
    }

    const handleEdit = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    }

    const handleDelete = () => {
        if (!confirmDelete.itemToConfirm) return;

        toast.promise(
            deleteProductMutation.mutateAsync(confirmDelete.itemToConfirm),
            {
                loading: "Deleting product...",
                success: () => "Product deleted successfully",
                error: (err) => `Failed to delete product: ${err.message}`,
            }
        ).then(() => {
            confirmDelete.closeConfirm();
            // If delete the last item on the current page, go back a page if possible
            if (products.length === 1 && page > 1) {
                setPage(prev => prev - 1);
            }
        });
    }
    
    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="animate-spin text-blue-600" size={40} />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex justify-center items-center h-64 text-red-600">
                Failed to load products. Please try again later.
            </div>
        );
    }

    return (
        <div className="w-full space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold !text-slate-800">Products</h1>
                <button 
                    type="button"
                    className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    onClick={handleAdd}
                >
                    <Plus size={20} className="mr-2"/> Add Product
                </button>
            </div>

            {/* Filter and Searchbar */}
            <div className="flex items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                        type="text"
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none border-slate-200 transition-all"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        placeholder="Search by name or category..."
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="p-4 text-slate-600 uppercase tracking-wide">Product</th>
                            <th className="p-4 text-slate-600 uppercase tracking-wide">Category</th>
                            <th className="p-4 text-slate-600 uppercase tracking-wide">Price</th>
                            <th className="p-4 text-slate-600 uppercase tracking-wide">Stock Qty.</th>
                            <th className="p-4 text-slate-600 uppercase tracking-wide">Timeline</th>
                            <th className="p-4 text-slate-600 uppercase tracking-wide">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200">
                        {products.map(product => (
                            <tr key={product.id} className="hover:bg-slate-50 transition">
                                {/* First column with image and name */}
                                <td className="p-4">
                                    {/* Image */}
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 border border-slate-200 bg-slate-100 rounded-lg overflow-hidden mr-4 flex-shrink-0">
                                            { product.imageUrl ? (
                                                <img 
                                                    src={getImageUrl(product.imageUrl)}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                    onError={e => (e.currentTarget.src = "https://placehold.co/100x100?text=No+Img")}
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-slate-400">
                                                    <Package size={24} />
                                                </div>
                                            ) }
                                        </div>
                                    </div>
                                    {/* Name */}
                                    <span className="font-medium text-slate-900">{product.name}</span>
                                </td>

                                {/* Category */}
                                <td className="p-4 text-slate-600">{product.categoryName || 'N/A'}</td>
                            
                                {/* Price */}
                                <td className="p-4 text-slate-600">${product.price.toFixed(2)}</td>

                                {/* Stock Quantity */}
                                <td className="p-4 text-slate-600">
                                    <span className={`${product.stockQuantity <= 5 ? 'text-red-500 font-bold' : 'text-slate-600'}`}>
                                        {product.stockQuantity}
                                    </span>
                                </td>
                                
                                {/* Timeline */}
                                <td className="p-4 text-xs text-slate-500">
                                    <div className="flex flex-col">
                                        <span className="text-sm">
                                            <span className="font-semibold uppercase">Created:</span> {new Date(product.createdDate).toLocaleDateString()}
                                        </span>
                                        <span className="text-sm">
                                            <span className="font-semibold uppercase">Updated:</span> {new Date(product.updatedDate).toLocaleDateString()}
                                        </span>
                                    </div>
                                </td>

                                <td className="p-4 text-slate-600">
                                    <button className="p-2 text-slate-400 hover:text-blue-600 transition" 
                                        type="button"
                                        title="Edit" 
                                        onClick={() => handleEdit(product)}
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button className="p-2 text-slate-400 hover:text-red-600 transition" 
                                        type="button"
                                        title="Delete" 
                                        onClick={() => confirmDelete.openConfirm(product.id)}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {products.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-12 text-center text-slate-400">
                                    No products found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="bg-slate-50 border-t border-slate-200 px-4 py-3 flex items-center justify-between">
                            <div className="flex-1 flex justify-between sm:hidden">
                                <button
                                    type="button"
                                    disabled={page === 1}
                                    onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                                    className="relative inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 transition"
                                ><ChevronLeft size={20} /> Previous</button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pg => (
                                    <button
                                        type="button"
                                        key={pg}
                                        onClick={() => setPage(pg)}
                                        className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium rounded-md transition ${
                                            page === pg
                                                ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                                                : "border-slate-300 text-slate-700 bg-white hover:bg-slate-50"
                                        }`}
                                    >
                                        {pg}
                                    </button>
                                ))}

                                <button
                                    type="button"
                                    disabled={page === totalPages}
                                    onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
                                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-slate-300 text-sm font-medium rounded-md text-slate-700 bg-white hover:bg-slate-50 disabled:opacity-50 transition"
                                >Next <ChevronRight size={20} className="rotate-180" /></button>
                            </div>
                        </div>
                    )}
            </div>

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialData={selectedProduct}
            />

            <ConfirmModal 
                isOpen={confirmDelete.isOpen}
                title="Delete Product"
                message="Are you sure you want to delete this product? This action cannot be undone."
                confirmLabel="Delete"
                cancelLabel="Cancel"
                variant="danger"
                isLoading={deleteProductMutation.isPending}
                onConfirm={handleDelete}
                onClose={confirmDelete.closeConfirm}
            />
        </div>
    );
}

export default ProductList;