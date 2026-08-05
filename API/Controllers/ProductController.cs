using Microsoft.AspNetCore.Mvc;
using Shared.DTOs;
using Application.Interfaces.Services;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductController(IProductService productService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetPaged (
        [FromQuery] string? search = null,
        [FromQuery] int? categoryId = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10
    )
    {
        var products = await productService.GetPagedAsync(search, categoryId, page, pageSize);
        return Ok(products); // If not found return empty list with total count 0, so that frontend can handle
    }


    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var product = await productService.GetByIdAsync(id);
        if (product == null) return NotFound(new { message = "Product not found" });
        return Ok(product);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromForm] ProductDto dto)
    {
        await productService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = dto.Id }, dto);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromForm] ProductDto dto)
    {
        if (id != dto.Id) return BadRequest("Id mismatch");
        await productService.UpdateAsync(id, dto);
        return Ok(new { message = "Updated successfully"});
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        await productService.DeleteAsync(id);
        return NoContent();
    }
}