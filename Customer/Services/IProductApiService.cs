namespace Customer.Services;

using Shared.ViewModels;

public interface IProductApiService
{
    Task<List<ProductCard>> GetProductCatalogAsync();
    Task<ProductDetails?> GetProductByIdAsync(int id);
}