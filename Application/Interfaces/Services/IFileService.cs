using Microsoft.AspNetCore.Http;

namespace Application.Interfaces.Services;

public interface IFileService
{
    Task<string> SaveFileAsync(IFormFile file, string subDirectory);
    void DeleteFile(string fileName, string subDirectory);
}