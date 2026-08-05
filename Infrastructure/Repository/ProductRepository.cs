using Microsoft.EntityFrameworkCore;
using Infrastructure.Context;
using Domain.Entities;
using Application.Interfaces.Repositories;
using Shared.ViewModels;

namespace Infrastructure.Repository;

public class ProductRepository(AppDbContext context) : Repository<Product>(context), IProductRepository
{
    public async Task<IEnumerable<Product>> GetProductsByCategoryIdAsync(int categoryId)
        => await _dbSet.Where(p => p.CategoryId == categoryId)
                       .Include(p => p.Category)
                       .ToListAsync();
    
    public override async Task<IEnumerable<Product>> GetAllAsync()
    {
        return await _dbSet.Include(p => p.Category).ToListAsync();
    }

    public async Task<PagedResult<Product>> GetPagedAsync(string? search, int? categoryId, int page, int pageSize)
    {
        var query = _dbSet.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(search))
        {
            query = query.Where(p => p.Name.Contains(search));
        }

        if (categoryId.HasValue)
        {
            query = query.Where(p => p.CategoryId == categoryId.Value);
        }

        var totalCount = await query.CountAsync();

        var items = await query
            .Include(p => p.Category)
            .OrderByDescending(p => p.CreatedDate)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return new PagedResult<Product> {
            Items = items,
            TotalCount = totalCount,
            Page = page,
            PageSize = pageSize
        };
    }

}
