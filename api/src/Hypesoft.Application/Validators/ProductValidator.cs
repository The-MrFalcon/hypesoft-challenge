using FluentValidation;
using Hypesoft.Domain.Entities;

namespace Hypesoft.Application.Validators
{
  public class ProductValidator : AbstractValidator<Product>
  {
    public ProductValidator()
    {
      RuleFor(p => p.Name)
          .NotEmpty()
          .WithMessage("Product name is required.");

      RuleFor(p => p.Description)
          .NotEmpty()
          .WithMessage("Product description is required.");

      RuleFor(p => p.Price)
          .GreaterThan(0)
          .WithMessage("Price must be greater than zero.");

      RuleFor(p => p.Stock)
          .GreaterThanOrEqualTo(0)
          .WithMessage("Stock cannot be negative.");

      RuleFor(p => p.CategoryId)
          .GreaterThan(0)
          .WithMessage("CategoryId must be provided.");

      // CategoryName required
    //   RuleFor(p => p.CategoryName)
    //       .NotEmpty()
    //       .WithMessage("CategoryName is required.");
    }
  }
}
