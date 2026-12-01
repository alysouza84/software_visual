using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AcessoTotal", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.MapGet("/", () => "Prova Alysson Souza");

//ENDPOINTS DE CHAMADO
//GET: http://localhost:5000/api/chamado/listar
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

//POST: http://localhost:5000/api/chamado/cadastrar
app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

//PATCH: http://localhost:5000/api/chamado/alterar/{id}
app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id, [FromBody] Chamado chamadoAlterado) =>
{
    if (id <= 0)
    {
        return Results.BadRequest("O id deve ser um numero maior que zero.");
    }

    Chamado? chamadoExistente = ctx.Chamados.FirstOrDefault(c => c.Id == id);
    if (chamadoExistente is null)
    {
        return Results.NotFound("Chamado nao encontrado");
    }

    string status = chamadoAlterado.Status?.Trim() ?? string.Empty;
    if (string.IsNullOrEmpty(status))
    {
        return Results.BadRequest("O status e obrigatorio.");
    }

    chamadoExistente.Status = status;
    ctx.SaveChanges();
    return Results.Ok(chamadoExistente);
});

//GET: http://localhost:5000/api/chamado/naoresolvidos
app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados.Where(c => c.Status != "Resolvido").ToList();
    if (chamados.Any())
    {
        return Results.Ok(chamados);
    }
    return Results.NotFound("Nenhum chamado nao resolvido encontrado");
});

//GET: http://localhost:5000/api/chamado/resolvidos
app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados.Where(c => c.Status == "Resolvido").ToList();
    if (chamados.Any())
    {
        return Results.Ok(chamados);
    }
    return Results.NotFound("Nenhum chamado resolvido encontrado");
});

app.UseCors("AcessoTotal");

app.Run();