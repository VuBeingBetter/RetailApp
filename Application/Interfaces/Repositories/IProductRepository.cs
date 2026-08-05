using Domain.Entities;
using Shared.ViewModels;

namespace Application.Interfaces.Repositories;

public interface IProductRepository : IRepository<Product>
{
    Task<PagedResult<Product>> GetPagedAsync(string? search, int? categoryId, int page, int pageSize);
    Task<IEnumerable<Product>> GetProductsByCategoryIdAsync(int categoryId);
}