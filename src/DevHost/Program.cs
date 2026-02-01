var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
    options.AddPolicy("BlazorHost", policy =>
{
    policy.WithOrigins("https://runner.dev.localhost:7020")
        .AllowAnyHeader()
        .AllowAnyMethod();
}));

var app = builder.Build();

app.UseCors("BlazorHost");
app.MapStaticAssets();

app.Run();
