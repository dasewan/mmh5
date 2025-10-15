import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

// API路由
app.get("/api/", (c) => c.json({ name: "Moimoi cash" }));

// 静态文件服务 - 暂时注释掉，因为需要manifest配置
// app.get("/static/*", serveStatic({ root: "./" }));

// 法律文档路由
app.get("/loan-agreement", (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Loan Agreement - Moimoi cash</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #1A1D35; color: #fff; }
            .container { max-width: 1000px; margin: 0 auto; }
            h1 { color: #1E88E5; text-align: center; }
            .content { background: rgba(30, 136, 229, 0.1); padding: 2rem; border-radius: 10px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Loan Agreement</h1>
            <div class="content">
                <p>This is the loan agreement page. Content will be loaded dynamically.</p>
            </div>
        </div>
    </body>
    </html>
  `);
});

app.get("/privacy", (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Privacy Policy - Moimoi cash</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #1A1D35; color: #fff; }
            .container { max-width: 1000px; margin: 0 auto; }
            h1 { color: #1E88E5; text-align: center; }
            .content { background: rgba(30, 136, 229, 0.1); padding: 2rem; border-radius: 10px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Privacy Policy</h1>
            <div class="content">
                <p>This is the privacy policy page. Content will be loaded dynamically.</p>
            </div>
        </div>
    </body>
    </html>
  `);
});

app.get("/terms", (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Terms of Service - Moimoi cash</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #1A1D35; color: #fff; }
            .container { max-width: 1000px; margin: 0 auto; }
            h1 { color: #1E88E5; text-align: center; }
            .content { background: rgba(30, 136, 229, 0.1); padding: 2rem; border-radius: 10px; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Terms of Service</h1>
            <div class="content">
                <p>This is the terms of service page. Content will be loaded dynamically.</p>
            </div>
        </div>
    </body>
    </html>
  `);
});

export default app;
